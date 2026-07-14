import React from "react";
import { Zap, HelpCircle, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-dark text-brand-bg py-16 px-4 md:px-12 border-t-4 border-brand-dark font-mono text-xs">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Top block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-12 border-b border-brand-bg/15">
          <div>
            <h2 className="font-display font-bold text-3xl text-brand-bg uppercase tracking-tighter">
              K-POP <span className="text-brand-lime">ROUTE</span>
            </h2>
            <p className="text-brand-bg/60 text-xs mt-1.5 max-w-sm font-sans font-medium">
              JuneEnt 자회사 kpop route는 전 세계 미래 아티스트들을 기술과 문화의 융합 무대로 연결하는 혁신 아카데미 플랫폼입니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => document.getElementById("programs-section")?.scrollIntoView({ behavior: "smooth" })}
              className="px-4 py-2 bg-brand-bg/5 hover:bg-brand-lime hover:text-brand-dark transition-all text-brand-bg cursor-pointer"
            >
              PROGRAMS
            </button>
            <button 
              onClick={() => document.getElementById("practice-section")?.scrollIntoView({ behavior: "smooth" })}
              className="px-4 py-2 bg-brand-bg/5 hover:bg-brand-accent hover:text-brand-bg transition-all text-brand-bg cursor-pointer"
            >
              AI STUDIO
            </button>
            <button 
              onClick={() => document.getElementById("scheduler-section")?.scrollIntoView({ behavior: "smooth" })}
              className="px-4 py-2 bg-brand-bg/5 hover:bg-brand-pink hover:text-white transition-all text-brand-bg cursor-pointer"
            >
              RESERVATION
            </button>
            <button 
              onClick={scrollToTop}
              className="p-2.5 bg-brand-bg/10 hover:bg-brand-bg hover:text-brand-dark transition-all cursor-pointer"
              title="맨 위로 이동"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-[11px] text-brand-bg/60">
          <div>
            <p className="font-bold text-brand-bg uppercase mb-3 text-xs tracking-wider">주식회사 준엔터테인먼트</p>
            <p className="font-sans leading-relaxed">
              대표이사: 양준영(yang joon young) <br />
              사업자등록번호: 299-81-00818 <br />
              대중문화예술기획업 등록번호: 제18228호
            </p>
          </div>

          <div>
            <p className="font-bold text-brand-bg uppercase mb-3 text-xs tracking-wider">kpop route 본점 주소</p>
            <p className="font-sans leading-relaxed">
              서울특별시 강남구 봉은사로 137 상원빌딩 <br />
              인포메이션 센터: 401호 <br />
              오디션 심사 아카이브실: 502호
            </p>
          </div>

          <div>
            <p className="font-bold text-brand-bg uppercase mb-3 text-xs tracking-wider">SYSTEM METRICS</p>
            <p className="leading-relaxed">
              VIRTUAL_MIXER: v4.11-STABLE <br />
              AI_MODEL: GEMINI_3.5_FLASH <br />
              MOTION_FPS: 60Hz REALTIME <br />
              STATUS: SYNCED TO MAIN_FRAME
            </p>
          </div>

          <div>
            <p className="font-bold text-brand-bg uppercase mb-3 text-xs tracking-wider">LEGAL DISCLAIMER</p>
            <p className="font-sans leading-relaxed">
              본 웹사이트의 체험 음원 녹음 및 댄스 카메라 수집 정보는 수강생의 동의 하에 JuneEnt 오디션 캐스팅 전형 자료로만 활용되며, 외부 제3자에게 유출되지 않습니다.
            </p>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] text-brand-bg/35 border-t border-brand-bg/10 pt-8 gap-4">
          <p>© 2026 June Entertainment Co., Ltd. & kpop route. All Rights Reserved.</p>
          <div className="flex gap-4">
            <span>TERMS OF SERVICE</span>
            <span>PRIVACY POLICY</span>
            <span>AUDITION RECRUITMENT</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
