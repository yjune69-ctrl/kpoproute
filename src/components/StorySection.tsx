import React from "react";
import { STORY_HIGHLIGHTS } from "../data/programData";
import { Cpu, Film, Music, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function StorySection() {
  const getIcon = (id: string) => {
    switch (id) {
      case "tech": return <Cpu className="w-8 h-8 text-brand-lime" />;
      case "vocal": return <Music className="w-8 h-8 text-brand-pink" />;
      case "style": return <Film className="w-8 h-8 text-brand-accent" />;
      default: return <ShieldCheck className="w-8 h-8 text-brand-lime" />;
    }
  };

  return (
    <section 
      id="story-section" 
      className="py-24 px-4 md:px-12 bg-brand-dark text-brand-bg glow-grid relative overflow-hidden border-b-4 border-brand-dark"
    >
      {/* Dynamic Background Circle Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-accent/10 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-lime/10 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block with Dual Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-8 border-b border-brand-bg/20">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="text-brand-lime font-mono text-sm tracking-widest font-bold uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-lime"></span> BRAND CORE STRATEGY
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-tight uppercase leading-tight">
              NEXT GEN ENTERTAINMENT <br />
              <span className="text-brand-lime font-display">K-POP INCUBATING</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-brand-bg/70 text-sm font-mono max-w-sm ml-auto">
              JuneEnt는 엔터테인먼트 비즈니스를 예술과 미래 기술의 총합으로 재정의합니다. 'kpop route'는 그 비전을 실현하는 가상 현실 및 AI 기반의 아이돌 아카데미입니다.
            </p>
          </div>
        </div>

        {/* Story Intro / Vision Statement */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-20">
          <div className="md:col-span-6">
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase leading-snug mb-6 text-brand-accent">
              "당신의 가장 파격적인 스타성을 미래 기술의 무대로 끌어올리다."
            </h3>
            <p className="text-brand-bg/85 text-base md:text-lg leading-relaxed mb-6 font-medium">
              국내 최정상 JuneEnt 자회사인 **kpop route**는 단순 관람이나 일반 댄스 학원의 커리큘럼을 넘어섭니다. 우리는 기획사의 최첨단 하드웨어와 실제 아이돌 트레이닝 테크놀로지를 일반인 체험용 플랫폼으로 이식했습니다.
            </p>
            <p className="text-brand-bg/70 text-sm leading-relaxed">
              모션 캡처 아바타 융합 댄싱, 64채널 가상 믹싱룸에서의 고속 음원 디렉팅, 프로페셔널 아티스트의 메이크업 룸까지. 이곳에서 흘리는 땀방울은 JuneEnt의 독점 오디션 데이터베이스로 안전하게 아카이빙됩니다.
            </p>
          </div>
          
          <div className="md:col-span-6 flex justify-center">
            {/* Custom decorative graphic box simulating a futuristic digital scan */}
            <div className="w-full max-w-md aspect-video border-2 border-brand-lime bg-brand-dark/80 relative overflow-hidden p-6 flex flex-col justify-between shadow-[8px_8px_0px_0px_#b4ff00]">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-brand-lime/30 animate-scan pointer-events-none"></div>
              <div className="flex justify-between items-start font-mono text-xs text-brand-lime">
                <span>SYSTEM_DIAGNOSTIC: ACTIVE</span>
                <span className="animate-pulse">● SAMPLING</span>
              </div>
              <div className="my-auto py-4">
                <p className="font-mono text-3xl font-bold tracking-tighter text-brand-lime mb-2">99.8% ACCURACY</p>
                <p className="text-xs text-brand-bg/80">K-Pop 안무 각도와 박자 정밀 분석. JuneEnt 소속 댄서 1,200명의 AI 학습 데이터 기반 실시간 피드백 모듈 가동 중.</p>
              </div>
              <div className="flex justify-between items-end font-mono text-[10px] text-brand-bg/40 border-t border-brand-bg/15 pt-2">
                <span>VERSION: K-INCUBATE-V4</span>
                <span>© JUNE ENTERTAINMENT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STORY_HIGHLIGHTS.map((highlight, index) => (
            <motion.div 
              key={highlight.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="p-8 border-2 border-brand-bg/20 bg-brand-dark/50 hover:bg-brand-dark/95 hover:border-brand-lime transition-all duration-300 group flex flex-col justify-between h-[300px]"
            >
              <div className="flex justify-between items-start">
                <div className="p-3 bg-brand-bg/10 group-hover:bg-brand-lime/10 group-hover:scale-110 transition-all duration-300">
                  {getIcon(highlight.id)}
                </div>
                <span className="font-mono text-3xl font-bold text-brand-bg/20 group-hover:text-brand-lime/30 transition-colors">
                  {highlight.num}
                </span>
              </div>
              
              <div className="mt-6">
                <p className="font-mono text-[11px] text-brand-lime tracking-widest font-bold uppercase mb-1">{highlight.title}</p>
                <h4 className="font-display text-xl font-bold text-brand-bg mb-2">{highlight.titleKo}</h4>
                <p className="text-xs text-brand-bg/60 group-hover:text-brand-bg/90 leading-relaxed transition-colors">
                  {highlight.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
