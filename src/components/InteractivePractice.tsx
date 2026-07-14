import React from "react";
import { 
  Smartphone, Sparkles, Mic, Award, Coins, 
  ArrowRight
} from "lucide-react";

interface PracticeRoom {
  id: "dance" | "concept" | "vocal" | "kukkiwon" | "token";
  roomNumber: string;
  title: string;
  subTitle: string;
  tag: string;
  tagBg: string;
  tagColor: string;
  description: string;
  accentColor: string;
  borderColor: string;
  bulletPoints: string[];
  icon: React.ReactNode;
}

interface InteractivePracticeProps {
  onEnterRoom: (roomId: "dance" | "concept" | "vocal" | "kukkiwon" | "token") => void;
}

export default function InteractivePractice({ onEnterRoom }: InteractivePracticeProps) {
  const rooms: PracticeRoom[] = [
    {
      id: "dance",
      roomNumber: "ROOM 01",
      title: "스마트폰 AI 댄싱 매처",
      subTitle: "SMART AI DANCING MATCHER",
      tag: "REALTIME AI",
      tagBg: "bg-brand-pink/10 border-brand-pink/20",
      tagColor: "text-brand-pink",
      description: "스마트폰 카메라 또는 PC 웹캠을 연동하여 자신이 추는 춤 동작과 골격 대칭을 실시간 3D 전신 트래커 프레임으로 매핑 및 정밀 분석합니다.",
      accentColor: "#ff007a",
      borderColor: "border-brand-pink",
      bulletPoints: [
        "모바일 카메라 / 가상 바디 센서 연동",
        "실시간 골격 조인트 트래킹 분석",
        "음악 템포 맞춤 리듬감 타이밍 채점"
      ],
      icon: <Smartphone className="w-6 h-6 text-brand-pink" />
    },
    {
      id: "concept",
      roomNumber: "ROOM 02",
      title: "데뷔 콘셉트 빌더",
      subTitle: "DEBUT CONCEPT BUILDER",
      tag: "GEMINI AI",
      tagBg: "bg-brand-lime/10 border-brand-lime/20",
      tagColor: "text-brand-lime",
      description: "훈련생의 본명과 지망 파트, 지향 스타일 정보를 분석하여 Gemini AI 프로듀서 팀이 직접 발간하는 맞춤 데뷔 제안서 및 3일 커리큘럼을 처방합니다.",
      accentColor: "#b4ff00",
      borderColor: "border-brand-lime",
      bulletPoints: [
        "Gemini 3.5 Flash 실시간 프로듀싱 연산",
        "가상 데뷔 그룹명 및 팬덤 브랜드 발명",
        "3일 맞춤형 오디션 전용 커리큘럼 설계"
      ],
      icon: <Sparkles className="w-6 h-6 text-brand-lime" />
    },
    {
      id: "vocal",
      roomNumber: "ROOM 03",
      title: "보컬 주파수 테스트",
      subTitle: "VOCAL FREQUENCY TEST",
      tag: "AUDIO DSP",
      tagBg: "bg-brand-accent/10 border-brand-accent/20",
      tagColor: "text-brand-accent",
      description: "스마트 마이크 주파수 믹서를 탑재하여, 연습생의 가창 음역 범위, 두성 공명 밸런스 및 오토튠 보정 편차 스코어를 정밀 수집합니다.",
      accentColor: "#ff4d00",
      borderColor: "border-brand-accent",
      bulletPoints: [
        "실시간 보컬 오디오 시뮬레이터",
        "음역 대역폭 (C3 - G5) 주파수 타임라인",
        "공명 균일도 및 발성 안정성 지수 평가"
      ],
      icon: <Mic className="w-6 h-6 text-brand-accent" />
    },
    {
      id: "kukkiwon",
      roomNumber: "ROOM 04",
      title: "K-POP 국기원 단증소",
      subTitle: "K-POP KUKKIWON GRADING",
      tag: "GRADES & MISSIONS",
      tagBg: "bg-amber-500/10 border-amber-500/20",
      tagColor: "text-amber-400",
      description: "흰띠부터 블랙다이아몬드 띠까지 8단계 공인 단증 체계입니다. 띠별 난이도가 세분화되어 있으며 클릭 시 미션곡 유튜브 감상 및 맞춤 저장을 지원합니다.",
      accentColor: "#f59e0b",
      borderColor: "border-amber-500",
      bulletPoints: [
        "8대 공인 띠 및 3D 렌더 실물단증 연동",
        "띠별 미션 유튜브 링크 지정 등록 기능",
        "흰띠(최하)부터 블랙다이아몬드(최상) 난이도 분류"
      ],
      icon: <Award className="w-6 h-6 text-amber-400" />
    },
    {
      id: "token",
      roomNumber: "ROOM 05",
      title: "K-POP 토큰 & 오디션",
      subTitle: "K-POP TOKEN & AUDITION",
      tag: "ECOSYSTEM",
      tagBg: "bg-teal-500/10 border-teal-500/20",
      tagColor: "text-teal-400",
      description: "연습 성취도를 기반으로 획득한 K-Choreo Coins(KCC) 토큰 잔고를 확인하고, 파트너 클래스 교환, 실물 패치 후디, 오디션 응모를 진행합니다.",
      accentColor: "#14b8a6",
      borderColor: "border-teal-500",
      bulletPoints: [
        "토큰 기반 기획사 연동 쇼핑 바우처",
        "싸이 흠뻑쇼 및 단독 VIP 입장권 바운딩",
        "글로벌 훈련생 비디오 공유 피드 교감"
      ],
      icon: <Coins className="w-6 h-6 text-teal-400" />
    }
  ];

  return (
    <section 
      id="practice-section" 
      className="py-24 px-4 md:px-12 bg-brand-dark text-brand-bg relative border-b-4 border-brand-dark"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="px-3 py-1 bg-brand-lime text-brand-dark font-mono text-xs font-bold tracking-widest uppercase">
            JuneEnt Immersive Lab Lobby
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl tracking-tight uppercase mt-4 mb-4 text-white">
            AI VIRTUAL PRACTICE STUDIO PORTAL
          </h2>
          <p className="max-w-2xl mx-auto text-brand-bg/70 text-sm md:text-base">
            전세계 유일무이한 한국 K-POP 오디션 표준 아카이브 연구실입니다. 5개의 특화된 스튜디오 훈련실 중 원하시는 전용 룸에 입장하여 개별 특화 트레이닝을 고감도로 수행하세요.
          </p>
        </div>

        {/* 5-Card Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className={`bg-[#151513]/90 border border-white/5 rounded-3xl p-6 md:p-8 flex flex-col justify-between relative group overflow-hidden shadow-2xl transition-all hover:translate-y-[-4px] hover:border-white/10`}
            >
              <div>
                {/* Header Row */}
                <div className="flex justify-between items-center mb-6">
                  <span className="font-mono text-[11px] text-white/40 font-bold tracking-widest uppercase">
                    {room.roomNumber}
                  </span>
                  <span className={`px-2 py-0.5 border font-mono text-[9px] font-black tracking-wider uppercase rounded-sm ${room.tagBg} ${room.tagColor}`}>
                    {room.tag}
                  </span>
                </div>

                {/* Icon Box */}
                <div className="w-12 h-12 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center mb-6 shadow-inner">
                  {room.icon}
                </div>

                {/* Title */}
                <h3 className="font-display font-black text-xl text-white tracking-tight leading-tight mb-1 text-left">
                  {room.title}
                </h3>
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-4 text-left">
                  {room.subTitle}
                </p>

                {/* Description */}
                <p className="text-xs md:text-sm text-white/70 leading-relaxed font-sans mb-6 text-left">
                  {room.description}
                </p>

                {/* Bullet Points */}
                <ul className="flex flex-col gap-2.5 mb-8 border-t border-white/5 pt-4">
                  {room.bulletPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-xs text-white/80 font-sans text-left leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0 mt-2" style={{ backgroundColor: room.accentColor }}></span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Enter Button CTA */}
              <button
                onClick={() => onEnterRoom(room.id)}
                className="w-full py-3 bg-white/5 hover:bg-white text-white hover:text-brand-dark transition-all rounded-xl font-mono text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer border border-white/10 group-hover:border-transparent"
              >
                <span>ENTER ROOM (입장하기)</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              {/* Backglow glow on hover */}
              <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full filter blur-[80px] opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" style={{ backgroundColor: room.accentColor }}></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
