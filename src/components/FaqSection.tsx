import React, { useState } from "react";
import { FAQS } from "../data/programData";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section 
      id="faq-section" 
      className="py-24 px-4 md:px-12 bg-brand-dark text-brand-bg glow-grid border-b-4 border-brand-dark relative"
    >
      <div className="max-w-4xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center mb-16">
          <span className="px-2.5 py-1 bg-brand-pink text-white font-mono text-xs font-bold tracking-widest uppercase">
            ANY QUESTIONS?
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight uppercase mt-4 mb-4">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-xs md:text-sm text-brand-bg/60">
            체험 프로그램 신청 전 가장 많이 여쭤보시는 질문들을 투명하게 공개합니다. 기타 특수 요청 사항은 우측 상담 채널로 연락 부탁드립니다.
          </p>
        </div>

        {/* Accordion list */}
        <div className="flex flex-col gap-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                className="border-2 border-brand-bg/20 bg-brand-dark/60 transition-all duration-300"
              >
                {/* Header Toggle */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-brand-bg/5 transition-all cursor-pointer font-sans"
                >
                  <div className="flex items-start gap-3.5 pr-4">
                    <span className="text-brand-lime font-display font-bold text-lg">Q.</span>
                    <h3 className="font-bold text-sm md:text-base text-brand-bg/95 leading-relaxed">
                      {faq.question}
                    </h3>
                  </div>
                  <div className="shrink-0 text-brand-lime">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {/* Animated Dropdown Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-brand-bg/10 font-sans text-xs md:text-sm text-brand-bg/75 leading-relaxed bg-[#141413]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
