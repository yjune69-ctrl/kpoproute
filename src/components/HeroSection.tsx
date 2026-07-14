import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Zap, ArrowDown, Play, Maximize2 } from "lucide-react";

export default function HeroSection() {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const scrollToExplore = () => {
    document.getElementById("story-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-16 pb-12 px-4 md:px-12 border-b-4 border-brand-dark grainy bg-brand-bg">
      {/* Absolute floating accents inspired by the brutalist user image */}
      <div className="absolute top-28 left-6 md:left-20 animate-pulse text-brand-dark z-10 pointer-events-none">
        <span className="text-4xl md:text-6xl font-display">✦</span>
      </div>
      <div className="absolute bottom-28 right-6 md:right-24 text-brand-dark z-10 pointer-events-none">
        <span className="text-4xl md:text-6xl font-display inline-block animate-bounce">⚡</span>
      </div>

      {/* Main Grid content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
        
        {/* Left Column - Brutalist Text Hierarchy */}
        <div className="lg:col-span-7 flex flex-col gap-6 z-10">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-brand-dark text-brand-lime text-xs font-mono font-bold tracking-widest uppercase">
              JuneEnt official incubator
            </span>
            <span className="px-3 py-1 bg-brand-pink text-white text-xs font-mono font-bold tracking-widest uppercase animate-pulse">
              LIVE PREVIEW ACTIVE
            </span>
          </div>

          <div className="flex flex-col">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-display font-bold leading-none tracking-tighter text-brand-dark text-6xl sm:text-8xl md:text-[9.5rem] uppercase"
            >
              K-POP
              <br />
              <span className="text-brand-accent relative">
                ROUTE
                <span className="absolute -top-3 md:-top-5 right-0 text-brand-dark font-mono text-xs font-normal tracking-normal lowercase opacity-80">
                  ©2026_K-CULTURE
                </span>
              </span>
            </motion.h1>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="max-w-xl text-lg md:text-xl font-sans text-brand-dark/90 leading-relaxed font-medium"
          >
            미래 지향적 버추얼 스튜디오와 실시간 AI 댄스 피드백 시스템으로 무장한
            JuneEnt만의 차세대 K-Pop 아이돌 문화 체험 공간. 단 하루 만에 준비된 아티스트로 다시 태어납니다.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-4 mt-2"
          >
            <button 
              onClick={() => document.getElementById("practice-section")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-brand-bg font-display font-bold text-lg uppercase border-2 border-brand-dark shadow-[4px_4px_0px_0px_#101010] hover:shadow-none transition-all duration-200 cursor-pointer flex items-center gap-2"
            >
              <Zap className="w-5 h-5 fill-current" /> AI 오디션 테스트
            </button>
            <button 
              onClick={scrollToExplore}
              className="px-8 py-4 bg-transparent text-brand-dark hover:bg-brand-dark hover:text-brand-lime font-display font-bold text-lg uppercase border-2 border-brand-dark transition-all duration-200 cursor-pointer flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" /> 프로그램 둘러보기
            </button>
          </motion.div>
        </div>

        {/* Right Column - Spline 3D Frame & Branding */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="w-full aspect-square md:h-[500px] border-4 border-brand-dark bg-brand-dark shadow-[12px_12px_0px_0px_rgba(15,15,14,1)] relative overflow-hidden flex flex-col justify-between"
          >
            {/* Custom IFrame viewport header */}
            <div className="w-full bg-brand-dark px-4 py-2 border-b-2 border-brand-bg/20 flex justify-between items-center z-10">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-brand-accent"></span>
                <span className="w-3 h-3 rounded-full bg-brand-lime"></span>
                <span className="w-3 h-3 rounded-full bg-brand-pink"></span>
              </div>
              <span className="font-mono text-xs text-brand-bg/50 select-none hidden sm:inline">INTERACTIVE_3D_STAGE.EXE</span>
              <button 
                onClick={() => setIsFullScreen(true)}
                className="flex items-center gap-1 px-2 py-0.5 bg-brand-lime/15 border border-brand-lime/30 text-brand-lime font-mono text-[9px] font-bold rounded hover:bg-brand-lime hover:text-brand-dark hover:border-transparent transition-all cursor-pointer animate-pulse"
                title="전체 화면으로 3D 구동하기"
              >
                <Maximize2 className="w-2.5 h-2.5" /> [전체 화면]
              </button>
            </div>

            {/* Spline Iframe Wrapper */}
            <div className="w-full flex-grow relative bg-[#0a0a0a]">
              <iframe 
                src="https://my.spline.design/r4xbot-CryZXNAFioZkTrziZCzcLQPb/" 
                frameBorder="0" 
                width="100%" 
                height="100%"
                title="Spline 3D Character Model"
                className="absolute inset-0 w-full h-full pointer-events-auto"
                referrerPolicy="no-referrer"
              ></iframe>
            </div>

            {/* Custom IFrame viewport footer */}
            <div className="w-full bg-brand-dark px-4 py-3 border-t-2 border-brand-bg/20 flex justify-between items-center z-10 font-mono text-[10px] text-brand-bg/60">
              <span>MODEL: R4XBOT_v1.0</span>
              <span className="text-brand-lime animate-pulse">DRAG & SPIN ROBOT</span>
            </div>
          </motion.div>

          {/* 3D FULLSCREEN STAGE OVERLAY */}
          <AnimatePresence>
            {isFullScreen && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black flex flex-col justify-between p-4 md:p-8 select-none"
              >
                {/* Fullscreen header */}
                <div className="flex justify-between items-center border-b border-white/20 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 bg-red-600 rounded-full animate-pulse"></span>
                    <span className="text-white font-mono text-xs sm:text-sm tracking-widest font-bold">LIVE IMMERSIVE 3D R4XBOT STAGE (전체화면 구동)</span>
                  </div>
                  <button 
                    onClick={() => setIsFullScreen(false)}
                    className="px-4 py-2 border-2 border-white text-white hover:bg-brand-lime hover:text-brand-dark hover:border-brand-lime font-mono text-xs font-bold uppercase transition-all cursor-pointer"
                  >
                    [X] CLOSE STAGE (돌아가기)
                  </button>
                </div>

                {/* Main Fullscreen Iframe */}
                <div className="w-full flex-grow relative my-4 bg-black">
                  <iframe 
                    src="https://my.spline.design/r4xbot-CryZXNAFioZkTrziZCzcLQPb/" 
                    frameBorder="0" 
                    width="100%" 
                    height="100%"
                    title="Spline 3D Character Model Fullscreen"
                    className="absolute inset-0 w-full h-full"
                    referrerPolicy="no-referrer"
                  ></iframe>

                  {/* Floating tech overlays */}
                  <div className="absolute top-4 left-4 p-4 bg-black/60 border border-white/10 rounded-lg font-mono text-[10px] text-white/70 flex flex-col gap-1 pointer-events-none">
                    <span className="text-brand-lime font-bold">● ENGINE_READY</span>
                    <span>RENDER_MODE: WEBGL_3D_ACCEL</span>
                    <span>STABILITY: ACTIVE_99.9%</span>
                    <span>CONTROLS: DRAG TO ROTATE / WHEEL TO ZOOM</span>
                  </div>

                  <div className="absolute bottom-4 right-4 p-4 bg-black/60 border border-white/10 rounded-lg font-mono text-[10px] text-white/70 text-right flex flex-col gap-1 pointer-events-none">
                    <span className="text-brand-pink font-bold">KPOP_ROUTE_3D_CENTER</span>
                    <span>PORT_INGRESS: 3000</span>
                    <span>SEOUL_METROPOLIS_SVC</span>
                  </div>
                </div>

                {/* Fullscreen footer */}
                <div className="border-t border-white/20 pt-4 flex flex-col sm:flex-row justify-between items-center text-white/60 font-mono text-[10px] sm:text-xs gap-4">
                  <span>MODEL ID: r4xbot-CryZXNAFioZkTrziZCzcLQPb</span>
                  <span className="text-brand-lime font-bold text-center">DRAG AND INTERACT WITH THE AI STAGE ROBOT</span>
                  <span>©2026 JUNE ENTERTAINMENT INC.</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Miniature credits block at bottom of card */}
          <div className="absolute -bottom-8 right-2 font-mono text-[11px] text-brand-dark/50 flex gap-4">
            <span>LATITUDE: 37.5665° N</span>
            <span>SEOUL_METROPOLIS</span>
          </div>
        </div>

      </div>

      {/* Floating Status / Counter footer inside Hero */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-12 pt-6 border-t border-brand-dark/20 font-mono text-sm gap-4">
        <div className="flex gap-8">
          <div>
            <p className="text-brand-dark/40 text-xs">FOUNDED BY</p>
            <p className="font-bold">JUNE ENTERTAINMENT</p>
          </div>
          <div>
            <p className="text-brand-dark/40 text-xs">TECH STACK</p>
            <p className="font-bold">AI MOTION + VR MIXING</p>
          </div>
          <div>
            <p className="text-brand-dark/40 text-xs">LOCATION</p>
            <p className="font-bold">SEOUL, KOREA</p>
          </div>
        </div>

        <button 
          onClick={scrollToExplore}
          className="flex items-center gap-2 hover:text-brand-accent transition-colors font-bold group"
        >
          <span>SCROLL DOWN TO EXPLORE</span>
          <ArrowDown className="w-4 h-4 animate-bounce group-hover:text-brand-accent" />
        </button>
      </div>
    </section>
  );
}
