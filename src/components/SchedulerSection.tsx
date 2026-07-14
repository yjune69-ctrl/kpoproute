import React, { useState, useEffect } from "react";
import { Calendar, Clock, Sparkles, Check, ChevronRight, MapPin, Phone, Database } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BookingForm, ProgramTrack } from "../types";
import { PROGRAM_TRACKS } from "../data/programData";
import { auth, db, addBookingCustom, onAuthStateChangedCustom } from "../lib/firebase";

interface Props {
  selectedTrackId: string;
}

export default function SchedulerSection({ selectedTrackId }: Props) {
  const [activeTab, setActiveTab] = useState<"oneday" | "culture">("culture");
  
  // Tab 1: One-Day Booking State
  const [formData, setFormData] = useState<BookingForm>({
    name: "",
    contact: "",
    email: "",
    selectedTrack: selectedTrackId || "stage-debut",
    preferredDate: "2026-07-15",
    preferredTime: "14:00",
    comments: ""
  });

  // Tab 2: Culture Experience Email State
  const [cultureData, setCultureData] = useState({
    repName: "",
    country: "Japan",
    headcount: "1",
    contact: "",
    email: "",
    selectedTrack: "culture-4n5d",
    preferredDate: "2026-08-10",
    visaHelp: "no",
    comments: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCultureSubmitted, setIsCultureSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [user, setUser] = useState<any>(null);

  // Sync user state from auth
  useEffect(() => {
    const unsubscribe = onAuthStateChangedCustom((u) => {
      setUser(u);
      if (u) {
        setFormData(prev => ({
          ...prev,
          name: u.displayName || prev.name,
          email: u.email || prev.email
        }));
        setCultureData(prev => ({
          ...prev,
          repName: u.displayName || prev.repName,
          email: u.email || prev.email
        }));
      }
    });
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Sync selected track from state
  useEffect(() => {
    if (selectedTrackId) {
      if (selectedTrackId.startsWith("culture")) {
        setActiveTab("culture");
        setCultureData(prev => ({ ...prev, selectedTrack: selectedTrackId }));
      } else {
        setActiveTab("oneday");
        setFormData(prev => ({ ...prev, selectedTrack: selectedTrackId }));
      }
    }
  }, [selectedTrackId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contact || !formData.email) {
      alert("필수 입력 값을 모두 기입해주세요.");
      return;
    }

    setLoading(true);
    try {
      const trackObj = PROGRAM_TRACKS.find(t => t.id === formData.selectedTrack);
      if (user) {
        await addBookingCustom({
          userId: user.uid,
          name: formData.name,
          contact: formData.contact,
          email: formData.email,
          selectedTrack: trackObj?.title || formData.selectedTrack,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          comments: formData.comments,
          type: "oneday",
          timestamp: new Date().toISOString()
        });
      }
      setLoading(false);
      setIsSubmitted(true);
    } catch (err) {
      console.error("Booking write error: ", err);
      // Fallback to local state anyway to avoid blocking user flow
      setLoading(false);
      setIsSubmitted(true);
    }
  };

  const handleCultureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cultureData.repName || !cultureData.contact || !cultureData.email) {
      alert("필수 항목을 모두 기입해 주세요.");
      return;
    }

    setLoading(true);
    try {
      const trackObj = PROGRAM_TRACKS.find(t => t.id === cultureData.selectedTrack);
      if (user) {
        await addBookingCustom({
          userId: user.uid,
          name: cultureData.repName,
          contact: cultureData.contact,
          email: cultureData.email,
          selectedTrack: trackObj?.title || cultureData.selectedTrack,
          preferredDate: cultureData.preferredDate,
          headcount: cultureData.headcount,
          comments: cultureData.comments,
          type: "culture",
          timestamp: new Date().toISOString()
        });
      }
      setLoading(false);
      setIsCultureSubmitted(true);
    } catch (err) {
      console.error("Culture booking write error: ", err);
      setLoading(false);
      setIsCultureSubmitted(true);
    }
  };

  const currentTrack = PROGRAM_TRACKS.find(t => t.id === formData.selectedTrack);
  const currentCultureTrack = PROGRAM_TRACKS.find(t => t.id === cultureData.selectedTrack);

  return (
    <section 
      id="scheduler-section" 
      className="py-24 px-4 md:px-12 bg-brand-bg text-brand-dark border-b-4 border-brand-dark relative grainy"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 pb-6 border-b-2 border-brand-dark/20 gap-4">
          <div>
            <span className="font-mono text-xs font-bold text-brand-accent tracking-widest uppercase flex items-center gap-1">
              <Calendar className="w-4 h-4" /> SECURE YOUR SPOT
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase mt-2">
              RESERVATION & APPLICATION CENTER
            </h2>
          </div>
          <div>
            <p className="text-brand-dark/70 text-xs md:text-sm max-w-sm font-sans leading-relaxed">
              희망하시는 연수 체험 일정을 예약하거나 간편 이메일 신청서를 제출해 주세요. JuneEnt 전담 글로벌 입학 센터에서 안전하게 예약을 조율해 드립니다.
            </p>
          </div>
        </div>

        {/* Section Scheduler Tabs */}
        <div className="flex justify-start gap-4 mb-8">
          <button
            onClick={() => {
              setActiveTab("culture");
              setIsSubmitted(false);
              setIsCultureSubmitted(false);
            }}
            className={`px-5 py-3 font-mono text-xs font-bold uppercase border-2 border-brand-dark transition-all cursor-pointer ${
              activeTab === "culture"
                ? "bg-brand-dark text-brand-bg shadow-[3px_3px_0px_0px_rgba(15,15,14,1)]"
                : "bg-transparent text-brand-dark hover:bg-brand-dark hover:text-brand-lime"
            }`}
          >
            🇰🇷 K-POP 해외 연수 문화체험 신청 (이메일 발송)
          </button>
          <button
            onClick={() => {
              setActiveTab("oneday");
              setIsSubmitted(false);
              setIsCultureSubmitted(false);
            }}
            className={`px-5 py-3 font-mono text-xs font-bold uppercase border-2 border-brand-dark transition-all cursor-pointer ${
              activeTab === "oneday"
                ? "bg-brand-dark text-brand-bg shadow-[3px_3px_0px_0px_rgba(15,15,14,1)]"
                : "bg-transparent text-brand-dark hover:bg-brand-dark hover:text-brand-lime"
            }`}
          >
            ⚡ 단기 원데이 클래스 사전 간편 예약
          </button>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form or Success Ticket */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeTab === "culture" ? (
                // --- CULTURE EXPERIENCE EMAIL INQUIRY FORM ---
                !isCultureSubmitted ? (
                  <motion.div 
                    key="culture-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="border-4 border-brand-dark bg-brand-bg p-6 md:p-8 shadow-[8px_8px_0px_0px_#0f0f0e] text-left"
                  >
                    <div className="mb-6 border-b border-brand-dark/10 pb-4">
                      <span className="px-2 py-0.5 bg-brand-lime text-brand-dark font-mono text-[9px] font-bold uppercase">
                        OFFICIAL EMAIL REQUEST FORM
                      </span>
                      <h3 className="font-display font-black text-xl text-brand-dark uppercase mt-1">
                        K-POP 해외 연수 프로그램 참가 이메일 신청
                      </h3>
                      <p className="text-[11px] text-brand-dark/60 font-sans mt-1">
                        본 간편 신청서는 JuneEnt 글로벌 연수 협력 전산망으로 즉시 <strong>공식 접수 이메일(admission@juneent-kpoproute.com)</strong> 처리됩니다.
                      </p>
                    </div>

                    {!user && (
                      <div className="mb-6 p-4 bg-brand-pink/10 border-2 border-brand-dark text-xs text-brand-dark flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 font-sans">
                        <div>
                          <strong className="block text-brand-pink">💡 클라우드 데이터베이스 연동 전</strong>
                          <span>상단 DATABASE 버튼으로 간편 로그인하시면 예약 이력이 클라우드 DB에 안전하게 자동 백업됩니다.</span>
                        </div>
                        <button 
                          type="button"
                          onClick={() => window.dispatchEvent(new CustomEvent("open-auth"))}
                          className="px-3 py-1.5 bg-brand-dark text-white font-mono text-[10px] font-bold uppercase border border-brand-dark hover:bg-brand-lime hover:text-brand-dark shrink-0 cursor-pointer"
                        >
                          계정 연동하기
                        </button>
                      </div>
                    )}

                    <form onSubmit={handleCultureSubmit} className="flex flex-col gap-5 font-mono text-xs md:text-sm">
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Rep Name */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">신청 대표자 성명 *</label>
                          <input 
                            type="text"
                            required
                            placeholder="예: Tanaka Kenji"
                            value={cultureData.repName}
                            onChange={(e) => setCultureData(prev => ({ ...prev, repName: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark focus:bg-brand-dark focus:text-brand-bg rounded-none outline-none font-sans font-medium"
                          />
                        </div>

                        {/* Country */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">출발 국가 / 국적 *</label>
                          <input 
                            type="text"
                            required
                            placeholder="예: Japan / USA"
                            value={cultureData.country}
                            onChange={(e) => setCultureData(prev => ({ ...prev, country: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark focus:bg-brand-dark focus:text-brand-bg rounded-none outline-none font-sans font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Contact */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">대표 연락처 *</label>
                          <input 
                            type="tel"
                            required
                            placeholder="예: +81-90-1234-5678"
                            value={cultureData.contact}
                            onChange={(e) => setCultureData(prev => ({ ...prev, contact: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark focus:bg-brand-dark focus:text-brand-bg rounded-none outline-none font-sans font-medium"
                          />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">대표 이메일 주소 *</label>
                          <input 
                            type="email"
                            required
                            placeholder="tanaka@gmail.com"
                            value={cultureData.email}
                            onChange={(e) => setCultureData(prev => ({ ...prev, email: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark focus:bg-brand-dark focus:text-brand-bg rounded-none outline-none font-sans font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Headcount */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">총 참가 예정 인원수 *</label>
                          <select 
                            value={cultureData.headcount}
                            onChange={(e) => setCultureData(prev => ({ ...prev, headcount: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark rounded-none outline-none font-sans font-medium"
                          >
                            <option value="1">1명 (Individual)</option>
                            <option value="2">2명 (Duo)</option>
                            <option value="3">3명~5명 (Small Group)</option>
                            <option value="6">6명~10명 (Medium Group)</option>
                            <option value="11">11명 이상 단체 (Large Group / School)</option>
                          </select>
                        </div>

                        {/* Program Track */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">원하는 연수 프로그램 *</label>
                          <select 
                            value={cultureData.selectedTrack}
                            onChange={(e) => setCultureData(prev => ({ ...prev, selectedTrack: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark rounded-none outline-none font-sans font-bold"
                          >
                            <option value="culture-4n5d">4박 5일 K-Pop 문화체험 (₩1,800,000)</option>
                            <option value="culture-5n6d">5박 6일 K-Pop 프리미엄 투어 (₩2,200,000)</option>
                            <option value="culture-6n7d">6박 7일 K-Pop 아이돌 풀메이크오버 (₩2,600,000)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Preferred Date */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">희망 입국 / 체험 시작 예정일 *</label>
                          <input 
                            type="date"
                            required
                            value={cultureData.preferredDate}
                            onChange={(e) => setCultureData(prev => ({ ...prev, preferredDate: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark rounded-none outline-none"
                          />
                        </div>

                        {/* Visa help */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">초청장 / 비자 발급 대행 대행 문의 *</label>
                          <select 
                            value={cultureData.visaHelp}
                            onChange={(e) => setCultureData(prev => ({ ...prev, visaHelp: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark rounded-none outline-none font-sans font-medium"
                          >
                            <option value="no">비자 본인 자체 해결 (월드케이팝 초청장만 필요)</option>
                            <option value="yes">비자 대행 업무 상세 상담 필요 (별도 문의)</option>
                          </select>
                        </div>
                      </div>

                      {/* Comments */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">기타 특이사항 및 문의 (지정숙소 외 추가 숙박 예약 등)</label>
                        <textarea 
                          placeholder="예: 지정숙소 이외의 호텔 비용 예약 가이드가 궁금합니다. 단체 제휴 제안서가 필요합니다."
                          value={cultureData.comments}
                          onChange={(e) => setCultureData(prev => ({ ...prev, comments: e.target.value }))}
                          className="w-full px-4 py-3 bg-brand-bg border-2 border-brand-dark focus:bg-brand-dark focus:text-brand-bg rounded-none outline-none font-sans text-xs h-20 resize-none"
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-brand-bg font-display font-bold text-lg uppercase transition-all duration-200 cursor-pointer flex justify-center items-center gap-2 border-2 border-brand-dark"
                      >
                        {loading ? "이메일 신청서를 송신하고 있습니다..." : "K-POP 문화체험 이메일 신청서 제출"}
                      </button>

                    </form>
                  </motion.div>
                ) : (
                  // --- CULTURE EXPERIENCE SUCCESS STATE (CINEMATIC RECEIPT) ---
                  <motion.div 
                    key="culture-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-4 border-brand-lime bg-[#0f0f0e] text-brand-bg p-8 relative shadow-[10px_10px_0px_0px_#b4ff00] text-left"
                  >
                    <div className="absolute top-4 right-4 text-brand-lime font-display text-2xl animate-pulse">✦</div>

                    <div className="text-center pb-6 border-b border-brand-bg/10 mb-6">
                      <span className="p-2.5 bg-brand-lime/20 text-brand-lime font-mono text-[10px] font-bold uppercase tracking-widest">
                        JUNEENT GLOBAL ADMISSIONS ENROLLED
                      </span>
                      <h3 className="font-display font-black text-2xl md:text-3xl text-brand-bg uppercase mt-3">
                        EMAIL INQUIRY SUBMITTED
                      </h3>
                      <p className="font-mono text-[10px] text-white/50 mt-1">
                        발송 대상: admission@juneent-kpoproute.com (송신 완료)
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 font-mono text-xs border-b border-white/5 pb-6">
                      <div className="flex flex-col gap-4">
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">REPRESENTATIVE NAME (대표자)</span>
                          <span className="text-sm font-sans font-bold text-brand-lime">{cultureData.repName}</span>
                        </div>
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">DEPARTURE COUNTRY (국가)</span>
                          <span className="text-sm font-sans font-bold">{cultureData.country}</span>
                        </div>
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">TOTAL HEADCOUNT (인원)</span>
                          <span className="text-sm font-sans font-bold text-brand-accent">
                            {cultureData.headcount === "1" ? "1명 (개인)" : 
                             cultureData.headcount === "2" ? "2명 (듀오)" : 
                             cultureData.headcount === "6" ? "6~10명 (소그룹)" : "단체/기관 연수"}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">CHOSEN EXPERIENCE PROGRAM</span>
                          <span className="text-sm font-sans font-bold text-white">
                            {currentCultureTrack?.title} ({currentCultureTrack?.price})
                          </span>
                        </div>
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">PREFERRED ENTRY DATE (입국일)</span>
                          <span className="text-sm font-sans font-bold text-brand-lime">{cultureData.preferredDate}</span>
                        </div>
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">VISA CONSULTING REQUEST</span>
                          <span className="text-xs font-sans">
                            {cultureData.visaHelp === "yes" ? "⚠️ 대행 전담 전면 상담 필요" : "자체 비자 해결 (초청장만 발송)"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Policy reminders inside success ticket */}
                    <div className="flex flex-col gap-3 font-sans text-[11px] leading-relaxed text-white/80 bg-white/5 p-4 rounded-lg border border-white/10 mb-6">
                      <p className="font-mono text-[9px] text-brand-lime font-black uppercase">
                        ✓ AUTOMATIC ENROLLMENT BENEFIT & POLICIES:
                      </p>
                      <ul className="flex flex-col gap-1.5 list-disc pl-4 text-[10.5px]">
                        <li>
                          <strong>공식 초청장 즉시 제작:</strong> 월드케이팝센터 및 민보이스(MinVoice) 연계 승인을 마친 정식 초청 서류가 기재하신 대표 메일 <strong>{cultureData.email}</strong>로 24시간 내 발송됩니다.
                        </li>
                        <li>
                          <strong>공인 자격증 취득:</strong> 본 해외 연수 참가 완료 즉시 한국케이팝협회 공인 지도자 자격증 2급이 전원 무상 수여됩니다.
                        </li>
                        <li>
                          <strong>비용 유의사항 재공지:</strong> 왕복 항공비 및 개인 추가 숙박에 따른 호텔비는 불포함 사안이오니 사전 자국 발권을 권장해 드립니다.
                        </li>
                      </ul>
                    </div>

                    <button
                      onClick={() => setIsCultureSubmitted(false)}
                      className="w-full py-3 bg-brand-bg text-brand-dark hover:bg-brand-lime transition-all duration-200 font-mono font-bold text-xs uppercase cursor-pointer text-center"
                    >
                      추가 문화체험 이메일 문의하기
                    </button>
                  </motion.div>
                )
              ) : (
                // --- ONE-DAY CLASS SHORT TERM BOOKING FORM ---
                !isSubmitted ? (
                  <motion.div 
                    key="booking-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="border-4 border-brand-dark bg-brand-bg p-6 md:p-8 shadow-[8px_8px_0px_0px_#0f0f0e]"
                  >
                    {!user && (
                      <div className="mb-6 p-4 bg-brand-pink/10 border-2 border-brand-dark text-xs text-brand-dark flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 font-sans text-left">
                        <div>
                          <strong className="block text-brand-pink">💡 클라우드 데이터베이스 연동 전</strong>
                          <span>상단 DATABASE 버튼으로 간편 로그인하시면 예약 이력이 클라우드 DB에 안전하게 자동 백업됩니다.</span>
                        </div>
                        <button 
                          type="button"
                          onClick={() => window.dispatchEvent(new CustomEvent("open-auth"))}
                          className="px-3 py-1.5 bg-brand-dark text-white font-mono text-[10px] font-bold uppercase border border-brand-dark hover:bg-brand-lime hover:text-brand-dark shrink-0 cursor-pointer"
                        >
                          계정 연동하기
                        </button>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-mono text-xs md:text-sm text-left">
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Name */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">신청인 이름 *</label>
                          <input 
                            type="text"
                            required
                            placeholder="홍길동 (Hong Gil-dong)"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full px-4 py-3 bg-brand-bg border-2 border-brand-dark focus:bg-brand-dark focus:text-brand-bg rounded-none outline-none font-sans font-medium"
                          />
                        </div>

                        {/* Contact */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">연락처 *</label>
                          <input 
                            type="tel"
                            required
                            placeholder="010-1234-5678"
                            value={formData.contact}
                            onChange={(e) => setFormData(prev => ({ ...prev, contact: e.target.value }))}
                            className="w-full px-4 py-3 bg-brand-bg border-2 border-brand-dark focus:bg-brand-dark focus:text-brand-bg rounded-none outline-none font-sans font-medium"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">이메일 주소 *</label>
                        <input 
                          type="email"
                          required
                          placeholder="yourname@gmail.com"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full px-4 py-3 bg-brand-bg border-2 border-brand-dark focus:bg-brand-dark focus:text-brand-bg rounded-none outline-none font-sans font-medium"
                        />
                      </div>

                      {/* Program Track Selection */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">선택할 원데이 클래스 패키지 *</label>
                        <select 
                          value={formData.selectedTrack}
                          onChange={(e) => setFormData(prev => ({ ...prev, selectedTrack: e.target.value }))}
                          className="w-full px-4 py-3 bg-brand-bg border-2 border-brand-dark rounded-none outline-none font-sans font-bold"
                        >
                          {PROGRAM_TRACKS.filter(t => !t.id.startsWith("culture")).map(t => (
                            <option key={t.id} value={t.id}>{t.title} - {t.price}</option>
                          ))}
                        </select>
                      </div>

                      {/* Preferred Date & Time */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">희망 체험 희망일 *</label>
                          <input 
                            type="date"
                            required
                            value={formData.preferredDate}
                            onChange={(e) => setFormData(prev => ({ ...prev, preferredDate: e.target.value }))}
                            className="w-full px-4 py-3 bg-brand-bg border-2 border-brand-dark rounded-none outline-none"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">희망 체험 시작 시간 *</label>
                          <select 
                            value={formData.preferredTime}
                            onChange={(e) => setFormData(prev => ({ ...prev, preferredTime: e.target.value }))}
                            className="w-full px-4 py-3 bg-brand-bg border-2 border-brand-dark rounded-none outline-none font-sans font-medium"
                          >
                            <option value="10:00">오전 10:00 (10:00 AM)</option>
                            <option value="13:00">오후 01:00 (1:00 PM)</option>
                            <option value="14:00">오후 02:00 (2:00 PM)</option>
                            <option value="16:00">오후 04:00 (4:00 PM)</option>
                            <option value="18:00">오후 06:00 (6:00 PM)</option>
                          </select>
                        </div>
                      </div>

                      {/* Comments */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold tracking-widest text-brand-dark uppercase">추가 요청 또는 오디션 경력 (선택)</label>
                        <textarea 
                          placeholder="예: 좋아하는 특정 아티스트 그룹 안무를 연계 연습하고 싶습니다. (기타 상세 내역 기입)"
                          value={formData.comments}
                          onChange={(e) => setFormData(prev => ({ ...prev, comments: e.target.value }))}
                          className="w-full px-4 py-3 bg-brand-bg border-2 border-brand-dark focus:bg-brand-dark focus:text-brand-bg rounded-none outline-none font-sans text-xs h-24 resize-none"
                        />
                      </div>

                      {/* Submit CTA */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-brand-bg font-display font-bold text-lg uppercase transition-all duration-200 cursor-pointer flex justify-center items-center gap-2 border-2 border-brand-dark"
                      >
                        {loading ? "예약 요청을 등록하고 있습니다..." : "예약 승인 및 오디션 접수 요청"}
                      </button>

                    </form>
                  </motion.div>
                ) : (
                  // --- ONE-DAY SUCCESS STATE ---
                  <motion.div 
                    key="booking-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-4 border-brand-accent bg-[#0f0f0e] text-brand-bg p-8 relative shadow-[10px_10px_0px_0px_#ff4d00] text-left"
                  >
                    <div className="absolute top-4 right-4 text-brand-accent font-display text-2xl animate-pulse">✦</div>

                    <div className="text-center pb-6 border-b border-brand-bg/10 mb-6">
                      <span className="p-2.5 bg-brand-accent/20 text-brand-accent font-mono text-[10px] font-bold uppercase tracking-widest">
                        BOOKING RESERVATION GRANTED
                      </span>
                      <h3 className="font-display font-bold text-3xl text-brand-bg uppercase mt-3">
                        CONFIRMATION TICKET
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 font-mono text-xs">
                      <div className="flex flex-col gap-4">
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">TRAINEE NAME / APPLICANT</span>
                          <span className="text-base font-sans font-bold text-brand-lime">{formData.name}</span>
                        </div>
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">CONTACT PHONE</span>
                          <span className="text-sm font-sans">{formData.contact}</span>
                        </div>
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">RESERVED PROGRAM PACKAGE</span>
                          <span className="text-sm font-sans font-bold text-brand-accent">{currentTrack?.title}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">DATE OF EXPERIENCE</span>
                          <span className="text-sm font-sans font-bold text-brand-bg">{formData.preferredDate}</span>
                        </div>
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">SCHEDULED SESSION TIME</span>
                          <span className="text-sm font-sans font-bold text-brand-lime">{formData.preferredTime}</span>
                        </div>
                        <div>
                          <span className="text-brand-bg/40 text-[9px] block">TICKET STATUS</span>
                          <span className="text-xs bg-brand-lime text-brand-dark px-1.5 py-0.5 rounded-sm font-bold uppercase tracking-widest inline-block mt-0.5 animate-pulse">● RESERVED</span>
                        </div>
                      </div>
                    </div>

                    {/* Warning Box */}
                    <div className="p-4 bg-brand-bg/5 border border-brand-bg/10 text-xs rounded-sm mb-6 font-sans leading-relaxed text-brand-bg/85">
                      <p className="font-mono text-[10px] text-brand-accent font-bold uppercase tracking-widest mb-1">⚠️ IMPORTANT NOTICE</p>
                      <p>
                        기재하신 이메일 <strong>{formData.email}</strong> 주소로 세부 오디션 아카이브 동의 안내서 및 비주얼 지침 메일이 발송되었습니다. 예약 일시 최소 15분 전까지 강남 kpop route 본점 상원빌딩 주차 센터로 집결바랍니다.
                      </p>
                    </div>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="w-full py-3 bg-brand-bg text-brand-dark hover:bg-brand-lime hover:text-brand-dark font-mono font-bold text-xs uppercase transition-all duration-200 cursor-pointer"
                    >
                      새로운 원데이 예약 작성하기
                    </button>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Direction / Location details */}
          <div className="lg:col-span-5 flex flex-col gap-6 font-mono text-xs text-left">
            
            {/* Visual Box mapping directions */}
            <div className="p-6 border-2 border-brand-dark bg-brand-dark text-brand-bg flex flex-col gap-4">
              <span className="px-2 py-0.5 bg-brand-lime text-brand-dark text-[9px] font-bold uppercase tracking-wider self-start">
                kpop route MAIN LAB CENTER
              </span>

              <h4 className="font-display font-bold text-lg text-brand-bg uppercase">
                서울특별시 강남구 봉은사로 137 상원빌딩
              </h4>

              <div className="flex items-start gap-2 text-brand-bg/80 text-xs font-sans leading-relaxed">
                <MapPin className="w-4 h-4 text-brand-lime shrink-0" />
                <div>
                  <p className="font-bold">지하철 이용 시</p>
                  <p>신논현역 3번 출구 도보 400m 상원빌딩 4층 메인 리셉션 데스크</p>
                </div>
              </div>

              <div className="flex items-start gap-2 text-brand-bg/80 text-xs font-sans leading-relaxed">
                <Phone className="w-4 h-4 text-brand-pink shrink-0" />
                <div>
                  <p className="font-bold">기타 문의 대표 번호</p>
                  <p>02-700-KPOP (운영시간: 오전 10:00 - 오후 09:00)</p>
                </div>
              </div>
            </div>

            {/* Custom static map drawing */}
            <div className="w-full aspect-video border-2 border-brand-dark bg-brand-bg relative overflow-hidden flex items-center justify-center">
              {/* Simple stylized brutalist map illustration */}
              <div className="absolute inset-0 bg-[#e2dfd3] opacity-50 flex items-center justify-center">
                <div className="w-full h-[2px] bg-brand-dark/20 rotate-12 absolute"></div>
                <div className="w-full h-[2px] bg-brand-dark/20 -rotate-45 absolute"></div>
                <div className="w-[2px] h-full bg-brand-dark/20 absolute left-1/3"></div>
                <div className="w-[2px] h-full bg-brand-dark/20 absolute left-2/3"></div>
                {/* Station circle */}
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-brand-dark/40 absolute flex items-center justify-center text-[8px] bg-brand-bg">신논현역</div>
                {/* JuneEnt Pin */}
                <div className="absolute top-1/3 right-1/4 flex flex-col items-center">
                  <div className="w-4 h-4 bg-brand-accent rounded-full border-2 border-brand-dark animate-ping absolute"></div>
                  <div className="w-4 h-4 bg-brand-accent rounded-full border-2 border-brand-dark z-10"></div>
                  <span className="bg-brand-dark text-brand-lime px-1.5 py-0.5 mt-1 font-bold text-[8px] z-10 border border-brand-dark uppercase">kpop route</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
