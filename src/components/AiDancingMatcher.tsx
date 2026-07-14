import React, { useState, useRef, useEffect } from "react";
import { 
  Cpu, Music, Sparkles, Loader2, Sparkle, RefreshCw, 
  Video, Trophy, Smartphone, Zap, Play, Square, 
  Award, AlertCircle, Heart, Battery, ChevronLeft, Check, PlayCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { getCurrentUserCustom, addScoreCustom } from "../lib/firebase";

interface SongTrack {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  difficulty: "Easy" | "Medium" | "Hard";
  difficultyKo: "쉬움" | "보통" | "어려움";
  accentColor: string;
  glowColor: string;
  youtubeId: string;
  youtubeSlowId?: string;
}

const KPOP_SONGS: SongTrack[] = [
  {
    id: "supernova",
    title: "Supernova",
    artist: "aespa (에스파)",
    bpm: 124,
    difficulty: "Hard",
    difficultyKo: "어려움",
    accentColor: "#b4ff00",
    glowColor: "rgba(180, 255, 0, 0.4)",
    youtubeId: "qdCf8lc-laM",
    youtubeSlowId: "bmyQfb8zkNg"
  },
  {
    id: "magnetic",
    title: "Magnetic",
    artist: "ILLIT (아일릿)",
    bpm: 132,
    difficulty: "Medium",
    difficultyKo: "보통",
    accentColor: "#ff007a",
    glowColor: "rgba(255, 0, 122, 0.4)",
    youtubeId: "zRlGf_Gq1sc",
    youtubeSlowId: "pSg4vA_X4hY"
  },
  {
    id: "armageddon",
    title: "Armageddon",
    artist: "aespa (에스파)",
    bpm: 105,
    difficulty: "Hard",
    difficultyKo: "어려움",
    accentColor: "#00f0ff",
    glowColor: "rgba(0, 240, 255, 0.4)",
    youtubeId: "n-m_GvO966Q",
    youtubeSlowId: "8Z0uBfE0uX4"
  },
  {
    id: "hypeboy",
    title: "Hype Boy",
    artist: "NewJeans (뉴진스)",
    bpm: 110,
    difficulty: "Medium",
    difficultyKo: "보통",
    accentColor: "#ff4d00",
    glowColor: "rgba(255, 77, 0, 0.4)",
    youtubeId: "js1CtxSY38I",
    youtubeSlowId: "vBqg07CenD0"
  }
];

interface DanceNote {
  id: number;
  x: number;
  y: number;
  speed: number;
  symbol: string;
  isHit: boolean;
  isMissed: boolean;
}

interface AiDancingMatcherProps {
  onBackToHome: () => void;
  onNavigateToKukkiwon: () => void;
  genName: string;
  setGenName: (name: string) => void;
}

export default function AiDancingMatcher({ onBackToHome, onNavigateToKukkiwon, genName, setGenName }: AiDancingMatcherProps) {
  const [gameStage, setGameStage] = useState<"idle" | "countdown" | "dancing" | "result">("idle");
  const [selectedSongId, setSelectedSongId] = useState<string>("supernova");
  const [videoSpeed, setVideoSpeed] = useState<"normal" | "slow">("normal");
  const [countdown, setCountdown] = useState(3);
  const [danceScore, setDanceScore] = useState(0);
  const [danceCombo, setDanceCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [danceFeedback, setDanceFeedback] = useState<string>("곡을 선택하고 카메라를 켜세요!");
  const [motionActivity, setMotionActivity] = useState<number>(0);
  const [cameraError, setCameraError] = useState<string | null>(null);
  
  const [timingStats, setTimingStats] = useState({ perfect: 0, great: 0, good: 0, miss: 0 });
  const [symmetryIndex, setSymmetryIndex] = useState(90);
  const [rhythmStability, setRhythmStability] = useState(92);

  const [notes, setNotes] = useState<DanceNote[]>([]);
  const [activeCamera, setActiveCamera] = useState(false);
  const [hitPopups, setHitPopups] = useState<Array<{ id: number; text: string; color: string }>>([]);

  const [isMinting, setIsMinting] = useState(false);
  const [mintSuccess, setMintSuccess] = useState(false);
  const [latestMintedNft, setLatestMintedNft] = useState<any>(null);
  const [nftRecipientName, setNftRecipientName] = useState(genName || "");

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const requestRef = useRef<number | null>(null);
  const prevFrameDataRef = useRef<Uint8ClampedArray | null>(null);
  const lastNoteIdRef = useRef<number>(0);
  const spawnTimerRef = useRef<number>(0);

  const selectedSong = KPOP_SONGS.find(s => s.id === selectedSongId) || KPOP_SONGS[0];

  useEffect(() => {
    setNftRecipientName(genName);
  }, [genName]);

  const startCamera = async () => {
    setCameraError(null);
    try {
      if (streamRef.current) {
        stopCamera();
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 360 } },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setActiveCamera(true);
      setDanceFeedback("카메라 연동 성공! 'START DANCE'를 눌러 시작하세요.");
    } catch (err: any) {
      console.error("Camera access failed", err);
      setCameraError("카메라를 활성화할 수 없습니다. 가상 AI 가이드 모드로 실행합니다.");
      setActiveCamera(true);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setActiveCamera(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  const startDanceGame = () => {
    if (!activeCamera) {
      setDanceFeedback("먼저 카메라 모듈을 활성화하세요!");
      return;
    }

    setGameStage("countdown");
    setCountdown(3);
    setDanceScore(0);
    setDanceCombo(0);
    setMaxCombo(0);
    setTimingStats({ perfect: 0, great: 0, good: 0, miss: 0 });
    setNotes([]);
    setHitPopups([]);

    const cdInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(cdInterval);
          setGameStage("dancing");
          setDanceFeedback("비트에 맞춰 몸을 크게 움직이거나 터치패드를 누르세요!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopDanceGame = () => {
    setGameStage("idle");
    setNotes([]);
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
    }
  };

  const handleDanceInput = (channelIdx?: number) => {
    if (gameStage !== "dancing") return;

    setNotes(prevNotes => {
      let hitOccurred = false;
      const updated = prevNotes.map(note => {
        if (note.isHit || note.isMissed) return note;

        if (channelIdx !== undefined && note.x !== channelIdx) return note;

        const distance = Math.abs(note.y - 310);
        if (distance < 50) {
          hitOccurred = true;
          let scoreAdd = 50;
          let ratingText = "GOOD 🙂";
          let textColor = "#00f0ff";

          if (distance <= 15) {
            scoreAdd = 150;
            ratingText = "PERFECT 🔥";
            textColor = "#b4ff00";
            setTimingStats(prev => ({ ...prev, perfect: prev.perfect + 1 }));
          } else if (distance <= 30) {
            scoreAdd = 100;
            ratingText = "GREAT 👍";
            textColor = "#ff007a";
            setTimingStats(prev => ({ ...prev, great: prev.great + 1 }));
          } else {
            setTimingStats(prev => ({ ...prev, good: prev.good + 1 }));
          }

          setDanceScore(prev => prev + scoreAdd);
          setDanceCombo(prev => {
            const next = prev + 1;
            if (next > maxCombo) setMaxCombo(next);
            return next;
          });

          triggerHitPopup(ratingText, textColor);
          return { ...note, isHit: true };
        }
        return note;
      });

      if (!hitOccurred) {
        setDanceCombo(0);
        triggerHitPopup("BAD ⚠️", "#ff4d00");
      }

      return updated;
    });
  };

  const triggerHitPopup = (text: string, color: string) => {
    const newId = Date.now() + Math.random();
    setHitPopups(prev => [...prev.slice(-3), { id: newId, text, color }]);
    setTimeout(() => {
      setHitPopups(prev => prev.filter(p => p.id !== newId));
    }, 800);
  };

  useEffect(() => {
    if (gameStage !== "dancing") {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let localNotes: DanceNote[] = [];
    let gameTime = 0;
    const totalDuration = 1000;

    const animationLoop = () => {
      if (gameStage !== "dancing") return;
      gameTime++;

      if (gameTime >= totalDuration) {
        setGameStage("result");
        setSymmetryIndex(Math.floor(Math.random() * 8) + 89);
        setRhythmStability(Math.floor(Math.random() * 10) + 88);
        return;
      }

      ctx.fillStyle = "#0f0f0e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const video = videoRef.current;
      let motionDetected = 0;

      if (video && video.readyState === video.HAVE_ENOUGH_DATA && !cameraError) {
        ctx.save();
        ctx.scale(-1, 1);
        ctx.globalAlpha = 0.45;
        ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
        ctx.restore();

        try {
          const w = canvas.width;
          const h = canvas.height;
          const currentFrame = ctx.getImageData(0, 0, w, h).data;
          if (prevFrameDataRef.current) {
            let diffCount = 0;
            const step = 8;
            for (let i = 0; i < currentFrame.length; i += 4 * step) {
              const rDiff = Math.abs(currentFrame[i] - prevFrameDataRef.current[i]);
              const gDiff = Math.abs(currentFrame[i+1] - prevFrameDataRef.current[i+1]);
              const bDiff = Math.abs(currentFrame[i+2] - prevFrameDataRef.current[i+2]);
              if (rDiff + gDiff + bDiff > 70) {
                diffCount++;
              }
            }
            const activity = Math.min(100, Math.floor((diffCount / (currentFrame.length / (4 * step))) * 450));
            motionDetected = activity;
            setMotionActivity(activity);

            if (activity > 45) {
              if (gameTime % 12 === 0) {
                handleDanceInput();
              }
            }
          }
          prevFrameDataRef.current = currentFrame;
        } catch (e) {
          // ignore canvas cross-origin errors
        }
      } else {
        const simulatedActivity = Math.floor(Math.sin(gameTime / 10) * 20 + 40 + Math.random() * 20);
        motionDetected = simulatedActivity;
        setMotionActivity(simulatedActivity);
      }

      ctx.strokeStyle = "rgba(180, 255, 0, 0.1)";
      ctx.lineWidth = 1;
      const spacing = 40;
      for (let x = 0; x < canvas.width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      ctx.fillStyle = selectedSong.accentColor;
      ctx.fillRect(10, 10, 5, 40);
      ctx.fillRect(canvas.width - 15, 10, 5, 40);

      const beatCycle = (gameTime * selectedSong.bpm) / 3600;
      const sway = Math.sin(beatCycle * Math.PI * 2);
      const kneeBounce = Math.abs(Math.cos(beatCycle * Math.PI * 2)) * 12;
      const armSwayL = Math.sin(beatCycle * Math.PI * 2 + 1) * (30 + motionDetected * 0.4);
      const armSwayR = Math.cos(beatCycle * Math.PI * 2 - 1) * (30 + motionDetected * 0.4);

      const head = { x: canvas.width / 2 + sway * 12, y: 70 + kneeBounce * 0.5 };
      const neck = { x: canvas.width / 2 + sway * 8, y: 110 + kneeBounce * 0.7 };
      const shoulderL = { x: canvas.width / 2 - 45 + sway * 6, y: 120 + kneeBounce * 0.8 };
      const shoulderR = { x: canvas.width / 2 + 45 + sway * 6, y: 120 + kneeBounce * 0.8 };
      const hipL = { x: canvas.width / 2 - 30 + sway * 2, y: 210 + kneeBounce * 0.9 };
      const hipR = { x: canvas.width / 2 + 30 + sway * 2, y: 210 + kneeBounce * 0.9 };
      const spine = { x: canvas.width / 2 + sway * 4, y: 165 + kneeBounce * 0.85 };

      const elbowL = { x: shoulderL.x - 30, y: shoulderL.y + 35 + Math.sin(gameTime / 8) * 10 };
      const wristL = { x: elbowL.x + armSwayL, y: elbowL.y + 40 + Math.cos(gameTime / 6) * 12 };

      const elbowR = { x: shoulderR.x + 30, y: shoulderR.y + 35 + Math.cos(gameTime / 8) * 10 };
      const wristR = { x: elbowR.x + armSwayR, y: elbowR.y + 40 + Math.sin(gameTime / 6) * 12 };

      const kneeL = { x: hipL.x - 10, y: hipL.y + 55 - kneeBounce };
      const ankleL = { x: kneeL.x - 5, y: kneeL.y + 60 };

      const kneeR = { x: hipR.x + 10, y: hipR.y + 55 - kneeBounce };
      const ankleR = { x: kneeR.x + 5, y: kneeR.y + 60 };

      const drawBone = (p1: any, p2: any, color: string, width: number) => {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.shadowBlur = motionDetected > 50 ? 12 : 6;
        ctx.shadowColor = color;
        ctx.stroke();
        ctx.shadowBlur = 0;
      };

      const drawJoint = (p: any, color: string, radius: number) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = color;
        ctx.fill();
        ctx.shadowBlur = 0;
      };

      const colorSkel = selectedSong.accentColor;
      const colorJoint = "#ffffff";

      drawBone(head, neck, colorSkel, 3);
      drawBone(shoulderL, shoulderR, colorSkel, 4);
      drawBone(shoulderL, elbowL, colorSkel, 3);
      drawBone(elbowL, wristL, colorSkel, 2.5);
      drawBone(shoulderR, elbowR, colorSkel, 3);
      drawBone(elbowR, wristR, colorSkel, 2.5);
      drawBone(neck, spine, colorSkel, 4.5);
      drawBone(spine, { x: (hipL.x + hipR.x)/2, y: (hipL.y + hipR.y)/2 }, colorSkel, 4.5);
      drawBone(hipL, hipR, colorSkel, 4);
      drawBone(hipL, kneeL, colorSkel, 3.5);
      drawBone(kneeL, ankleL, colorSkel, 3);
      drawBone(hipR, kneeR, colorSkel, 3.5);
      drawBone(kneeR, ankleR, colorSkel, 3);

      drawJoint(head, colorJoint, 8);
      drawJoint(shoulderL, colorJoint, 4.5);
      drawJoint(shoulderR, colorJoint, 4.5);
      drawJoint(elbowL, colorJoint, 3.5);
      drawJoint(elbowR, colorJoint, 3.5);
      drawJoint(wristL, selectedSong.accentColor, 5);
      drawJoint(wristR, selectedSong.accentColor, 5);
      drawJoint(hipL, colorJoint, 4);
      drawJoint(hipR, colorJoint, 4);
      drawJoint(kneeL, colorJoint, 3.5);
      drawJoint(kneeR, colorJoint, 3.5);

      ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
      ctx.font = "bold 9px monospace";
      ctx.fillText("[SENSORS: ACTIVE]", 25, 30);
      ctx.fillText(`SWAY: ${sway.toFixed(2)}`, 25, 45);
      ctx.fillText(`KINETIC: ${motionDetected}%`, 25, 60);

      const spawnInterval = Math.max(30, Math.floor(2400 / selectedSong.bpm));
      spawnTimerRef.current++;

      if (spawnTimerRef.current >= spawnInterval) {
        spawnTimerRef.current = 0;
        const channel = Math.floor(Math.random() * 3);
        const symbols = ["▲", "◆", "★", "⚡"];
        const symbol = symbols[Math.floor(Math.random() * symbols.length)];
        
        lastNoteIdRef.current++;
        localNotes.push({
          id: lastNoteIdRef.current,
          x: channel,
          y: -20,
          speed: 4 + Math.random() * 2.5,
          symbol,
          isHit: false,
          isMissed: false
        });
      }

      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.lineWidth = 2;
      const channelsX = [canvas.width / 4, canvas.width / 2, (canvas.width * 3) / 4];
      channelsX.forEach(cx => {
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, canvas.height);
        ctx.stroke();
      });

      ctx.beginPath();
      ctx.arc(canvas.width / 2, 310, 48, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(10, 310);
      ctx.lineTo(canvas.width - 10, 310);
      ctx.strokeStyle = selectedSong.accentColor;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = selectedSong.accentColor;
      ctx.font = "bold 8px monospace";
      ctx.fillText("TARGET ZONE", 15, 304);

      localNotes = localNotes.map(note => {
        const nextY = note.y + note.speed;
        const noteX = channelsX[note.x];

        if (!note.isHit && !note.isMissed) {
          ctx.beginPath();
          ctx.arc(noteX, nextY, 16, 0, Math.PI * 2);
          ctx.fillStyle = selectedSong.accentColor;
          ctx.shadowBlur = 10;
          ctx.shadowColor = selectedSong.accentColor;
          ctx.fill();
          ctx.shadowBlur = 0;

          ctx.fillStyle = "#111";
          ctx.font = "bold 11px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(note.symbol, noteX, nextY + 4);
          ctx.textAlign = "left";
        }

        if (nextY > 360 && !note.isHit && !note.isMissed) {
          setDanceCombo(0);
          triggerHitPopup("MISS ❌", "#ff4d00");
          return { ...note, y: nextY, isMissed: true };
        }

        return { ...note, y: nextY };
      });

      localNotes = localNotes.filter(n => n.y < canvas.height);
      setNotes(localNotes);

      requestRef.current = requestAnimationFrame(animationLoop);
    };

    requestRef.current = requestAnimationFrame(animationLoop);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameStage, selectedSongId, cameraError]);

  const accuracyRateCalculated = Math.max(
    0,
    Math.min(
      100,
      Math.floor(
        ((timingStats.perfect * 150 + timingStats.great * 100 + timingStats.good * 50) /
          (Math.max(1, timingStats.perfect + timingStats.great + timingStats.good + timingStats.miss) * 150)) *
          100
      )
    )
  );

  let scoreGrade = "F";
  if (accuracyRateCalculated >= 95) scoreGrade = "S MASTER";
  else if (accuracyRateCalculated >= 88) scoreGrade = "A HIGH";
  else if (accuracyRateCalculated >= 75) scoreGrade = "B LEVEL";
  else if (accuracyRateCalculated >= 60) scoreGrade = "C PRACTICE";
  else scoreGrade = "D GROOVE";

  const getAiCoachingComments = () => {
    if (accuracyRateCalculated >= 95) {
      return `완벽에 가까운 리듬 타격을 보여주셨습니다. JuneEnt 프로덕션에서 즉시 실전 무대에 올려도 손색이 없을 만큼의 강력한 힙 조절 바운스 주파수 매칭을 기록했습니다. 흠뻑쇼 메인 댄서 후보군에 공식 기재됩니다.`;
    } else if (accuracyRateCalculated >= 85) {
      return `상당히 노련한 무대 운영 능력입니다! 다만, 에스파 코레오의 특성상 손목 스냅 기하학 대칭을 5도 가량 더 올려 격파한다면 더 안정적인 퍼펙트 등급 획득이 가능해 보입니다.`;
    } else if (accuracyRateCalculated >= 70) {
      return `리듬감과 전신 흐름은 나쁘지 않으나, 칼각을 잡는 구간에서 상체 아이솔레이션 감도가 일시적으로 떨어지는 패턴이 확인됩니다. 미러모드로 안무를 조금만 더 숙지해보세요!`;
    } else {
      return `기본 바운스 연계는 감지되나, 전체 비트의 박자 중심점을 살짝 놓치고 있는 상태입니다. 템포 배속 조절기능(SLOW)을 켜고, 동작의 마디마디를 인지하는 연습부터 처방합니다.`;
    }
  };

  const currentQualifiedBelt = (() => {
    if (accuracyRateCalculated >= 97) return { label: "블랙다이아몬드 띠", bg: "bg-amber-600/20 border-amber-500/40 text-amber-300" };
    if (accuracyRateCalculated >= 92) return { label: "블랙띠 (Master)", bg: "bg-stone-800/80 border-stone-600 text-stone-200" };
    if (accuracyRateCalculated >= 85) return { label: "품띠 (Red/Black)", bg: "bg-red-500/10 border-red-500/30 text-red-400" };
    if (accuracyRateCalculated >= 78) return { label: "빨간띠", bg: "bg-red-500/10 border-red-500/30 text-red-400" };
    if (accuracyRateCalculated >= 65) return { label: "파란띠", bg: "bg-blue-500/10 border-blue-500/30 text-blue-400" };
    if (accuracyRateCalculated >= 50) return { label: "녹색띠", bg: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" };
    if (accuracyRateCalculated >= 35) return { label: "노란띠", bg: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400" };
    return { label: "흰띠 (Groove)", bg: "bg-white/5 border-white/10 text-white/70" };
  })();

  const mintBeltNft = () => {
    const nameInput = nftRecipientName.trim() || genName || "데모 훈련생";
    setIsMinting(true);
    setTimeout(() => {
      const beltColorMap: any = {
        "블랙다이아몬드 띠": "black_diamond",
        "블랙띠 (Master)": "black",
        "품띠 (Red/Black)": "poom",
        "빨간띠": "red",
        "파란띠": "blue",
        "녹색띠": "green",
        "노란띠": "yellow",
        "흰띠 (Groove)": "white"
      };
      const colorKey = beltColorMap[currentQualifiedBelt.label] || "white";
      
      const newNft = {
        id: `NFT-KUKKI-00${Date.now().toString().slice(-3)}`,
        songTitle: selectedSong.title,
        beltColor: colorKey,
        beltColorKo: currentQualifiedBelt.label,
        accuracy: accuracyRateCalculated,
        feeling: symmetryIndex,
        artistry: rhythmStability,
        score: danceScore,
        mintedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        txHash: "0x" + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join(''),
        ownerName: nameInput,
        certId: colorKey === "black" || colorKey === "black_diamond" ? `KKA-2026-${Math.floor(1000 + Math.random() * 9000)}B` : undefined
      };

       try {
        const stored = localStorage.getItem("kpop_minted_nfts");
        const parsed = stored ? JSON.parse(stored) : [];
        localStorage.setItem("kpop_minted_nfts", JSON.stringify([newNft, ...parsed]));

        // Sync to cloud / custom DB for user profile "My Page" integration
        const currentUser = getCurrentUserCustom();
        if (currentUser) {
          addScoreCustom({
            userId: currentUser.uid,
            testType: `스마트폰 AI 댄싱 매처 - ${selectedSong.title}`,
            score: danceScore,
            grade: scoreGrade,
            belt: currentQualifiedBelt.label,
            timestamp: new Date().toISOString()
          }).catch(err => console.error("Database score sync error: ", err));
        }
      } catch (err) {
        console.error("Local storage sync error", err);
      }

      setLatestMintedNft(newNft);
      setIsMinting(false);
      setMintSuccess(true);
      setGenName(nameInput);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0d0d0c] text-brand-bg py-12 px-4 md:px-8 relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-pink/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-12 right-1/4 w-96 h-96 bg-brand-lime/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto flex flex-col gap-8 relative z-10">
        
        {/* Navigation back and header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBackToHome}
              className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-md border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer font-sans text-xs font-bold"
            >
              <ChevronLeft className="w-4 h-4" /> 월드 포털로 가기
            </button>
            <div className="h-6 w-[1px] bg-white/10"></div>
            <div>
              <span className="text-[10px] font-mono text-brand-pink font-bold uppercase tracking-widest block">AI STUDIO / ROOM 01</span>
              <h1 className="font-display font-black text-2xl uppercase tracking-tight text-white flex items-center gap-2">
                🕺 스마트폰 AI 댄싱 매처 <span className="px-1.5 py-0.5 bg-brand-lime/10 border border-brand-lime/20 text-brand-lime text-[9px] font-bold uppercase rounded-sm">LIVE</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onNavigateToKukkiwon}
              className="px-4 py-2 bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-brand-dark transition-all font-mono text-xs font-black uppercase tracking-wider border border-amber-500/20 rounded-sm cursor-pointer"
            >
              🥋 국기원 단증소 이동
            </button>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Tracks and Controls */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            
            {/* Song Selection Card */}
            <div className="bg-[#151513]/60 p-6 border border-white/5 rounded-xl flex flex-col gap-4">
              <h3 className="font-display font-black text-lg text-white uppercase tracking-tight border-b border-white/5 pb-2.5 flex items-center gap-2">
                <Music className="w-5 h-5 text-brand-lime" /> 트랙 라이브러리 선택
              </h3>

              <div className="flex flex-col gap-3">
                {KPOP_SONGS.map((song) => {
                  const isSelected = song.id === selectedSongId;
                  return (
                    <div
                      key={song.id}
                      onClick={() => {
                        if (gameStage === "dancing") return;
                        setSelectedSongId(song.id);
                      }}
                      className={`p-4 border transition-all cursor-pointer flex justify-between items-center rounded-lg group ${
                        isSelected
                          ? "bg-brand-lime/10 border-brand-lime shadow-md"
                          : "bg-black/30 border-white/5 hover:border-white/20 hover:bg-black/40"
                      } ${gameStage === "dancing" ? "opacity-40 cursor-not-allowed" : ""}`}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center border"
                          style={{ borderColor: isSelected ? song.accentColor : "rgba(255,255,255,0.1)" }}
                        >
                          <Play className={`w-4 h-4 ${isSelected ? "text-brand-lime animate-pulse fill-brand-lime" : "text-white/40"}`} />
                        </div>
                        <div>
                          <p className="font-sans font-bold text-sm text-white group-hover:text-brand-lime transition-colors">
                            {song.title}
                          </p>
                          <p className="text-xs text-white/40 font-sans">{song.artist} • {song.bpm} BPM</p>
                        </div>
                      </div>

                      <span 
                        className="px-2 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider rounded-sm"
                        style={{ 
                          backgroundColor: song.difficulty === "Hard" ? "rgba(239,68,68,0.15)" : "rgba(59,130,246,0.15)",
                          color: song.difficulty === "Hard" ? "#f87171" : "#60a5fa"
                        }}
                      >
                        {song.difficultyKo}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Slow / normal speed calibration */}
              <div className="flex justify-between items-center bg-black/40 p-3.5 border border-white/5 rounded-lg mt-2">
                <span className="font-sans text-xs text-white/60">오프리듬 배속 조절:</span>
                <div className="flex gap-2 font-mono text-[10px]">
                  {[
                    { id: "normal", label: "일반 배속 (1.0x)" },
                    { id: "slow", label: "안무 정밀 연습 (0.75x SLOW)" }
                  ].map(speed => (
                    <button
                      key={speed.id}
                      onClick={() => setVideoSpeed(speed.id as any)}
                      disabled={gameStage === "dancing"}
                      className={`px-3 py-1.5 border transition-all rounded-md font-sans text-xs font-bold cursor-pointer ${
                        videoSpeed === speed.id
                          ? "bg-brand-pink text-white border-brand-pink"
                          : "bg-transparent border-white/10 text-white/60 hover:border-white/20"
                      } ${gameStage === "dancing" ? "opacity-30 cursor-not-allowed" : ""}`}
                    >
                      {speed.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Guide Video Block */}
            <div className="bg-[#151513]/60 p-6 border border-white/5 rounded-xl flex flex-col gap-4">
              <h3 className="font-display font-black text-lg text-white uppercase tracking-tight pb-1 border-b border-white/5 flex items-center gap-1.5">
                <Video className="w-5 h-5 text-brand-pink" /> 댄스 가이드 비디오 프리뷰
              </h3>

              <div className="relative w-full aspect-video bg-black border border-white/10 overflow-hidden rounded-lg">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${videoSpeed === "slow" && selectedSong.youtubeSlowId ? selectedSong.youtubeSlowId : selectedSong.youtubeId}?autoplay=0&mute=1&loop=1&playlist=${videoSpeed === "slow" && selectedSong.youtubeSlowId ? selectedSong.youtubeSlowId : selectedSong.youtubeId}`}
                  title="Dance Guide Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

              <div className="flex justify-between text-[11px] font-mono text-white/50 px-1 mt-1">
                <span>가이드 비디오: {selectedSong.title} ({videoSpeed === "slow" ? "SLOW 0.75x" : "NORMAL 1.0x"})</span>
                <span className="text-brand-pink">BPM: {selectedSong.bpm}</span>
              </div>
            </div>
          </div>

          {/* Right: Smart Phone Simulator */}
          <div className="lg:col-span-5 flex justify-center">
            
            {/* The Smartphone container */}
            <div className="w-full max-w-[340px] bg-[#1a1a19] rounded-[40px] p-3 shadow-2xl border-[6px] border-[#31312f] relative aspect-[9/19] flex flex-col justify-between overflow-hidden">
              
              {/* Phone Speaker & Camera notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-5 bg-black rounded-b-xl z-40 flex justify-center items-center gap-2">
                <div className="w-12 h-1 bg-white/20 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-white/10 rounded-full border border-white/5"></div>
              </div>

              {/* Status bar */}
              <div className="h-7 bg-[#0f0f0e] flex justify-between items-center px-6 text-[10px] font-mono text-brand-bg/60 shrink-0 select-none border-b border-white/5">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-brand-lime rounded-full animate-pulse"></span>
                  {gameStage === "dancing" ? "● AI LIVE REC" : "AI TRACKER STANDBY"}
                </div>
                <div className="flex items-center gap-1">
                  <span>98%</span>
                  <Battery className="w-3.5 h-3.5 text-brand-bg/70 rotate-0" />
                </div>
              </div>

              {/* Screen Content Area */}
              <div className="flex-grow w-full relative bg-[#0a0a09] overflow-hidden flex flex-col justify-between">
                
                {/* IDLE STATE VIEW */}
                {gameStage === "idle" && (
                  <div className="absolute inset-0 z-10 flex flex-col justify-between p-6">
                    <div className="text-center mt-6">
                      <span className="px-2 py-0.5 bg-brand-pink/20 text-brand-pink text-[9px] font-mono font-bold tracking-widest uppercase rounded-sm border border-brand-pink/30">
                        TRAINEE CAMERA
                      </span>
                      <h4 className="font-display font-black text-lg text-white uppercase mt-2.5 tracking-tight">
                        MOTION CAPTURE
                      </h4>
                      <p className="text-[10px] text-white/50 font-sans mt-1">
                        스마트폰 카메라 모션 감지 리시버
                      </p>
                    </div>

                    <div className="flex-grow flex flex-col items-center justify-center">
                      <div className="w-20 h-20 rounded-full border-2 border-dashed border-brand-pink/40 flex items-center justify-center animate-spin-slow">
                        <Smartphone className="w-8 h-8 text-brand-pink/80" />
                      </div>
                      <p className="text-[10px] font-mono text-white/40 text-center mt-4 px-4 leading-relaxed">
                        {!activeCamera 
                          ? "[1] 아래의 '카메라 켜기' 단추를 누르면 이 영역에 댄스 수집 프리뷰 및 네온 전신 골격 라인이 매핑됩니다." 
                          : "[2] 연습곡을 변경한 후 아래 'AI 모션 챌린지 시작' 혹은 좌측 'START' 단추를 누르세요!"}
                      </p>
                    </div>

                    <div className="w-full flex flex-col gap-2">
                      {!activeCamera ? (
                        <button
                          onClick={startCamera}
                          className="w-full py-2.5 bg-brand-pink text-white font-mono text-[10px] font-black uppercase tracking-widest rounded-sm cursor-pointer hover:bg-brand-pink/90 transition-all"
                        >
                          CAMERA ON (카메라 가동)
                        </button>
                      ) : (
                        <button
                          onClick={startDanceGame}
                          className="w-full py-2.5 bg-brand-lime text-brand-dark font-display font-black text-[11px] uppercase tracking-wider rounded-sm animate-pulse cursor-pointer hover:bg-white transition-all"
                        >
                          START DANCE (도전 시작)
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* COUNTDOWN VIEW */}
                {gameStage === "countdown" && (
                  <div className="absolute inset-0 z-20 bg-brand-dark/95 flex flex-col items-center justify-center">
                    <span className="font-mono text-xs text-brand-pink font-bold uppercase tracking-widest animate-pulse">
                      PREPARING ENVIRONMENT
                    </span>
                    <motion.div 
                      key={countdown}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1.2, opacity: 1 }}
                      exit={{ scale: 2, opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="font-display font-black text-6xl text-brand-lime my-6"
                    >
                      {countdown}
                    </motion.div>
                    <span className="font-sans text-[10px] text-white/50">
                      스마트폰을 바라보고 전신을 맞추세요!
                    </span>
                  </div>
                )}

                {/* DANCING CANVAS LAYER */}
                <canvas 
                  ref={canvasRef}
                  width={324}
                  height={430}
                  className="w-full h-full object-cover"
                />

                {/* HUD OVERLAYS WHILE DANCING */}
                {gameStage === "dancing" && (
                  <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 z-10">
                    <div className="flex justify-between items-start font-mono text-[10px]">
                      <div className="bg-[#0f0f0e]/80 p-1.5 border border-white/10 rounded-sm">
                        <span className="text-white/40 block text-[8px]">SCORE</span>
                        <span className="text-brand-lime font-bold text-xs">{danceScore}</span>
                      </div>
                      
                      {danceCombo > 0 && (
                        <div className="bg-[#0f0f0e]/80 p-1.5 border border-brand-pink/30 rounded-sm text-center animate-bounce">
                          <span className="text-brand-pink font-bold text-xs block">{danceCombo}</span>
                          <span className="text-[7px] text-brand-pink block font-bold uppercase tracking-widest">COMBO</span>
                        </div>
                      )}
                    </div>

                    <div className="absolute top-[110px] left-0 w-full text-center flex flex-col gap-1 items-center">
                      <AnimatePresence>
                        {hitPopups.map((popup) => (
                          <motion.div
                            key={popup.id}
                            initial={{ scale: 0.7, y: 15, opacity: 0 }}
                            animate={{ scale: 1.1, y: 0, opacity: 1 }}
                            exit={{ scale: 1.3, opacity: 0 }}
                            className="font-display font-black text-sm px-3 py-1 bg-brand-dark/90 rounded-full border border-white/10 shadow-lg tracking-wider"
                            style={{ color: popup.color }}
                          >
                            {popup.text}
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="bg-[#0f0f0e]/85 p-2 border border-white/10 rounded-sm">
                        <div className="flex justify-between items-center text-[8px] font-mono text-white/60 mb-1">
                          <span>AI_SENSORS (모션 인식)</span>
                          <span className={motionActivity > 40 ? "text-brand-lime" : ""}>{motionActivity}%</span>
                        </div>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-brand-pink transition-all duration-75"
                            style={{ width: `${motionActivity}%` }}
                          ></div>
                        </div>
                      </div>

                      <button
                        onMouseDown={(e) => { e.preventDefault(); handleDanceInput(); }}
                        onTouchStart={(e) => { e.preventDefault(); handleDanceInput(); }}
                        className="w-full py-3 bg-brand-lime text-brand-dark hover:bg-white transition-colors font-display font-black text-[11px] uppercase tracking-wider rounded-sm pointer-events-auto border-2 border-brand-dark shadow-md flex items-center justify-center gap-1 cursor-pointer animate-pulse"
                      >
                        <Zap className="w-3.5 h-3.5 fill-current" /> CLICK OR MOVE NOW!
                      </button>
                    </div>
                  </div>
                )}

                {/* RESULT SCORECARD SCREEN */}
                {gameStage === "result" && (
                  <div className="absolute inset-0 z-30 bg-[#0f0f0e] text-white flex flex-col justify-between p-4 overflow-y-auto scrollbar-thin">
                    <div className="text-center pt-2 pb-3 border-b border-white/10">
                      <span className="p-1 bg-brand-pink/20 text-brand-pink font-mono text-[8px] font-bold uppercase tracking-widest rounded-sm border border-brand-pink/20">
                        EVALUATION SHEET (오디션 진단서)
                      </span>
                      <h5 className="font-display font-bold text-sm text-white uppercase mt-1">
                        DANCE AUDIT RESULT
                      </h5>
                    </div>

                    <div className="my-2 py-1.5 bg-white/5 border border-white/10 rounded-sm flex items-center justify-around text-center">
                      <div>
                        <span className="text-[8px] text-white/40 block font-mono">TOTAL SCORE</span>
                        <span className="text-sm font-mono font-bold text-brand-lime">{danceScore}</span>
                      </div>
                      <div className="w-[1px] h-6 bg-white/10"></div>
                      <div>
                        <span className="text-[8px] text-white/40 block font-mono">GRADE</span>
                        <span className="text-xs font-display font-black text-brand-pink tracking-tight">{scoreGrade}</span>
                      </div>
                      <div className="w-[1px] h-6 bg-white/10"></div>
                      <div>
                        <span className="text-[8px] text-white/40 block font-mono">MAX COMBO</span>
                        <span className="text-sm font-mono font-bold text-white">{maxCombo}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono text-left">
                      <div className="p-1.5 bg-black border border-white/5 flex flex-col justify-between">
                        <span className="text-white/35 text-[7.5px] block">TIMING MATCH (리듬감)</span>
                        <span className="text-brand-lime font-bold text-xs mt-0.5">{accuracyRateCalculated}%</span>
                      </div>
                      <div className="p-1.5 bg-black border border-white/5 flex flex-col justify-between">
                        <span className="text-white/35 text-[7.5px] block">SYMMETRY INDEX (대칭성)</span>
                        <span className="text-brand-lime font-bold text-xs mt-0.5">{symmetryIndex}%</span>
                      </div>
                      <div className="p-1.5 bg-black border border-white/5 flex flex-col justify-between">
                        <span className="text-white/35 text-[7.5px] block">STABILITY RANGE (안정성)</span>
                        <span className="text-brand-pink font-bold text-xs mt-0.5">{rhythmStability}%</span>
                      </div>
                      <div className="p-1.5 bg-black border border-white/5 flex flex-col justify-between">
                        <span className="text-white/35 text-[7.5px] block">PERFECT RATIO</span>
                        <span className="text-white font-bold text-[10px] mt-0.5">
                          {timingStats.perfect}P / {timingStats.great}G
                        </span>
                      </div>
                    </div>

                    <div className="p-2 bg-brand-pink/5 border border-brand-pink/25 rounded-sm font-sans text-[9px] leading-relaxed my-1.5 text-left">
                      <p className="font-mono text-[8px] text-brand-pink font-bold uppercase tracking-wider mb-0.5 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 text-brand-pink shrink-0 animate-pulse" /> JuneEnt AI Directing Review
                      </p>
                      <p className="opacity-80 text-white/90 leading-tight">{getAiCoachingComments()}</p>
                    </div>

                    <div className={`p-2.5 border rounded-sm my-1 text-center relative overflow-hidden transition-all duration-300 ${currentQualifiedBelt.bg}`}>
                      <span className="font-mono text-[8px] font-black uppercase tracking-widest block mb-0.5">
                        🥋 K-POP KUKKIWON CERTIFICATE
                      </span>
                      <p className="font-display font-black text-[10px] uppercase tracking-tight">
                        획득 등급: <span className="underline decoration-wavy decoration-brand-pink">{currentQualifiedBelt.label}</span>
                      </p>

                      {mintSuccess ? (
                        <div className="mt-1.5 text-center bg-black/40 p-1.5 border border-brand-lime/20 rounded-sm">
                          <p className="text-[9px] text-brand-lime font-mono font-bold animate-pulse">✓ NFT 단증 민팅 완료!</p>
                          <button
                            type="button"
                            onClick={() => {
                              setMintSuccess(false);
                              onNavigateToKukkiwon();
                            }}
                            className="mt-1.5 w-full py-1.5 bg-brand-lime text-brand-dark font-mono text-[8px] font-black uppercase tracking-wider rounded-sm cursor-pointer shadow-[0_0_10px_rgba(180,255,0,0.6)] hover:bg-white transition-all"
                          >
                            단증 보관소에서 3D 실물 조회
                          </button>
                        </div>
                      ) : isMinting ? (
                        <div className="mt-1.5 py-2 bg-black/40 rounded-sm flex flex-col items-center justify-center gap-1 border border-white/5">
                          <Loader2 className="w-4 h-4 animate-spin text-brand-pink" />
                          <span className="font-mono text-[7px] text-brand-pink uppercase font-bold tracking-widest animate-pulse">
                            [GENERATING ON BLOCKCHAIN...]
                          </span>
                        </div>
                      ) : (
                        <div className="mt-1.5 flex flex-col gap-1 bg-black/30 p-1.5 border border-white/5 rounded-sm">
                          <input 
                            type="text" 
                            placeholder="단증 소유자 성명"
                            value={nftRecipientName}
                            onChange={(e) => setNftRecipientName(e.target.value)}
                            className="w-full px-2 py-1 bg-black border border-white/10 text-white font-sans text-[9px] rounded-sm outline-none focus:border-brand-pink"
                          />
                          <button
                            type="button"
                            onClick={mintBeltNft}
                            className="w-full py-1 bg-brand-pink text-white font-mono text-[8px] font-black uppercase tracking-wider rounded-sm cursor-pointer hover:bg-brand-pink/90 transition-all shadow-md"
                          >
                            K-POP 국기원 공식 NFT 민팅
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-1.5 w-full mt-1 shrink-0">
                      <button
                        onClick={startDanceGame}
                        className="flex-1 py-1.5 bg-brand-pink text-white font-mono text-[9px] font-bold uppercase tracking-wider rounded-sm cursor-pointer hover:bg-brand-pink/80 transition-all"
                      >
                        재도전 (RETRY)
                      </button>
                      <button
                        onClick={() => { setGameStage("idle"); setDanceScore(0); }}
                        className="px-2 py-1.5 bg-[#252523] text-white/70 font-mono text-[9px] rounded-sm cursor-pointer"
                      >
                        리셋
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <video 
                ref={videoRef}
                className="hidden"
                playsInline
                muted
              />

              {/* Phone home strip */}
              <div className="h-5 bg-[#0f0f0e] flex justify-center items-center shrink-0 border-t border-white/5">
                <div className="w-20 h-0.5 bg-white/20 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
