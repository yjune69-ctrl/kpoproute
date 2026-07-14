import React, { useState, useEffect } from "react";
import HeroSection from "./components/HeroSection";
import StorySection from "./components/StorySection";
import ProgramsSection from "./components/ProgramsSection";
import InteractivePractice from "./components/InteractivePractice";
import SchedulerSection from "./components/SchedulerSection";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import KpopGradingSystemSection from "./components/KpopGradingSystemSection";
import { Zap, Sparkles, Menu, X, ArrowUpRight, Database, User as UserIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { auth, onAuthStateChangedCustom, isOfflineMode } from "./lib/firebase";
import { User } from "firebase/auth";
import AuthModal from "./components/AuthModal";

// Import separate room pages
import AiDancingMatcher from "./components/AiDancingMatcher";
import IdolConceptBuilder from "./components/IdolConceptBuilder";
import VocalPitchTester from "./components/VocalPitchTester";
import KpopKukkiwonGrading from "./components/KpopKukkiwonGrading";
import KpopTokenAudition from "./components/KpopTokenAudition";

export default function App() {
  const [selectedTrackId, setSelectedTrackId] = useState<string>("stage-debut");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewPage, setViewPage] = useState<"home" | "dance" | "concept" | "vocal" | "kukkiwon" | "token">("home");
  const [genName, setGenName] = useState<string>("");
  const [user, setUser] = useState<User | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChangedCustom((firebaseUser) => {
      setUser(firebaseUser);
    });
    
    const handleOpenAuth = () => setAuthModalOpen(true);
    window.addEventListener("open-auth", handleOpenAuth);

    return () => {
      if (unsubscribe) unsubscribe();
      window.removeEventListener("open-auth", handleOpenAuth);
    };
  }, []);

  const handleSelectTrack = (trackId: string) => {
    setSelectedTrackId(trackId);
    // Smoothly scroll to the scheduler section
    const target = document.getElementById("scheduler-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSection = (id: string) => {
    setViewPage("home");
    setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
    setMobileMenuOpen(false);
  };

  const handleEnterRoom = (roomId: "dance" | "concept" | "vocal" | "kukkiwon" | "token") => {
    setViewPage(roomId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToHome = () => {
    setViewPage("home");
    setTimeout(() => {
      const target = document.getElementById("practice-section");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-dark selection:bg-brand-lime selection:text-brand-dark">
      
      {/* --- STICKY NAV BAR (Only show fully on home or in mini form on pages) --- */}
      <nav className="fixed top-0 left-0 w-full bg-brand-bg/85 backdrop-blur-md border-b-2 border-brand-dark z-50 py-3.5 px-4 md:px-12 flex justify-between items-center">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={handleBackToHome}>
          <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 bg-brand-dark text-brand-bg uppercase tracking-wider">
            JuneEnt
          </span>
          <span className="font-display font-bold text-lg tracking-tighter uppercase text-brand-dark">
            kpop route <span className="text-brand-accent">✦</span>
          </span>
          {isOfflineMode && (
            <span className="hidden sm:inline-block font-mono text-[9px] font-bold px-1.5 py-0.5 bg-amber-500 text-brand-dark border border-brand-dark uppercase tracking-wider rounded-sm shadow-[1.5px_1.5px_0px_0px_rgba(15,15,14,1)] animate-pulse">
              SANDBOX MODE
            </span>
          )}
        </div>

        {/* Desktop Anchor Menu */}
        <div className="hidden md:flex items-center gap-8 font-mono text-[11px] font-bold uppercase tracking-wider">
          <button onClick={() => scrollToSection("story-section")} className="hover:text-brand-accent transition-colors cursor-pointer">BRAND CORE</button>
          <button onClick={() => scrollToSection("programs-section")} className="hover:text-brand-accent transition-colors cursor-pointer">PROGRAMS</button>
          <button onClick={() => handleEnterRoom("dance")} className="hover:text-brand-accent transition-colors cursor-pointer text-brand-pink">🕺 AI DANCE</button>
          <button onClick={() => handleEnterRoom("concept")} className="hover:text-brand-accent transition-colors cursor-pointer text-brand-lime">✦ CONCEPT</button>
          <button onClick={() => handleEnterRoom("vocal")} className="hover:text-brand-accent transition-colors cursor-pointer text-brand-accent">🎤 VOCAL</button>
          <button onClick={() => handleEnterRoom("kukkiwon")} className="hover:text-brand-accent transition-colors cursor-pointer text-amber-500">🥋 KUKKIWON</button>
          <button onClick={() => handleEnterRoom("token")} className="hover:text-brand-accent transition-colors cursor-pointer text-teal-500">💎 TOKEN</button>
        </div>

        {/* Call to action & Database Auth button */}
        <div className="hidden md:flex items-center gap-3">
          <button 
            onClick={() => setAuthModalOpen(true)}
            className="px-4 py-2 bg-brand-lime text-brand-dark hover:bg-brand-dark hover:text-brand-bg transition-all font-mono text-[10px] font-bold uppercase border-2 border-brand-dark flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,15,14,1)] animate-bounce-subtle"
            title="계정 허브 열기"
          >
            <Database className="w-3.5 h-3.5" />
            <span>{user ? (user.displayName || "MY PAGE") : "LOGIN"}</span>
          </button>
          <button 
            onClick={() => scrollToSection("scheduler-section")}
            className="px-4 py-2 bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-brand-bg transition-all font-mono text-[10px] font-bold uppercase border-2 border-brand-dark flex items-center gap-1.5 cursor-pointer"
          >
            예약 센터 <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button 
          onClick={() => setMobileMenuOpen(prev => !prev)}
          className="md:hidden p-1.5 text-brand-dark focus:outline-none cursor-pointer"
          title="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* --- MOBILE DRAW ACCORDION MENU --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[57px] left-0 w-full bg-brand-bg border-b-2 border-brand-dark z-40 flex flex-col font-mono text-xs font-bold uppercase tracking-wider text-left shadow-lg overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              <button onClick={() => scrollToSection("story-section")} className="py-2.5 text-brand-dark border-b border-brand-dark/10 text-left hover:text-brand-accent cursor-pointer">BRAND CORE</button>
              <button onClick={() => scrollToSection("programs-section")} className="py-2.5 text-brand-dark border-b border-brand-dark/10 text-left hover:text-brand-accent cursor-pointer">PROGRAMS</button>
              <button onClick={() => { handleEnterRoom("dance"); setMobileMenuOpen(false); }} className="py-2.5 text-brand-pink border-b border-brand-dark/10 text-left cursor-pointer">🕺 스마트폰 AI 댄싱 매처</button>
              <button onClick={() => { handleEnterRoom("concept"); setMobileMenuOpen(false); }} className="py-2.5 text-brand-lime border-b border-brand-dark/10 text-left cursor-pointer">✦ 데뷔 콘셉트 빌더</button>
              <button onClick={() => { handleEnterRoom("vocal"); setMobileMenuOpen(false); }} className="py-2.5 text-brand-accent border-b border-brand-dark/10 text-left cursor-pointer">🎤 보컬 주파수 테스트</button>
              <button onClick={() => { handleEnterRoom("kukkiwon"); setMobileMenuOpen(false); }} className="py-2.5 text-amber-500 border-b border-brand-dark/10 text-left cursor-pointer">🥋 K-POP 국기원 단증소</button>
              <button onClick={() => { handleEnterRoom("token"); setMobileMenuOpen(false); }} className="py-2.5 text-teal-500 border-b border-brand-dark/10 text-left cursor-pointer">💎 K-POP 토큰 & 오디션</button>
              <button 
                onClick={() => { setAuthModalOpen(true); setMobileMenuOpen(false); }}
                className="w-full py-3 bg-brand-lime text-brand-dark text-center text-xs font-bold uppercase tracking-wider mt-2 border-2 border-brand-dark hover:bg-brand-pink transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Database className="w-3.5 h-3.5" />
                {user ? (user.displayName || "MY SPACE") : "LOGIN"}
              </button>
              <button 
                onClick={() => { scrollToSection("scheduler-section"); setMobileMenuOpen(false); }}
                className="w-full py-3 bg-brand-dark text-brand-bg text-center text-xs uppercase tracking-widest mt-1 hover:bg-brand-accent cursor-pointer border-2 border-brand-dark"
              >
                BOOKING RESERVATION
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CONTENT WORKSPACE (Router Viewport) --- */}
      <main className="flex-grow pt-[57px]">
        <AnimatePresence mode="wait">
          {viewPage === "home" && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* 1. Hero block */}
              <HeroSection />

              {/* 2. Story block */}
              <StorySection />

              {/* 3. Programs grid block */}
              <ProgramsSection onSelectTrack={handleSelectTrack} />

              {/* 3.5. K-Pop Grading System (Roadmap & 8 Belts Core Values) */}
              <KpopGradingSystemSection />

              {/* 4. Interactive practice lobby */}
              <InteractivePractice onEnterRoom={handleEnterRoom} />

              {/* 5. Scheduling / booking form */}
              <SchedulerSection selectedTrackId={selectedTrackId} />

              {/* 6. FAQ Block */}
              <FaqSection />
            </motion.div>
          )}

          {viewPage === "dance" && (
            <motion.div
              key="page-dance"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <AiDancingMatcher 
                onBackToHome={handleBackToHome}
                onNavigateToKukkiwon={() => setViewPage("kukkiwon")}
                genName={genName}
                setGenName={setGenName}
              />
            </motion.div>
          )}

          {viewPage === "concept" && (
            <motion.div
              key="page-concept"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <IdolConceptBuilder 
                onBackToHome={handleBackToHome}
                genName={genName}
                setGenName={setGenName}
              />
            </motion.div>
          )}

          {viewPage === "vocal" && (
            <motion.div
              key="page-vocal"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <VocalPitchTester 
                onBackToHome={handleBackToHome}
                genName={genName}
              />
            </motion.div>
          )}

          {viewPage === "kukkiwon" && (
            <motion.div
              key="page-kukkiwon"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <KpopKukkiwonGrading 
                onBackToHome={handleBackToHome}
              />
            </motion.div>
          )}

          {viewPage === "token" && (
            <motion.div
              key="page-token"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <KpopTokenAudition 
                onBackToHome={handleBackToHome}
                genName={genName}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* --- FOOTER REGION --- */}
      <Footer />

      {/* --- DATABASE & AUTH SYSTEM PORTAL OVERLAY --- */}
      <AuthModal 
        user={user} 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
      />

    </div>
  );
}
