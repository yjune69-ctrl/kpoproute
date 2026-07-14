import React, { useState } from "react";
import { 
  Sparkles, Sparkle, Loader2, Send, ChevronLeft, 
  User, Compass, Brush, Feather, Calendar, 
  UserCheck, Award, Heart, Shield, RefreshCw 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ConceptResult {
  groupName: string;
  conceptDescription: string;
  fandomName: string;
  debutSongTitle: string;
  visualVibe: string;
  curriculum: string[];
}

interface IdolConceptBuilderProps {
  onBackToHome: () => void;
  genName: string;
  setGenName: (name: string) => void;
}

export default function IdolConceptBuilder({ onBackToHome, genName, setGenName }: IdolConceptBuilderProps) {
  const [genPosition, setGenPosition] = useState<string>("All-Rounder Centre");
  const [genStyle, setGenStyle] = useState<string>("cyberpunk");
  const [genDescription, setGenDescription] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [conceptResult, setConceptResult] = useState<ConceptResult | null>(null);

  const generateIdolConcept = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!genName.trim()) {
      setErrorMsg("연습생 성명(이름)을 먼저 입력해주세요.");
      return;
    }

    setIsGenerating(true);
    setErrorMsg("");
    setConceptResult(null);

    try {
      const response = await fetch("/api/generate-concept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: genName,
          visualStyle: genStyle,
          position: genPosition,
          conceptDescription: genDescription,
        }),
      });

      const data = await response.json();
      if (data.success && data.concept) {
        setConceptResult(data.concept);
      } else {
        throw new Error(data.error || "컨셉 연산 중 일시적인 서버 지연이 발생했습니다. 다시 시도해 주세요.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "서버와 통신할 수 없습니다. 다시 시도해주세요.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0c] text-brand-bg py-12 px-4 md:px-8 relative overflow-hidden">
      {/* Background neon dynamic grids and flares */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-brand-lime/5 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-brand-pink/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto flex flex-col gap-8 relative z-10">
        
        {/* Navigation header */}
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
              <span className="text-[10px] font-mono text-brand-lime font-bold uppercase tracking-widest block">AI STUDIO / ROOM 02</span>
              <h1 className="font-display font-black text-2xl uppercase tracking-tight text-white flex items-center gap-2">
                ✦ 데뷔 콘셉트 빌더 <span className="px-1.5 py-0.5 bg-brand-lime/10 border border-brand-lime/20 text-brand-lime text-[9px] font-bold uppercase rounded-sm">GEMINI AI</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Core Layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Form: Parameter selections */}
          <div className="lg:col-span-5 bg-[#151513]/60 p-6 sm:p-8 border border-white/5 rounded-2xl text-left flex flex-col gap-6">
            <div>
              <span className="px-2.5 py-1 bg-brand-lime/15 text-brand-lime border border-brand-lime/20 rounded-sm font-mono text-[9px] font-bold uppercase tracking-widest">
                CORE SYSTEM
              </span>
              <h2 className="font-display font-black text-xl text-white uppercase mt-3 mb-2 tracking-tight">
                AI 프로듀싱 엔진 아키텍처
              </h2>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                JuneEnt의 AI 전속 총괄 프로듀서 솔루션입니다. 훈련생의 본명, 파트, 이미지, 그리고 추가적인 아티스트적 바램을 입력하면, Gemini가 기획사 고유의 아티스틱 가이드북 형태로 처방전을 실시간 발급합니다.
              </p>
            </div>

            <form onSubmit={generateIdolConcept} className="flex flex-col gap-5 font-mono text-xs">
              
              {/* Trainee Name */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-brand-lime tracking-widest uppercase font-black flex items-center gap-1">
                  <User className="w-3.5 h-3.5" /> Trainee Name (훈련생 실명)
                </label>
                <input 
                  type="text"
                  placeholder="예: 김민지 / JANE KIM"
                  value={genName}
                  onChange={(e) => setGenName(e.target.value)}
                  className="w-full px-4 py-3 bg-black border border-white/10 focus:border-brand-lime text-brand-bg rounded-lg outline-none font-sans text-xs transition-colors"
                  maxLength={12}
                />
              </div>

              {/* Target Position Selection */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-brand-lime tracking-widest uppercase font-black flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" /> Target Position (포지션 스페셜티)
                </label>
                <select 
                  value={genPosition}
                  onChange={(e) => setGenPosition(e.target.value)}
                  className="w-full px-4 py-3 bg-black border border-white/10 focus:border-brand-lime text-brand-bg rounded-lg outline-none font-sans text-xs transition-colors cursor-pointer"
                >
                  <option value="Main Vocalist">메인 보컬 (Main Vocalist)</option>
                  <option value="Main Dancer">메인 댄서 (Main Dancer)</option>
                  <option value="Leader / Rapper">리더 & 메인 래퍼 (Leader / Rapper)</option>
                  <option value="All-Rounder Centre">올라운더 센터 (All-Rounder Centre)</option>
                </select>
              </div>

              {/* Visual Concept Style */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-brand-lime tracking-widest uppercase font-black flex items-center gap-1">
                  <Brush className="w-3.5 h-3.5" /> Visual Concept Style (비주얼 아이코닉 룩)
                </label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {[
                    { id: "cyberpunk", label: "네온 사이버펑크" },
                    { id: "y2k", label: "Y2K 뉴에라 레트로" },
                    { id: "ethereal", label: "요정형 몽환 판타지" },
                    { id: "techwear", label: "다크 테크웨어 카리스마" },
                    { id: "hyperpop", label: "하이퍼 글리치 하이퍼팝" }
                  ].map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setGenStyle(style.id)}
                      className={`px-3 py-2.5 text-left text-[11px] font-sans tracking-tight border transition-all rounded-lg cursor-pointer ${
                        genStyle === style.id 
                          ? "bg-brand-lime text-brand-dark border-brand-lime font-black"
                          : "bg-black/40 text-white/70 border-white/10 hover:border-white/30"
                      }`}
                    >
                      {genStyle === style.id ? "✦ " : ""} {style.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inspirations & Thoughts */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-brand-lime tracking-widest uppercase font-black flex items-center gap-1">
                  <Feather className="w-3.5 h-3.5" /> Inspirations (추가 연출 아이디어)
                </label>
                <textarea 
                  placeholder="예: 국악 비트와 디스토피아 분위기의 묵직한 군무, 청아한 고음 가창력이 매칭되는 요정형 컨셉"
                  value={genDescription}
                  onChange={(e) => setGenDescription(e.target.value)}
                  className="w-full px-4 py-3 bg-black border border-white/10 focus:border-brand-lime text-brand-bg rounded-lg outline-none font-sans text-xs h-24 resize-none transition-colors"
                  maxLength={100}
                />
              </div>

              {/* Error messages */}
              {errorMsg && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-xs font-sans font-bold flex items-center gap-2">
                  <span>⚠️</span> {errorMsg}
                </div>
              )}

              {/* Generate Button */}
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full py-4 bg-brand-lime text-brand-dark hover:bg-white hover:text-brand-dark font-display font-black text-xs uppercase tracking-wider transition-all rounded-lg cursor-pointer flex justify-center items-center gap-2 shadow-[0_4px_14px_rgba(180,255,0,0.3)] hover:shadow-none active:scale-95"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> AI 시스템 총괄 연산 프로듀싱 중...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> 데뷔 평가 콘셉트 처방서 발급
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Display column: Output card */}
          <div className="lg:col-span-7 flex items-center justify-center min-h-[500px]">
            <AnimatePresence mode="wait">
              
              {/* Waiting for generation state */}
              {!conceptResult && !isGenerating && (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center p-10 border-2 border-dashed border-white/10 rounded-2xl max-w-md bg-black/20 flex flex-col items-center gap-4"
                >
                  <Sparkle className="w-12 h-12 text-brand-lime mx-auto animate-pulse" />
                  <h4 className="font-display font-black text-lg text-white uppercase tracking-tight">
                    WAITING FOR INPUT
                  </h4>
                  <p className="text-xs text-white/50 leading-relaxed font-sans">
                    왼쪽 패널에 훈련생 정보와 이미지를 입력해 데뷔 카드를 생성하세요. Gemini AI가 해당 성향을 분석해 즉시 완성형 아이돌 아티스트 제안서를 발간해 드릴 것입니다.
                  </p>
                </motion.div>
              )}

              {/* Loading State */}
              {isGenerating && (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center flex flex-col items-center gap-4 p-8"
                >
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 border-4 border-brand-lime/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-brand-lime border-t-transparent rounded-full animate-spin"></div>
                    <div className="absolute inset-4 bg-brand-dark rounded-full flex items-center justify-center text-brand-lime font-mono text-[9px] font-bold">
                      AI_LNK
                    </div>
                  </div>
                  <h4 className="font-mono text-sm text-brand-lime animate-pulse uppercase tracking-widest font-bold">
                    [PRODUCING DEBUT ARCHITECTURE]
                  </h4>
                  <p className="text-xs text-white/40 max-w-xs font-sans leading-relaxed">
                    실시간 지망분야 스펙트럼 매핑, 코레오 트레이닝 난이도 최적화 루틴을 수립 중입니다.
                  </p>
                </motion.div>
              )}

              {/* Result State */}
              {conceptResult && !isGenerating && (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-xl border-2 border-brand-lime bg-[#151513] text-brand-bg p-6 md:p-8 relative shadow-[0_0_30px_rgba(180,255,0,0.15)] rounded-2xl overflow-hidden text-left"
                >
                  {/* Decorative neon backdrop */}
                  <div className="absolute top-0 right-0 w-36 h-36 bg-brand-lime/10 rounded-full filter blur-2xl pointer-events-none"></div>

                  {/* Pass Header */}
                  <div className="flex justify-between items-start border-b border-brand-lime/30 pb-4 mb-6">
                    <div>
                      <span className="px-2 py-0.5 bg-brand-lime text-brand-dark font-mono text-[9px] font-black uppercase rounded-sm tracking-wider">
                        JuneEnt TRAINEE PASS
                      </span>
                      <h4 className="font-display font-black text-2xl mt-2 tracking-tight text-brand-lime">
                        {conceptResult.groupName}
                      </h4>
                    </div>
                    <div className="text-right font-mono text-xs">
                      <p className="text-brand-lime font-bold">STATUS: PASSED</p>
                      <p className="text-white/40 text-[9px] mt-0.5">ID_JE_2026_90X</p>
                    </div>
                  </div>

                  {/* Concept details */}
                  <div className="flex flex-col gap-5 font-sans">
                    
                    {/* Basic Meta Row */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-black/40 p-4 border border-white/5 rounded-lg text-xs">
                      <div>
                        <span className="text-[10px] text-white/40 block font-mono">TRAINEE NAME</span>
                        <span className="text-white font-bold">{genName}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-white/40 block font-mono">POSITION Specialty</span>
                        <span className="text-brand-lime font-bold">{genPosition}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-[10px] text-white/40 block font-mono">VISUAL CONCEPT</span>
                        <span className="text-brand-pink font-bold uppercase">{genStyle}</span>
                      </div>
                    </div>

                    {/* Fandom Name and Title Song */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
                        <span className="text-[9px] text-white/40 font-mono uppercase block mb-1">DEBUT TARGET TRACK</span>
                        <p className="font-display font-black text-sm text-brand-lime uppercase">🎤 {conceptResult.debutSongTitle}</p>
                      </div>
                      <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
                        <span className="text-[9px] text-white/40 font-mono uppercase block mb-1">FANDOM BRAND NAME</span>
                        <p className="font-display font-black text-sm text-brand-pink uppercase">💖 {conceptResult.fandomName}</p>
                      </div>
                    </div>

                    {/* Core AI Producing Review */}
                    <div className="p-4 bg-brand-pink/5 border border-brand-pink/20 rounded-lg flex flex-col gap-2 relative">
                      <div className="flex items-center gap-1.5 text-brand-pink font-mono text-[10px] font-bold">
                        <Sparkles className="w-4 h-4 animate-pulse" /> JuneEnt AI EXECUTIVE DIRECTING
                      </div>
                      <p className="text-xs text-white/95 leading-relaxed">
                        {conceptResult.conceptDescription}
                      </p>
                    </div>

                    {/* 3-Day Custom Curriculum */}
                    <div className="flex flex-col gap-3">
                      <span className="font-mono text-[10px] font-bold text-brand-lime uppercase tracking-widest flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> 3-DAY CUSTOM TRAINING CURRICULUM
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {conceptResult.curriculum && conceptResult.curriculum.map((dayText, i) => {
                          const [title, desc] = dayText.split(":");
                          return (
                            <div key={i} className="p-3 bg-black/40 border border-white/5 rounded-lg flex flex-col justify-between">
                              <div>
                                <span className="font-mono text-[9px] font-black text-brand-lime block mb-0.5">DAY 0{i + 1}</span>
                                <p className="font-sans font-bold text-xs text-white leading-tight mb-1">{title}</p>
                              </div>
                              <p className="text-[10px] text-white/50 leading-normal font-sans mt-1">{desc}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>

                  {/* Card bottom footer */}
                  <div className="mt-8 border-t border-white/10 pt-4 flex flex-col md:flex-row items-center justify-between gap-3 text-[9px] font-mono text-white/40">
                    <div className="flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-brand-lime" />
                      <span>Certified by JuneEnt Virtual AI Casting Team</span>
                    </div>
                    <span>ISSUED DATE: {new Date().toLocaleDateString()}</span>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}
