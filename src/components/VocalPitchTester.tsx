import React, { useState, useEffect, useRef } from "react";
import { 
  Volume2, RefreshCw, Loader2, Sparkles, ChevronLeft, Mic, 
  Activity, Star, Flame, Trophy, Play, Square, CircleCheck, Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { getCurrentUserCustom, addScoreCustom } from "../lib/firebase";

interface VocalPitchTesterProps {
  onBackToHome: () => void;
  genName: string;
}

export default function VocalPitchTester({ onBackToHome, genName }: VocalPitchTesterProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [vocalScore, setVocalScore] = useState<number | null>(null);
  const [vocalStatus, setVocalStatus] = useState("마이크를 가동하여 보컬 레인지를 체크할 수 있습니다.");
  const [audioBars, setAudioBars] = useState<number[]>(Array(16).fill(12));
  const audioIntervalRef = useRef<number | null>(null);
  const simulationTimerRef = useRef<number | null>(null);

  const startVocalSimulation = () => {
    setIsRecording(true);
    setVocalScore(null);
    setVocalStatus("보컬 주파수 패턴을 분석하는 중... 마이크 수집 감도 최대로 로드.");

    let counter = 0;
    if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    
    // Animate audio waves rapidly
    audioIntervalRef.current = window.setInterval(() => {
      setAudioBars(Array.from({ length: 16 }, () => Math.floor(Math.random() * 85) + 15));
      counter++;
      if (counter % 5 === 0) {
        const statuses = [
          "보컬 대역 주파수 매핑 중 (C3 - G5)",
          "상두부 공명 주파수(두성) 밸런스 체크...",
          "오토튠 고속 보정 편차 산출 중",
          "호흡 균일성 수치 연산 완료"
        ];
        setVocalStatus(statuses[Math.floor(Math.random() * statuses.length)]);
      }
    }, 120) as unknown as number;

    // Conclude after 5 seconds
    if (simulationTimerRef.current) clearTimeout(simulationTimerRef.current);
    simulationTimerRef.current = window.setTimeout(() => {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
      setIsRecording(false);
      
      const randomScore = Math.floor(Math.random() * 15) + 84; // 84 to 98
      setVocalScore(randomScore);
      setAudioBars([25, 30, 42, 60, 85, 90, 95, 99, 95, 90, 85, 60, 42, 30, 25, 20]);
      
      const scoreGrade = randomScore >= 93 ? "S MASTER" : randomScore >= 88 ? "A+ HIGH" : "B LEVEL";
      
      if (randomScore >= 93) {
        setVocalStatus(`[EVAL COMPLETED] 훈련생 ${genName || "연습생"} 님의 보컬 범위는 3옥타브 솔(G5)까지 안정적인 공명을 보입니다. JuneEnt 최상위 보컬 리스트 요건인 S급 보이스로 완벽히 분류되었습니다!`);
      } else if (randomScore >= 88) {
        setVocalStatus(`[EVAL COMPLETED] 훈련생 ${genName || "연습생"} 님의 보컬은 가온 주파수 중심이 견고하고 벨팅 창법에서 고른 배음이 분산됩니다. A+ 리더 보컬 레벨 판정을 획득했습니다.`);
      } else {
        setVocalStatus(`[EVAL COMPLETED] 훈련생 ${genName || "연습생"} 님의 보컬은 리드미컬하고 따뜻한 중저음 대역이 장점입니다. 고음 도약 시 호흡 지지대를 보완하는 JuneEnt 3대 보컬 처방전을 제안합니다.`);
      }

      // Sync to cloud / custom DB for user profile "My Page" integration
      const currentUser = getCurrentUserCustom();
      if (currentUser) {
        addScoreCustom({
          userId: currentUser.uid,
          testType: "보컬 주파수 정밀 테스트",
          score: randomScore,
          grade: scoreGrade,
          timestamp: new Date().toISOString()
        }).catch(err => console.error("Database vocal score sync error: ", err));
      }
    }, 4500) as unknown as number;
  };

  useEffect(() => {
    return () => {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
      if (simulationTimerRef.current) clearTimeout(simulationTimerRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0d0d0c] text-brand-bg py-12 px-4 md:px-8 relative overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-brand-accent/5 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-pink/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto flex flex-col gap-8 relative z-10">
        
        {/* Navigation bar */}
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
              <span className="text-[10px] font-mono text-brand-accent font-bold uppercase tracking-widest block">AI STUDIO / ROOM 03</span>
              <h1 className="font-display font-black text-2xl uppercase tracking-tight text-white flex items-center gap-2">
                🎤 보컬 주파수 테스트 <span className="px-1.5 py-0.5 bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-[9px] font-bold uppercase rounded-sm">AUDIO</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Content grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive calibration desk */}
          <div className="lg:col-span-6 bg-[#151513]/60 p-6 md:p-8 border border-white/5 rounded-2xl text-left flex flex-col gap-6">
            
            <div>
              <span className="px-2.5 py-1 bg-brand-accent/10 text-brand-accent border border-brand-accent/20 rounded-sm font-mono text-[9px] font-bold uppercase tracking-widest">
                LIVE CALIBRATOR
              </span>
              <h2 className="font-display font-black text-xl text-white uppercase mt-3 mb-2 tracking-tight">
                보컬 음역 및 가창 정밀 진단기
              </h2>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                오토튠(Autotune) 보정 엔진과 모바일 센서를 시뮬레이션하여 훈련생의 실제 호흡 균일도, 소리 높낮이 편차, 상두부 비강 공명 밸런스를 측정하는 오디션 트랙 피칭기입니다.
              </p>
            </div>

            {/* Vocal simulation action trigger */}
            <div className="flex flex-col gap-4">
              <div className="p-4 bg-black/40 border border-white/5 rounded-lg flex flex-col gap-1 text-xs">
                <p className="font-bold text-white flex items-center gap-1.5 mb-1.5">
                  <Info className="w-4 h-4 text-brand-accent" /> 보컬 마이크 측정 가이드
                </p>
                <p className="text-white/60 font-sans leading-relaxed">
                  1. 아래 '보컬 마이크 매칭 시작' 단추를 탭하세요.<br />
                  2. 마이크 연결 신호가 주입되는 약 4.5초 동안 일정한 소리(아~ 혹은 도-레-미)를 길게 발성해주세요.<br />
                  3. JuneEnt AI 프로듀싱 팀의 피드백과 함께 보컬 등급 스코어를 즉시 확인하세요!
                </p>
              </div>

              <div className="flex items-center gap-3 mt-2">
                <button
                  id="btn-vocal-simulate"
                  onClick={startVocalSimulation}
                  disabled={isRecording}
                  className="flex-1 py-4 bg-brand-accent text-brand-dark hover:bg-white transition-all font-display font-black text-xs uppercase tracking-wider rounded-lg border border-brand-dark flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_14px_rgba(255,77,0,0.2)] disabled:opacity-50"
                >
                  {isRecording ? (
                    <>
                      <Loader2 className="w-4.5 h-4.5 animate-spin text-brand-dark" /> 주파수 수집 및 기하 분산 분석 중...
                    </>
                  ) : (
                    <>
                      <Mic className="w-4.5 h-4.5 fill-current" /> 보컬 마이크 매칭 시작
                    </>
                  )}
                </button>

                {vocalScore !== null && (
                  <button
                    onClick={() => {
                      setVocalScore(null);
                      setVocalStatus("마이크를 가동하여 보컬 레인지를 체크할 수 있습니다.");
                      setAudioBars(Array(16).fill(12));
                    }}
                    className="p-4 bg-[#252523] border border-white/15 text-white/80 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                    title="리셋"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* AI Directing Response console */}
            <div className="p-4 bg-brand-accent/5 border border-brand-accent/20 rounded-xl font-mono text-xs">
              <span className="text-brand-accent font-black tracking-wider uppercase block mb-1.5">
                ● AUDIO_DIRECTOR_REPORT [2026]
              </span>
              <p className="text-[11px] leading-relaxed text-white/90 font-sans">
                {vocalStatus}
              </p>
            </div>

          </div>

          {/* Right Column: Audio dynamic equalizer and score card */}
          <div className="lg:col-span-6 w-full bg-[#151513]/60 p-6 md:p-8 border border-white/5 rounded-2xl flex flex-col items-center justify-center min-h-[400px] relative">
            <div className="absolute top-4 right-4 text-right font-mono text-[9px] text-white/35">
              <span>JuneEnt ACOUSTIC LAB v4.8</span>
            </div>

            {/* Equalizer Visualizer */}
            <div className="w-full flex justify-center items-end gap-2 h-44 mb-8">
              {audioBars.map((height, idx) => (
                <div 
                  key={idx} 
                  style={{ height: `${height}%` }}
                  className={`w-4 md:w-5 transition-all duration-100 rounded-sm ${
                    isRecording 
                      ? "bg-brand-accent shadow-[0_0_10px_rgba(255,77,0,0.5)]" 
                      : vocalScore !== null 
                        ? "bg-brand-lime shadow-[0_0_10px_rgba(180,255,0,0.4)]" 
                        : "bg-white/5"
                  }`}
                ></div>
              ))}
            </div>

            {/* Big circular diagnostic node */}
            <div className="text-center">
              <AnimatePresence mode="wait">
                {vocalScore === null ? (
                  <motion.div 
                    key="idle-state"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <div className="w-20 h-20 rounded-full bg-black/40 border border-white/10 flex items-center justify-center animate-pulse">
                      <Mic className="w-7 h-7 text-white/30" />
                    </div>
                    <p className="font-mono text-[10px] text-white/40 tracking-widest uppercase mt-3">[MICROPHONE IDLE]</p>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="score-state"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <div className="w-28 h-28 rounded-full border-4 border-brand-accent flex items-center justify-center bg-black text-brand-accent font-mono font-black text-4xl shadow-[0_0_25px_rgba(255,77,0,0.35)] relative">
                      {vocalScore}
                      {vocalScore >= 93 && (
                        <div className="absolute -top-1 -right-1 bg-brand-lime text-brand-dark p-1 rounded-full border-2 border-black" title="최상위 등급">
                          <Flame className="w-4 h-4 fill-current" />
                        </div>
                      )}
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 bg-brand-lime/10 border border-brand-lime/20 text-brand-lime font-mono text-[10px] font-bold uppercase tracking-widest rounded-sm">
                        VOCAL GRADE: {vocalScore >= 93 ? "S LEVEL" : "A LEVEL"}
                      </span>
                    </div>
                    <div className="flex gap-4 font-mono text-[10px] text-white/50 mt-1">
                      <span>호흡성: {Math.floor(vocalScore * 1.02)}%</span>
                      <span>•</span>
                      <span>피치 정확도: {vocalScore}%</span>
                      <span>•</span>
                      <span>배음 지수: {Math.floor(vocalScore * 0.98)}%</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
