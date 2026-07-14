import React, { useState } from "react";
import { PROGRAM_TRACKS } from "../data/programData";
import { Sparkles, ArrowRight, UserCheck, Timer, Star, Globe, Award, HelpCircle } from "lucide-react";
import { motion } from "motion/react";
import { ProgramTrack } from "../types";

interface Props {
  onSelectTrack: (trackId: string) => void;
}

export default function ProgramsSection({ onSelectTrack }: Props) {
  const [activeTab, setActiveTab] = useState<"culture" | "oneday">("culture");

  const cultureTracks = PROGRAM_TRACKS.filter(t => t.id.startsWith("culture"));
  const onedayTracks = PROGRAM_TRACKS.filter(t => !t.id.startsWith("culture"));

  const currentTracks = activeTab === "culture" ? cultureTracks : onedayTracks;

  return (
    <section 
      id="programs-section" 
      className="py-24 px-4 md:px-12 bg-brand-bg text-brand-dark border-b-4 border-brand-dark relative grainy"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 pb-6 border-b-2 border-brand-dark/20 gap-4">
          <div>
            <span className="font-mono text-xs font-bold text-brand-accent tracking-widest uppercase flex items-center gap-1.5">
              <Star className="w-4.5 h-4.5 fill-current text-brand-accent animate-pulse" /> SELECT YOUR DESTINY
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase mt-2">
              TRAINING PROGRAMS
            </h2>
          </div>
          <div>
            <p className="text-brand-dark/70 text-xs md:text-sm max-w-md font-sans leading-relaxed">
              본인의 일정과 목적에 완벽하게 일치하는 맞춤형 아카이브 트레이닝 프로그램을 선택하세요. 
              <strong>4박 5일~6박 7일간의 풍성한 글로벌 문화 탐방 패키지</strong>부터, <strong>단기 집중 훈련 코스</strong>까지 다양하게 마련되어 있습니다.
            </p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab("culture")}
            className={`px-6 py-3.5 font-display font-bold uppercase text-sm md:text-base border-2 border-brand-dark transition-all duration-200 flex items-center gap-2 cursor-pointer ${
              activeTab === "culture"
                ? "bg-brand-dark text-brand-bg shadow-[4px_4px_0px_0px_#0f0f0e]"
                : "bg-transparent text-brand-dark hover:bg-brand-dark hover:text-brand-lime"
            }`}
          >
            <Globe className="w-4.5 h-4.5" /> 🇰🇷 K-POP 글로벌 문화체험 연수 (4박~6박)
          </button>
          <button
            onClick={() => setActiveTab("oneday")}
            className={`px-6 py-3.5 font-display font-bold uppercase text-sm md:text-base border-2 border-brand-dark transition-all duration-200 flex items-center gap-2 cursor-pointer ${
              activeTab === "oneday"
                ? "bg-brand-dark text-brand-bg shadow-[4px_4px_0px_0px_#0f0f0e]"
                : "bg-transparent text-brand-dark hover:bg-brand-dark hover:text-brand-lime"
            }`}
          >
            <Award className="w-4.5 h-4.5" /> ⚡ 단기 원데이 집중 클래스 (1~2일)
          </button>
        </div>

        {/* Programs Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {currentTracks.map((track: ProgramTrack, idx) => (
            <motion.div 
              key={track.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`border-4 border-brand-dark bg-brand-bg p-8 flex flex-col justify-between transition-all duration-300 relative ${track.accentColor}`}
            >
              {/* Badge */}
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 text-[10px] font-mono font-bold uppercase border border-brand-dark/20 ${track.badgeColor}`}>
                  {track.tag}
                </span>
              </div>

              <div>
                {/* Title & Level Info */}
                <div className="flex gap-2 items-center mb-1.5 text-xs font-mono font-bold text-brand-dark/60">
                  <span className="flex items-center gap-1 bg-brand-dark/5 px-2 py-0.5 rounded-sm">
                    <Timer className="w-3.5 h-3.5" /> {track.duration}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 bg-brand-dark/5 px-2 py-0.5 rounded-sm">
                    <UserCheck className="w-3.5 h-3.5" /> {track.level}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-black uppercase tracking-tight text-brand-dark mb-2 leading-none">
                  {track.title}
                </h3>
                <p className="text-xs font-bold text-brand-accent mb-4 min-h-[34px] leading-snug">
                  {track.subtitle}
                </p>

                <p className="text-xs text-brand-dark/80 leading-relaxed mb-6 border-b border-brand-dark/15 pb-6 min-h-[100px]">
                  {track.description}
                </p>

                {/* Highlights checklist */}
                <div className="flex flex-col gap-3 mb-8">
                  <p className="text-[10px] font-mono font-black uppercase tracking-wider text-brand-dark/50">
                    프로그램 핵심 스케줄 & 혜택
                  </p>
                  {track.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5">
                      <span className="text-brand-accent font-display text-sm mt-0.5">✦</span>
                      <p className="text-xs text-brand-dark/90 font-medium leading-relaxed">
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action pricing / Booking CTA */}
              <div className="border-t-2 border-brand-dark/15 pt-6 flex justify-between items-center mt-auto">
                <div>
                  <span className="text-[10px] font-mono text-brand-dark/40 block">체험 비용 (1인 기준)</span>
                  <span className="text-2xl font-mono font-black tracking-tight text-brand-dark text-brand-accent">{track.price}</span>
                </div>

                <button 
                  onClick={() => onSelectTrack(track.id)}
                  className="p-3.5 bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-brand-bg hover:scale-105 transition-all duration-200 rounded-none cursor-pointer border-2 border-brand-dark"
                  title="예약 및 문의하기"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Policy Panel (Specifically required parameters) */}
        <div className="mt-12 p-6 md:p-8 border-4 border-brand-dark bg-brand-dark text-brand-bg relative flex flex-col gap-6 text-left">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-brand-lime text-brand-dark font-mono text-[10px] font-bold uppercase rounded-sm">
              GLOBAL APPLICATION POLICY
            </span>
            <h4 className="font-display font-bold text-base text-white uppercase">
              해외 연수 문화체험 패키지 유의사항 및 공통 지원 혜택 안내
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans text-brand-bg/85 leading-relaxed">
            <div className="flex flex-col gap-3 border-r border-white/10 pr-6">
              <div className="flex items-start gap-2">
                <span className="text-brand-lime font-mono font-bold">●</span>
                <p>
                  <strong>비용 불포함 항목:</strong> 해외 왕복 항공권은 본인 별도 발권 기준이며, 주최측이 정한 공식 지정 숙소 이외의 호텔 이용을 희망하실 시 추가 호텔비가 별도 부과됩니다.
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-brand-lime font-mono font-bold">●</span>
                <p>
                  <strong>비자(VISA) 발급 관련:</strong> 대한민국 입국용 관광 비자는 소속 국가 및 대사관을 통해 <strong>자체 해결</strong>을 원칙으로 합니다. 비자 발급 서류 대행 및 추가 업무는 예약 문의 센터를 통해 별도 상담이 가능합니다.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <span className="text-brand-pink font-mono font-bold">★</span>
                <p>
                  <strong>공식 초청장 전격 발급:</strong> 공신력 있는 **월드케이팝센터**에서 <strong>민보이스(MinVoice)</strong> 공동 승인을 마친 대한민국 정부 제출용 공식 기관 초청장을 발급하여 원활한 비자 발급 통과를 지원합니다.
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-brand-pink font-mono font-bold">★</span>
                <p>
                  <strong>지도자 자격증 2급 자동 발행:</strong> 4박 5일 이상의 모든 연수 문화체험 참가 수료자 전원에게는 <strong>한국케이팝협회 공인 지도자 자격증 2급</strong>이 공식 수여됩니다.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-brand-bg/50">
            <span>ISSUED BY: KOREA K-POP ASSOCIATION</span>
            <span>HOST: JUNE ENTERTAINMENT CO., LTD.</span>
            <button 
              onClick={() => document.getElementById("scheduler-section")?.scrollIntoView({ behavior: "smooth" })}
              className="text-brand-lime hover:underline flex items-center gap-1 uppercase"
            >
              간편 이메일 신청 센터로 가기 <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
