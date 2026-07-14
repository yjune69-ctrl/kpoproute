import React from "react";
import { ChevronLeft, Coins, Award, Sparkles } from "lucide-react";
import KpopEcosystem from "./KpopEcosystem";

interface KpopTokenAuditionProps {
  onBackToHome: () => void;
  genName: string;
}

export default function KpopTokenAudition({ onBackToHome, genName }: KpopTokenAuditionProps) {
  return (
    <div className="min-h-screen bg-[#0d0d0c] text-brand-bg py-12 px-4 md:px-8 relative overflow-hidden">
      {/* Background flare visuals */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-pink/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-12 right-1/4 w-96 h-96 bg-brand-lime/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col gap-8 relative z-10">
        
        {/* Navigation back and header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 text-left">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBackToHome}
              className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-md border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer font-sans text-xs font-bold"
            >
              <ChevronLeft className="w-4 h-4" /> 월드 포털로 가기
            </button>
            <div className="h-6 w-[1px] bg-white/10"></div>
            <div>
              <span className="text-[10px] font-mono text-brand-pink font-bold uppercase tracking-widest block">AI STUDIO / ROOM 05</span>
              <h1 className="font-display font-black text-2xl uppercase tracking-tight text-white flex items-center gap-2">
                💎 K-POP 토큰 & 오디션 <span className="px-1.5 py-0.5 bg-brand-pink/10 border border-brand-pink/20 text-brand-pink text-[9px] font-bold uppercase rounded-sm">ECOSYSTEM</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Embedded KpopEcosystem container */}
        <div className="w-full">
          <KpopEcosystem genName={genName} />
        </div>

      </div>
    </div>
  );
}
