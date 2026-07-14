import React, { useState, useEffect } from "react";
import { 
  Trophy, Play, Square, Award, Check, RefreshCw, 
  ChevronLeft, Sparkles, Plus, ExternalLink, Globe, 
  Lock, Flame, BookOpen, Music, Settings, HelpCircle, Save
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BeltMission {
  id: string;
  name: string;
  difficulty: string;
  difficultyKo: string;
  level: number;
  imagePath: string;
  defaultUrl: string;
  customUrl?: string;
  description: string;
  targetBpm: number;
}

const DEFAULT_BELTS: BeltMission[] = [
  {
    id: "black_diamond",
    name: "K-POP Top-Tier 블랙다이아몬드 띠",
    difficulty: "Master Legend (최상급)",
    difficultyKo: "전설 마스터 난이도 • Level 8",
    level: 8,
    imagePath: "/src/assets/images/kpop_black_diamond_belt_1783872508168.jpg",
    defaultUrl: "https://www.youtube.com/watch?v=qdCf8lc-laM",
    description: "에스파(aespa) - Supernova 등 다차원 박자 스플릿 및 고속 상체 아이솔레이션 격파.",
    targetBpm: 124
  },
  {
    id: "black",
    name: "K-POP Top-Tier 블랙 띠",
    difficulty: "Professional (프로)",
    difficultyKo: "프로페셔널 난이도 • Level 7",
    level: 7,
    imagePath: "/src/assets/images/kpop_black_belt_1783872496468.jpg",
    defaultUrl: "https://www.youtube.com/watch?v=5rK7_C39C9k",
    description: "NCT 127 - Cherry Bomb 등 극한의 단체 칼군무 각도 및 대칭 격파 연습.",
    targetBpm: 130
  },
  {
    id: "poom",
    name: "K-POP Top-Tier 품 띠",
    difficulty: "Advanced (상급)",
    difficultyKo: "어드밴스드 상급 난이도 • Level 6",
    level: 6,
    imagePath: "/src/assets/images/kpop_poom_belt_1783872486118.jpg",
    defaultUrl: "https://www.youtube.com/watch?v=JsOOis4bCGg",
    description: "스트레이 키즈(Stray Kids) - 특(S-Class) 등 고강도 트래핑 및 브레이킹 댄스 마스터.",
    targetBpm: 128
  },
  {
    id: "red",
    name: "K-POP Top-Tier 빨간 띠",
    difficulty: "High-Intermediate (중상급)",
    difficultyKo: "중상급 난이도 • Level 5",
    level: 5,
    imagePath: "/src/assets/images/kpop_red_belt_1783872474053.jpg",
    defaultUrl: "https://www.youtube.com/watch?v=pyf8cbchyf0",
    description: "르세라핌(LE SSERAFIM) - ANTIFRAGILE 등 골반 코어 셰이킹 및 코레오 바운스 습득.",
    targetBpm: 115
  },
  {
    id: "blue",
    name: "K-POP Top-Tier 파란 띠",
    difficulty: "Intermediate (중급)",
    difficultyKo: "중급 난이도 • Level 4",
    level: 4,
    imagePath: "/src/assets/images/kpop_blue_belt_1783872462188.jpg",
    defaultUrl: "https://www.youtube.com/watch?v=js1CtxSY38I",
    description: "뉴진스(NewJeans) - Hype Boy 등 청량하고 유연한 그루브 흐름 및 관절 고립 밸런스.",
    targetBpm: 110
  },
  {
    id: "green",
    name: "K-POP Top-Tier 녹색 띠",
    difficulty: "Beginner (초급)",
    difficultyKo: "초급 난이도 • Level 3",
    level: 3,
    imagePath: "/src/assets/images/kpop_green_belt_1783872451450.jpg",
    defaultUrl: "https://youtu.be/6KIuzXYR16Y?si=EhWU_ASP1nstXu5n",
    description: "아일릿(ILLIT) - Magnetic 등 미디엄 템포 바운스 매칭 및 포인트 안무 표현.",
    targetBpm: 132
  },
  {
    id: "yellow",
    name: "K-POP Top-Tier 노란 띠",
    difficulty: "Introductory (입문)",
    difficultyKo: "입문 난이도 • Level 2",
    level: 2,
    imagePath: "/src/assets/images/kpop_yellow_belt_1783872439282.jpg",
    defaultUrl: "https://www.youtube.com/watch?v=Bfl7f66M9vA",
    description: "방탄소년단(BTS) - Dynamite 등 기본 디스코 그루브 스텝 및 비트 타이밍 동기화.",
    targetBpm: 114
  },
  {
    id: "white",
    name: "K-POP Top-Tier 흰 띠",
    difficulty: "Easiest (기본)",
    difficultyKo: "가장 쉬운 난이도 • Level 1",
    level: 1,
    imagePath: "/src/assets/images/kpop_white_belt_1783872427153.jpg",
    defaultUrl: "https://www.youtube.com/watch?v=7uV8-S3O2C4",
    description: "투어스(TWS) - 첫 만남은 계획대로 되지 않아 등 기본 자세 정렬 및 정박 타격 그루브 그루브.",
    targetBpm: 105
  }
];

interface KpopKukkiwonGradingProps {
  onBackToHome: () => void;
}

export default function KpopKukkiwonGrading({ onBackToHome }: KpopKukkiwonGradingProps) {
  const [belts, setBelts] = useState<BeltMission[]>([]);
  const [selectedBeltId, setSelectedBeltId] = useState<string>("white");
  const [inputUrl, setInputUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [showSaveMessage, setShowSaveMessage] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("kpop_kukkiwon_belts_custom");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const merged = DEFAULT_BELTS.map(db => {
          const match = parsed.find((p: any) => p.id === db.id);
          return match ? { ...db, customUrl: match.customUrl } : db;
        });
        setBelts(merged);
      } catch (e) {
        setBelts(DEFAULT_BELTS);
      }
    } else {
      setBelts(DEFAULT_BELTS);
    }
  }, []);

  const activeBelt = belts.find(b => b.id === selectedBeltId) || belts[belts.length - 1];

  // Sync Input when active belt changes
  useEffect(() => {
    if (activeBelt) {
      setInputUrl(activeBelt.customUrl || activeBelt.defaultUrl);
    }
  }, [selectedBeltId, belts]);

  const saveCustomUrl = () => {
    const updated = belts.map(b => {
      if (b.id === selectedBeltId) {
        return { ...b, customUrl: inputUrl };
      }
      return b;
    });
    setBelts(updated);
    
    // Save to localStorage
    const toSave = updated.map(u => ({ id: u.id, customUrl: u.customUrl }));
    localStorage.setItem("kpop_kukkiwon_belts_custom", JSON.stringify(toSave));

    setShowSaveMessage(true);
    setTimeout(() => {
      setShowSaveMessage(false);
    }, 2000);
  };

  const getYoutubeEmbedId = (url: string) => {
    if (!url) return "";
    let regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    let match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : "";
  };

  const embedId = getYoutubeEmbedId(inputUrl);

  return (
    <div className="min-h-screen bg-[#0d0d0c] text-brand-bg py-12 px-4 md:px-8 relative overflow-hidden">
      {/* Background radial blurs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-12 left-1/4 w-96 h-96 bg-brand-pink/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col gap-8 relative z-10">
        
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
              <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-widest block">AI STUDIO / ROOM 04</span>
              <h1 className="font-display font-black text-2xl uppercase tracking-tight text-white flex items-center gap-2">
                🥋 K-POP 국기원 단증소 <span className="px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[9px] font-bold uppercase rounded-sm">GRADING</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Top Banner introducing World K-POP Kukkiwon */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#151513]/60 p-6 md:p-8 border border-white/5 rounded-2xl relative text-left">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none"></div>
          
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-amber-500/10 text-amber-400 font-mono text-[9px] font-black uppercase tracking-widest border border-amber-500/30 rounded-sm">
                GLOBAL SUPREME GOVERNING BODY
              </span>
              <span className="px-2 py-0.5 bg-brand-pink/20 text-brand-pink font-mono text-[9px] font-bold uppercase rounded-sm">
                OFFICIAL PARTNER
              </span>
            </div>
            
            <h3 className="font-display font-black text-2xl md:text-3xl text-amber-400 tracking-tight uppercase">
              세계 K-POP 국기원 (World K-POP Kukkiwon)
            </h3>
            
            <p className="font-sans text-xs md:text-sm text-white/80 leading-relaxed">
              태권도 국기원의 단증 체계를 모티브로 설계된 <strong>K-POP 국기원</strong>은 글로벌 K-POP 댄스의 기술적 정확도, 무대 장악력, 예술적 감각을 객관적으로 계량화하여 심사하고, 블록체인 스마트 컨트랙트를 통해 공인 단증을 발행하는 최고 권위 기구입니다.
            </p>

            <p className="font-sans text-xs text-white/60 leading-relaxed">
              각 등급은 고유한 메타데이터와 결합된 <strong>동적 분산형 NFT(Non-Fungible Token) 단증</strong>으로 영구 보존됩니다. 특히 최고 등급인 <strong>검은띠(Black Belt)</strong> 취득자에게는 심사 통과 즉시 <strong>한국케이팝협회 (Korea K-POP Association)</strong> 공인 1급 댄스 지도자 자격증이 자동 동기화되어 발행됩니다.
            </p>
          </div>

          <div className="lg:col-span-4 p-5 bg-black/40 border border-white/10 rounded-xl relative flex flex-col gap-3">
            <span className="font-mono text-[10px] text-amber-500 font-bold uppercase tracking-widest block mb-1">
              🥋 K-KUKKIWON GRADING SYSTEM
            </span>
            <div className="flex flex-col gap-2 font-mono text-[11px] text-left">
              <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                <span className="text-amber-300 font-bold">⚫ 블랙다이아몬드 (Level 8)</span>
                <span className="text-amber-400 text-[10px]">전설 마스터</span>
              </div>
              <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                <span className="text-white">⚫ 검은띠 (Level 7)</span>
                <span className="text-amber-500/70 text-[10px]">지도자 자격증</span>
              </div>
              <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                <span className="text-red-400">🔴 품띠 (Level 6)</span>
                <span className="text-white/40 text-[10px]">상급 안무</span>
              </div>
              <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                <span className="text-red-500/80">🔴 빨간띠 (Level 5)</span>
                <span className="text-white/40 text-[10px]">중상 안무</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-stone-300">⚪ 흰띠 (Level 1)</span>
                <span className="text-white/40 text-[10px]">기본 그루브</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Main Grid: 8 Belt selector and YouTube Mission area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: 8 Belt cards list */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h4 className="font-display font-black text-lg text-white uppercase tracking-tight text-left flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-500" /> 공인 8대 띠별 미션 코스웨어
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {belts.map((belt) => {
                const isSelected = belt.id === selectedBeltId;
                return (
                  <motion.div
                    key={belt.id}
                    onClick={() => setSelectedBeltId(belt.id)}
                    whileHover={{ scale: 1.01 }}
                    className={`border-2 rounded-xl overflow-hidden p-4 flex gap-3.5 items-center transition-all cursor-pointer text-left relative ${
                      isSelected 
                        ? "bg-amber-500/10 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.25)]" 
                        : "bg-[#151513]/55 border-white/5 hover:border-white/10 hover:bg-[#151513]/80"
                    }`}
                  >
                    {/* Inner glowing index */}
                    <div className="absolute top-2.5 right-3 text-[10px] font-mono text-white/30">
                      LV.0{belt.level}
                    </div>

                    {/* Belt Image Asset */}
                    <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden border border-white/10 bg-black flex items-center justify-center">
                      <img 
                        src={belt.imagePath} 
                        alt={belt.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          // Fallback rendering
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>

                    {/* Text Details */}
                    <div className="flex-grow min-w-0">
                      <p className="font-sans font-extrabold text-[13px] text-white leading-tight truncate">
                        {belt.name.replace("K-POP Top-Tier ", "")}
                      </p>
                      <p className={`text-[10px] font-mono mt-0.5 uppercase tracking-wide font-black ${
                        belt.level >= 7 ? "text-amber-400" : belt.level >= 5 ? "text-red-400" : belt.level >= 3 ? "text-blue-400" : "text-white/50"
                      }`}>
                        {belt.difficultyKo}
                      </p>
                      <p className="text-[10px] text-white/40 font-sans mt-1.5 truncate">
                        {belt.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Embedded active player + URL setter panel */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            
            {/* Active Course Card */}
            <div className="bg-[#151513]/60 p-6 border border-white/5 rounded-2xl flex flex-col gap-4">
              
              <div className="flex justify-between items-start border-b border-white/5 pb-3">
                <div>
                  <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono text-[9px] font-bold rounded-sm uppercase tracking-widest">
                    ACTIVE MISSION
                  </span>
                  <h4 className="font-display font-black text-base text-white uppercase mt-1 leading-tight">
                    {activeBelt ? activeBelt.name : "흰띠"}
                  </h4>
                </div>
                <div className="text-right font-mono text-[9.5px] text-white/50">
                  <p>LEVEL: 0{activeBelt?.level}</p>
                  <p className="text-amber-400">{activeBelt?.difficulty}</p>
                </div>
              </div>

              {/* Embedded Player */}
              <div className="relative w-full aspect-video bg-black border border-white/10 rounded-lg overflow-hidden flex flex-col items-center justify-center">
                {embedId ? (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${embedId}?autoplay=0&mute=0`}
                    title="K-POP Belt Mission Track"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="p-4 text-center">
                    <Lock className="w-10 h-10 text-white/20 mx-auto mb-2 animate-pulse" />
                    <p className="text-xs font-mono text-white/50">등록된 유효한 동영상이 없거나 수동 재생 중입니다.</p>
                    <p className="text-[10px] text-white/30 font-sans mt-1">유튜브 링크(예: watch?v=...)를 다시 입력해주세요.</p>
                  </div>
                )}
              </div>

              <div className="p-3.5 bg-black/40 border border-white/5 rounded-lg flex flex-col gap-1.5 text-xs">
                <p className="font-sans text-white/80 leading-normal">
                  <strong>안무 난이도 설명:</strong> {activeBelt?.description}
                </p>
                <div className="flex gap-4 font-mono text-[10px] text-white/40 mt-1">
                  <span>추천 타격 템포: {activeBelt?.targetBpm} BPM</span>
                  <span>•</span>
                  <span>안무 가독성 지수: {activeBelt?.level >= 7 ? "극상" : activeBelt?.level >= 4 ? "중상" : "입문자용"}</span>
                </div>
              </div>

              {/* Custom URL registration Form */}
              <div className="flex flex-col gap-2 mt-2">
                <label className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1">
                  <Settings className="w-3.5 h-3.5" /> 띠별 미션곡 YouTube URL 설정 (Persistent)
                </label>
                <div className="flex gap-2">
                  <input 
                    type="text"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="flex-grow px-3.5 py-2.5 bg-black border border-white/10 focus:border-amber-500 text-white font-sans text-xs rounded-lg outline-none"
                  />
                  <button
                    onClick={saveCustomUrl}
                    className="px-4 py-2.5 bg-amber-500 text-brand-dark hover:bg-white font-mono text-xs font-black uppercase tracking-wider rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
                  >
                    <Save className="w-3.5 h-3.5" /> 저장
                  </button>
                </div>
                
                <AnimatePresence>
                  {showSaveMessage && (
                    <motion.p 
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-[10px] text-brand-lime font-mono"
                    >
                      ✓ {activeBelt?.name.replace("K-POP Top-Tier ", "")} 미션곡 정보가 브라우저에 공인 저장되었습니다.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

            </div>

            {/* Quick calibration guide */}
            <div className="p-4 bg-brand-pink/5 border border-brand-pink/20 rounded-xl font-sans text-xs leading-relaxed flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-brand-pink mt-0.5 shrink-0 animate-pulse" />
              <p className="text-[11px] text-white/70">
                훈련 도중 높은 등급의 미션곡 비트 타일을 격파할수록 더 우수한 점수 획득률 보너스가 주어집니다. 나에게 가장 이상적인 연습곡 비디오 링크를 등록한 뒤, 스마트폰 AI 댄싱 매처를 연결해 연습해 보세요!
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
