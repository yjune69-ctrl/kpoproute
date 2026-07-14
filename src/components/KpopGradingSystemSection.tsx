import React, { useState } from "react";
import { Award, ShieldCheck, Flame, Star, Trophy, Zap, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface BeltItem {
  id: string;
  name: string;
  level: number;
  imagePath: string;
  difficulty: string;
  description: string;
  targetBpm: number;
  rewardMultiplier: string;
  colorClass: string;
}

const HOME_BELTS: BeltItem[] = [
  {
    id: "black_diamond",
    name: "블랙 다이아몬드 띠 (Black Diamond Belt)",
    level: 8,
    imagePath: "/src/assets/images/kpop_black_diamond_belt_1783872508168.jpg",
    difficulty: "Master Legend (최상급)",
    description: "에스파(aespa) - Supernova 등 고도의 박자 쪼개기 및 완벽한 상체 아이솔레이션. 전 세계 탑티어 소수 정예 마스터에게 부여됩니다.",
    targetBpm: 124,
    rewardMultiplier: "x5.0 KCC",
    colorClass: "border-amber-400 text-amber-400"
  },
  {
    id: "black",
    name: "블랙 띠 (Black Belt)",
    level: 7,
    imagePath: "/src/assets/images/kpop_black_belt_1783872496468.jpg",
    difficulty: "Professional (프로)",
    description: "NCT 127 - Cherry Bomb 등 극한의 단체 칼군무와 대칭 격파. 취득 즉시 한국케이팝협회 1급 지도자자격증(NFT)과 디지털 액자가 발급됩니다.",
    targetBpm: 130,
    rewardMultiplier: "x4.0 KCC",
    colorClass: "border-stone-500 text-stone-300"
  },
  {
    id: "poom",
    name: "품 띠 (Poom Belt)",
    level: 6,
    imagePath: "/src/assets/images/kpop_poom_belt_1783872486118.jpg",
    difficulty: "Advanced (상급)",
    description: "스트레이 키즈(Stray Kids) - 특(S-Class) 등 고강도 힙합 팝핑 브레이킹 댄스 및 파워풀한 코어 밸런스를 마스터합니다.",
    targetBpm: 128,
    rewardMultiplier: "x3.0 KCC",
    colorClass: "border-red-500 text-red-500"
  },
  {
    id: "red",
    name: "빨간 띠 (Red Belt)",
    level: 5,
    imagePath: "/src/assets/images/kpop_red_belt_1783872474053.jpg",
    difficulty: "High-Intermediate (중상급)",
    description: "르세라핌(LE SSERAFIM) - ANTIFRAGILE 등 고난도 바디 컨트롤 그루브 및 웨이브 연속 스위칭 기법을 습득합니다.",
    targetBpm: 115,
    rewardMultiplier: "x2.2 KCC",
    colorClass: "border-red-600 text-red-400"
  },
  {
    id: "blue",
    name: "파란 띠 (Blue Belt)",
    level: 4,
    imagePath: "/src/assets/images/kpop_blue_belt_1783872462188.jpg",
    difficulty: "Intermediate (중급)",
    description: "뉴진스(NewJeans) - Hype Boy 등 청량하고 유연한 그루브의 흐름과 관절 아이솔레이션의 기초를 완성하는 단계입니다.",
    targetBpm: 110,
    rewardMultiplier: "x1.8 KCC",
    colorClass: "border-blue-500 text-blue-400"
  },
  {
    id: "green",
    name: "녹색 띠 (Green Belt)",
    level: 3,
    imagePath: "/src/assets/images/kpop_green_belt_1783872451450.jpg",
    difficulty: "Beginner (초급)",
    description: "아일릿(ILLIT) - Magnetic 등 미디엄 템포 안무의 포인트 박자와 발동작 매칭을 원활하게 수행하는 수준입니다.",
    targetBpm: 132,
    rewardMultiplier: "x1.5 KCC",
    colorClass: "border-emerald-500 text-emerald-400"
  },
  {
    id: "yellow",
    name: "노란 띠 (Yellow Belt)",
    level: 2,
    imagePath: "/src/assets/images/kpop_yellow_belt_1783872439282.jpg",
    difficulty: "Introductory (입문)",
    description: "방탄소년단(BTS) - Dynamite 등 기본 펑키 그루브 스텝과 대중적인 포인트 모션의 박자 감각을 수집합니다.",
    targetBpm: 114,
    rewardMultiplier: "x1.2 KCC",
    colorClass: "border-yellow-400 text-yellow-400"
  },
  {
    id: "white",
    name: "흰 띠 (White Belt)",
    level: 1,
    imagePath: "/src/assets/images/kpop_white_belt_1783872427153.jpg",
    difficulty: "Easiest (기본)",
    description: "투어스(TWS) - 첫 만남은 계획대로 되지 않아 등 전신 스트레칭 정렬 및 정박 타격 안무 동작을 연습하는 입문 코스입니다.",
    targetBpm: 105,
    rewardMultiplier: "x1.0 KCC",
    colorClass: "border-stone-300 text-stone-200"
  }
];

export default function KpopGradingSystemSection() {
  const [selectedBeltId, setSelectedBeltId] = useState<string>("black");
  const activeBelt = HOME_BELTS.find(b => b.id === selectedBeltId) || HOME_BELTS[0];

  return (
    <section 
      id="grading-system-section" 
      className="py-24 px-4 md:px-12 bg-brand-dark text-brand-bg relative border-b-4 border-brand-dark overflow-hidden"
    >
      {/* Visual background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-lime/5 rounded-full filter blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Header Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 pb-6 border-b border-white/10 gap-4">
          <div>
            <span className="font-mono text-xs font-bold text-brand-lime tracking-widest uppercase flex items-center gap-1.5">
              <Award className="w-4 h-4 text-brand-lime" /> K-POP ROADMAP & GRADES
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight uppercase mt-2 text-white">
              K-POP 국기원 단증 체계 <span className="text-brand-lime">✦</span>
            </h2>
          </div>
          <div>
            <p className="text-brand-bg/60 text-xs md:text-sm max-w-md font-sans leading-relaxed">
              태권도 국기원 공인 단증 심사 프로세스를 K-Pop 안무 및 가창 검증 시스템에 100% 벤치마킹했습니다. 
              스마트폰 AI 매칭 기술을 통해 훈련생의 정밀 동작과 음역대 안정성을 전 세계 어디서나 객관적으로 검증받고, 공인 단증을 수여받으세요.
            </p>
          </div>
        </div>

        {/* Informative text board explaining Taekwondo Benchmark + Encyclopedia Goal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
          
          <div className="lg:col-span-7 bg-[#151513]/55 border border-white/10 p-6 md:p-8 rounded-2xl flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-brand-lime/15 text-brand-lime font-mono text-[10px] font-bold uppercase rounded-sm border border-brand-lime/20">
                  CORE VALUE 01
                </span>
                <span className="text-white/40 font-mono text-xs">GLOBAL REPLACEMENT SYSTEM</span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                “전세계 K-Pop 아카데미의 절대적 안무가 갈증을 해결합니다.”
              </h3>
              <p className="font-sans text-xs sm:text-sm text-white/80 leading-relaxed">
                전 세계에 뻗어나간 K-Pop 교육 현장에서는 정통 한국 안무가의 트레이닝을 절실히 필요로 하고 있습니다. 
                kpop route는 이러한 인력난을 **한국케이팝협회**가 공식 발행하는 글로벌 자격증 제도로 보완합니다. 
                직접 비행기를 타고 한국에 올 필요 없이, 독자적인 스마트폰 검증 시스템으로 안무가들의 실제 영상과 보컬 샘플 교본을 반복 연습한 뒤 정확한 등급 판정을 즉각 획득할 수 있습니다.
              </p>
            </div>
            
            <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row gap-6 justify-between text-xs font-mono">
              <div>
                <p className="text-white/40 text-[10px] uppercase">BLACK BELT AND BEYOND</p>
                <p className="font-bold text-brand-lime text-sm mt-0.5">지도자 1단 ~ 9단 NFT 발행</p>
              </div>
              <div>
                <p className="text-white/40 text-[10px] uppercase">MEMORABILIA DELIVERY</p>
                <p className="font-bold text-white text-sm mt-0.5">디지털 액자 & 온체인 NFT 연동</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-brand-dark border-2 border-brand-lime/30 p-6 md:p-8 rounded-2xl flex flex-col justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-lime/5 rounded-full filter blur-xl pointer-events-none"></div>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-brand-pink/15 text-brand-pink font-mono text-[10px] font-bold uppercase rounded-sm border border-brand-pink/20">
                  CORE VALUE 02
                </span>
                <span className="text-white/40 font-mono text-xs">K-POP ENCYCLOPEDIA PROJECT</span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-lime">
                준이엔티의 궁극적 비전, <br className="hidden sm:inline" />
                국기원식 ‘케이팝 대사전’ 구축
              </h3>
              <p className="font-sans text-xs text-white/70 leading-relaxed">
                기존의 불투명하고 들쑥날쑥했던 지정곡 안무 기준을 바로잡기 위해, 실제 해당 곡을 창작했거나 메이킹 총괄을 담당한 **전문 안무가 및 아티스트가 직접 정밀 모션 영상 시연을 진행하고 이를 정량 데이터화**합니다. 
                국어대사전처럼 정확하고 표준화된 글로벌 규격을 축적하여, 최종적으로 전세계인이 신뢰할 수 있는 <strong>'케이팝 대사전'</strong>을 만드는 것이 준이엔티(JuneEnt) 자회사 케이팝루트의 원대한 목표입니다.
              </p>
            </div>

            <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2 text-[11px] font-sans">
              <Sparkles className="w-4.5 h-4.5 text-brand-lime animate-pulse shrink-0" />
              <p className="text-white/80">
                연습 영상으로 티어가 오르면 <strong>KCC 코인을 무상 수집</strong>하고, 최정상 마스터 영상 시청 시 <strong>코인을 지급하는 스왑 생태계</strong>가 완비되어 있습니다.
              </p>
            </div>
          </div>

        </div>

        {/* 8 Belts Display & Detail Viewer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Grid: The 8 Belt Images / Cards */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h4 className="font-display font-bold text-sm text-white/50 uppercase tracking-wider mb-2 flex items-center gap-2">
              🥋 공인 승단 검정 8대 벨트 일체 (클릭하여 상세 세부 요구조건 확인)
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {HOME_BELTS.map((belt) => {
                const isSelected = belt.id === selectedBeltId;
                return (
                  <motion.div
                    key={belt.id}
                    onClick={() => setSelectedBeltId(belt.id)}
                    whileHover={{ scale: 1.03 }}
                    className={`border-2 rounded-xl overflow-hidden bg-[#151513]/40 cursor-pointer flex flex-col transition-all relative ${
                      isSelected 
                        ? "border-brand-lime shadow-[0_0_15px_rgba(180,255,0,0.2)] bg-[#151513]/90" 
                        : "border-white/5 hover:border-white/10 hover:bg-[#151513]/60"
                    }`}
                  >
                    {/* Floating Level index */}
                    <div className="absolute top-2 right-2 text-[9px] font-mono font-bold text-white/40 bg-black/50 px-1 rounded">
                      LV.0{belt.level}
                    </div>

                    {/* Image frame */}
                    <div className="aspect-square w-full bg-black flex items-center justify-center overflow-hidden border-b border-white/5">
                      <img 
                        src={belt.imagePath} 
                        alt={belt.name} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          // Fallback
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>

                    {/* Mini details below */}
                    <div className="p-3">
                      <p className="font-sans font-black text-[11px] text-white leading-tight truncate">
                        {belt.name.split(" (")[0]}
                      </p>
                      <span className="text-[8.5px] font-mono text-brand-lime uppercase block mt-1 tracking-wider">
                        {belt.difficulty.split(" (")[0]}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Detail Panel */}
          <div className="lg:col-span-5">
            <motion.div 
              key={activeBelt.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#151513]/60 p-6 md:p-8 border-2 border-white/10 rounded-2xl flex flex-col gap-6 text-left"
            >
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div>
                  <span className="px-2 py-0.5 bg-brand-lime/10 text-brand-lime border border-brand-lime/20 font-mono text-[9px] font-bold rounded-sm uppercase tracking-widest">
                    LV.{activeBelt.level} GRADING SPEC
                  </span>
                  <h4 className="font-display font-black text-xl text-white uppercase mt-1 leading-tight">
                    {activeBelt.name}
                  </h4>
                </div>
                <div className="text-right font-mono text-[10px] text-brand-lime font-black">
                  {activeBelt.rewardMultiplier}
                </div>
              </div>

              {/* Belt Large Visual */}
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-black relative">
                <img 
                  src={activeBelt.imagePath} 
                  alt={activeBelt.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 font-mono text-[10px] text-brand-lime">
                  <Flame className="w-4.5 h-4.5 text-brand-lime animate-pulse" />
                  <span>TARGET ACCURACY MATCH RATE: {activeBelt.level >= 7 ? "95%" : activeBelt.level >= 5 ? "85%" : "70%"}</span>
                </div>
              </div>

              <div className="flex flex-col gap-4 text-xs font-sans leading-relaxed">
                <div>
                  <p className="font-mono text-[10px] text-white/40 uppercase font-black">승단 지정 난이도</p>
                  <p className="text-sm font-bold text-white mt-0.5">{activeBelt.difficulty}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-white/40 uppercase font-black">안무 및 수행 미션 상세</p>
                  <p className="text-white/80 mt-1">{activeBelt.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4 font-mono text-[10px] text-white/60">
                  <div>
                    <span className="block text-white/40">기준 비트 템포</span>
                    <span className="text-white font-bold text-xs mt-0.5 inline-block">{activeBelt.targetBpm} BPM</span>
                  </div>
                  <div>
                    <span className="block text-white/40">수행 성공 보상률</span>
                    <span className="text-brand-pink font-bold text-xs mt-0.5 inline-block">{activeBelt.rewardMultiplier} Multiplier</span>
                  </div>
                </div>
              </div>

              <div className="bg-brand-pink/10 border border-brand-pink/20 p-4 rounded-xl text-xs font-sans text-white/80 leading-relaxed flex items-start gap-2.5 mt-2">
                <Trophy className="w-5 h-5 text-brand-pink shrink-0" />
                <div>
                  <p className="font-bold text-white">지도자 양성 자격증 발행 연동</p>
                  <p className="text-[11px] text-white/70 mt-0.5">
                    검은띠(Level 7)부터 취득 시 한국케이팝협회 소속 지도자 1단~9단 자격증이 스마트 블록체인을 통해 NFT로 공식 발행되며, 특제 가상 월 액자에 담겨 글로벌 자택 주소로 실물 안전 전달됩니다.
                  </p>
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
