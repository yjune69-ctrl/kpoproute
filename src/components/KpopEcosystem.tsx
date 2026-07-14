import React, { useState, useEffect } from "react";
import { 
  Coins, Ticket, ShoppingBag, TrendingUp, Globe, Plus, MessageSquare, 
  Flame, Tv, ExternalLink, Lock, CheckCircle2, ThumbsUp, PlayCircle,
  Cpu, Award, Sparkles, Loader2, Heart, Search, Smartphone, UserCheck, Video
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types for Ecosystem
interface FanSubmission {
  id: string;
  name: string;
  country: string;
  songTitle: string;
  youtubeUrl: string;
  youtubeId: string;
  message: string;
  likes: number;
  accuracy: number;
  beltColor: string;
  hasLiked?: boolean;
}

interface ShopItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "education" | "goods" | "ticket";
  isLocked?: boolean;
  unlocked?: boolean;
  soldOut?: boolean;
  description: string;
}

export default function KpopEcosystem({ genName }: { genName?: string }) {
  // --- Balance & Transaction states ---
  const [balance, setBalance] = useState<number>(1250); // Initial mock KCC balance
  const [exchangeRate, setExchangeRate] = useState<number>(342.5); // 1 KCC = 342.5 KRW
  const [priceDirection, setPriceDirection] = useState<"up" | "down">("up");
  const [activeShopCategory, setActiveShopCategory] = useState<"all" | "education" | "goods" | "ticket">("all");
  const [purchasedItems, setPurchasedItems] = useState<string[]>([]);

  // --- Assessment state ---
  const [danceAssessmentState, setDanceAssessmentState] = useState<"idle" | "evaluating" | "rewarded">("idle");
  const [assessScore, setAssessScore] = useState<number>(0);
  const [earnedCoins, setEarnedCoins] = useState<number>(0);

  // --- Fan Upload Form state ---
  const [uploadName, setUploadName] = useState<string>(genName || "");
  const [uploadCountry, setUploadCountry] = useState<string>("South Korea");
  const [uploadSong, setUploadSong] = useState<string>("강남스타일 (Gangnam Style)");
  const [uploadUrl, setUploadUrl] = useState<string>("https://youtu.be/qdCf8lc-laM");
  const [uploadMessage, setUploadMessage] = useState<string>("어려운 싸이 안무 드디어 완벽하게 격파했습니다! 성취감 대박이네요 ㅠㅠ");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // --- Global Leaderboard (PSY's Gangnam Style Concert Audition Top 10) ---
  const [leaderboard, setLeaderboard] = useState<any[]>([
    { rank: 1, name: "Lucas Vance", country: "USA 🇺🇸", score: 98.8, belt: "Black Belt", coinsEarned: 5200, inviteStatus: "CONFIRMED" },
    { rank: 2, name: "Haruka Sato", country: "Japan 🇯🇵", score: 98.2, belt: "Black Belt", coinsEarned: 4800, inviteStatus: "CONFIRMED" },
    { rank: 3, name: "김태호 (Taeho)", country: "S.Korea 🇰🇷", score: 97.9, belt: "Black Belt", coinsEarned: 4500, inviteStatus: "CONFIRMED" },
    { rank: 4, name: "Sofia Silva", country: "Brazil 🇧🇷", score: 96.5, belt: "Red Belt", coinsEarned: 3800, inviteStatus: "CONFIRMED" },
    { rank: 5, name: "Chloe Dupont", country: "France 🇫🇷", score: 95.8, belt: "Red Belt", coinsEarned: 3500, inviteStatus: "CONFIRMED" },
    { rank: 6, name: "Amir Khan", country: "India 🇮🇳", score: 94.2, belt: "Red Belt", coinsEarned: 3100, inviteStatus: "CONFIRMED" },
    { rank: 7, name: "Chen Wei", country: "China 🇨🇳", score: 93.9, belt: "Blue Belt", coinsEarned: 2900, inviteStatus: "CONFIRMED" },
    { rank: 8, name: "Anna Petrov", country: "Russia 🇷🇺", score: 92.5, belt: "Blue Belt", coinsEarned: 2500, inviteStatus: "CONFIRMED" },
    { rank: 9, name: "Andres Gomez", country: "Spain 🇪🇸", score: 91.1, belt: "Yellow Belt", coinsEarned: 1800, inviteStatus: "CONFIRMED" },
    { rank: 10, name: "Liam O'Connor", country: "Ireland 🇮🇪", score: 90.4, belt: "Yellow Belt", coinsEarned: 1500, inviteStatus: "CONFIRMED" },
  ]);

  // --- Fan Submissions Feed ---
  const [fanFeed, setFanFeed] = useState<FanSubmission[]>([
    {
      id: "feed-1",
      name: "Marcus Green",
      country: "United Kingdom 🇬🇧",
      songTitle: "강남스타일 (Gangnam Style)",
      youtubeUrl: "https://youtu.be/qdCf8lc-laM",
      youtubeId: "qdCf8lc-laM",
      message: "PSY의 전설적인 안무가인 이주선 단장님의 마스터클래스 피드백 보고 연습하니 드디어 95% 넘겼습니다! 진짜 전세계 팬들과 성취감을 공유하는 이 가치에 감격스럽네요!!",
      likes: 342,
      accuracy: 96.2,
      beltColor: "검은띠"
    },
    {
      id: "feed-2",
      name: "박서연 (Seoyeon)",
      country: "South Korea 🇰🇷",
      songTitle: "Supernova",
      youtubeUrl: "https://youtu.be/qdCf8lc-laM",
      youtubeId: "qdCf8lc-laM",
      message: "에스파 슈노 미러모드로 오천번 연습하고 드디어 빨간띠 찍었습니다 ㅠㅠㅠ 올리신 공인 오라클 가이드 덕분에 춤 실력이 진짜 엄청나게 늘었어요. 대박!",
      likes: 218,
      accuracy: 89.5,
      beltColor: "빨간띠"
    },
    {
      id: "feed-3",
      name: "Elena Rostova",
      country: "Ukraine 🇺🇦",
      songTitle: "Magnetic",
      youtubeUrl: "https://youtu.be/qdCf8lc-laM",
      youtubeId: "qdCf8lc-laM",
      message: "My K-Choreo Coins accumulated through magnetic cover finally unlocked the masterclass class! Spending token here is so meaningful.",
      likes: 129,
      accuracy: 81.2,
      beltColor: "파란띠"
    }
  ]);

  // --- Shop Items Database ---
  const [shopItems, setShopItems] = useState<ShopItem[]>([
    {
      id: "edu-1",
      name: "[Exclusive] 이주선 안무가의 강남스타일 포인트 강습",
      price: 150,
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=400",
      category: "education",
      description: "PSY의 시그니처 마목댄스, 말춤의 정확한 골반 바운스와 손목 그립 바인딩 기법을 이주선 안무가가 직접 포인트 레슨합니다.",
      isLocked: true
    },
    {
      id: "edu-2",
      name: "[VIP] K-POP 퍼포먼스 카메라 시선 마스터리 클래스",
      price: 300,
      image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400",
      category: "education",
      description: "무대 압도감을 주는 시선 처리 기법과 AI 렌즈 분석을 우회해 감정 지수(Feeling)를 극대화하는 프로 아이돌의 비기 강습.",
      isLocked: true
    },
    {
      id: "goods-1",
      name: "한국케이팝협회 공식 오리지널 검은띠 후디 (Black Edition)",
      price: 500,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400",
      category: "goods",
      description: "국기원 검은띠 소유자 전용 프리미엄 메탈 오프 자수 패치 후디. 실물 연동 굿즈로 구매 시 NFC 칩이 내장되어 있습니다."
    },
    {
      id: "goods-2",
      name: "싸이(PSY) 월드투어 친필 사인 리미티드 텀블러",
      price: 250,
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400",
      category: "goods",
      description: "한정 수량 제작된 친필 프린팅 메탈 텀블러. 전액 KCC로만 구매 가능합니다."
    },
    {
      id: "ticket-1",
      name: "PSY 흠뻑쇼 (SUMMER SWAG 2026) 전용 스탠딩 VIP 티켓",
      price: 1200,
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=400",
      category: "ticket",
      description: "국기원 댄스 상위 랭커 한정 예매 특권. K-Choreo Coins 결제 시 20% 특별 우대 예약이 연동됩니다."
    },
    {
      id: "ticket-2",
      name: "K-POP 국기원 연례 글로벌 쇼케이스 입장권 (서울)",
      price: 800,
      image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=400",
      category: "ticket",
      description: "전세계 탑 크리에이터와 공인 지도자 마스터들이 모이는 국기원 빅 쇼케이스. VIP 전용 프런트 좌석 배정."
    }
  ]);

  // --- Inline Video Modal state ---
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  // Exchange rate simulator loop
  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.48) * 4; // slight upward drift
      setExchangeRate(prev => {
        const next = prev + change;
        setPriceDirection(change >= 0 ? "up" : "down");
        return parseFloat(next.toFixed(2));
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Run dynamic evaluation simulation for PSY Choreo
  const handleSimulateAssessment = () => {
    if (danceAssessmentState === "evaluating") return;
    
    setDanceAssessmentState("evaluating");
    
    setTimeout(() => {
      // Generate randomized but realistic high-tier result
      const score = Math.floor(Math.random() * 21) + 80; // 80 to 100
      const coins = Math.floor(score * 3.5); // score based coins
      
      setAssessScore(score);
      setEarnedCoins(coins);
      setBalance(prev => prev + coins);
      setDanceAssessmentState("rewarded");
    }, 3000);
  };

  // Purchase handler
  const handlePurchase = (item: ShopItem) => {
    if (balance < item.price) {
      alert(`보유 토큰이 부족합니다! 추가 댄스 트레이닝 오디션을 달성하여 KCC를 확보하세요.\n필요 토큰: ${item.price} KCC / 보유 토큰: ${balance} KCC`);
      return;
    }

    setBalance(prev => prev - item.price);
    setPurchasedItems(prev => [...prev, item.id]);
    
    if (item.category === "education") {
      setShopItems(prev => prev.map(s => s.id === item.id ? { ...s, isLocked: false, unlocked: true } : s));
      alert(`🎉 [학습 해금 완료] '${item.name}' 영상 강습이 성공적으로 영구 활성화되었습니다!`);
    } else {
      alert(`🎉 [구매 성공] '${item.name}' 교환 신청이 완료되었습니다.\n마이 오더 가이드 및 등록하신 지갑 주소로 배송 세부 가이드가 즉시 연동 전송됩니다!`);
    }
  };

  // Extract YouTube ID safely
  const extractYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : "qdCf8lc-laM";
  };

  // Submit Form Handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadName.trim()) {
      alert("훈련생 성명을 입력해주세요!");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const yid = extractYoutubeId(uploadUrl);
      const randomAcc = parseFloat((85 + Math.random() * 14).toFixed(1));
      let belt = "흰띠";
      if (randomAcc >= 95) belt = "검은띠";
      else if (randomAcc >= 88) belt = "빨간띠";
      else if (randomAcc >= 75) belt = "파란띠";
      else if (randomAcc >= 60) belt = "노란띠";

      const newSubmission: FanSubmission = {
        id: `feed-custom-${Date.now()}`,
        name: uploadName,
        country: uploadCountry,
        songTitle: uploadSong,
        youtubeUrl: uploadUrl,
        youtubeId: yid,
        message: uploadMessage,
        likes: 0,
        accuracy: randomAcc,
        beltColor: belt
      };

      setFanFeed(prev => [newSubmission, ...prev]);
      
      // If score is ultra high, also add to leaderboard demo
      if (randomAcc >= 90) {
        const newLeaderboard = [...leaderboard];
        newLeaderboard.push({
          rank: 11,
          name: uploadName,
          country: `${uploadCountry}`,
          score: randomAcc,
          belt: belt === "검은띠" ? "Black Belt" : belt === "빨간띠" ? "Red Belt" : "Blue Belt",
          coinsEarned: Math.floor(randomAcc * 40),
          inviteStatus: randomAcc >= 95 ? "CONFIRMED" : "PENDING"
        });
        // Sort
        newLeaderboard.sort((a, b) => b.score - a.score);
        // Re-rank
        const updatedLeaderboard = newLeaderboard.slice(0, 10).map((item, idx) => ({ ...item, rank: idx + 1 }));
        setLeaderboard(updatedLeaderboard);
      }

      setIsSubmitting(false);
      setUploadMessage("");
      alert("🎉 전세계 K-POP 팬 전용 미션 업로드가 정상적으로 블록체인 원장에 연동 기록되었습니다! 왼쪽 피드 및 순위표에서 즉시 확인해보세요.");
    }, 1500);
  };

  const handleLike = (id: string) => {
    setFanFeed(prev => prev.map(f => {
      if (f.id === id) {
        const isAlreadyLiked = f.hasLiked;
        return {
          ...f,
          likes: isAlreadyLiked ? f.likes - 1 : f.likes + 1,
          hasLiked: !isAlreadyLiked
        };
      }
      return f;
    }));
  };

  const filteredItems = activeShopCategory === "all" 
    ? shopItems 
    : shopItems.filter(item => item.category === activeShopCategory);

  return (
    <div className="flex flex-col gap-10">
      
      {/* 1. Header Hero - Creator & Ecosystem */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#151513]/60 p-6 md:p-8 border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-pink/5 rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-lime/5 rounded-full filter blur-3xl pointer-events-none"></div>

        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="p-1.5 bg-brand-pink/10 text-brand-pink font-mono text-[9px] font-black uppercase tracking-widest border border-brand-pink/30 rounded-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-brand-pink animate-pulse" /> CREATOR REWARD PROTOCOL
            </span>
            <span className="px-2 py-0.5 bg-brand-lime/20 text-brand-lime font-mono text-[9px] font-bold uppercase rounded-sm">
              PSY CHOREOGRAPHY DEBUT
            </span>
          </div>

          <h3 className="font-display font-black text-3xl md:text-5xl text-brand-bg uppercase tracking-tight leading-none">
            PSY 안무가 오리지널 클래스 & <span className="text-brand-pink underline decoration-wavy decoration-brand-lime">토큰 리워드 생태계</span>
          </h3>

          <p className="font-sans text-xs md:text-sm text-brand-bg/80 leading-relaxed max-w-3xl">
            전설적인 <strong>강남스타일(Gangnam Style)</strong> 안무의 창시자이자 싸이의 수많은 히트 퍼포먼스를 전담 디렉팅한 <strong className="text-amber-400">이주선 공식 안무가</strong>가 직접 검수하고 탑재한 고난도 댄스 오디션 트랙입니다.
          </p>

          <p className="font-sans text-xs text-brand-bg/60 leading-relaxed max-w-3xl">
            이곳에서는 단순한 훈련을 넘어, AI 모션 센서가 정밀 검출하는 안무 정확도와 필링, 예술성 결과에 비례해 온체인 리워드 토큰 <strong>K-CHOREO Coins (KCC)</strong>를 획득할 수 있습니다. 획득한 KCC는 마스터 비공개 심화 강습 해금, 싸이 월드콘서트 티켓 예매, 친필 한정 굿즈 결제에 즉시 쓰이며, 향후 주요 글로벌 거래소 상장 시 현금화 및 트레이딩이 전면 지원됩니다.
          </p>
        </div>

        {/* Real-time Exchange Widget */}
        <div className="lg:col-span-4 bg-brand-dark/95 border-2 border-brand-lime/30 p-5 relative flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-brand-lime animate-bounce-slow" />
              <span className="font-mono text-[11px] text-white/95 font-bold uppercase tracking-widest">
                KCC TOKEN INDEX
              </span>
            </div>
            <span className="px-1.5 py-0.5 bg-brand-lime/10 text-brand-lime font-mono text-[9px] font-bold rounded-sm">
              LIVE CHART
            </span>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="font-mono text-xs text-white/50">현재 거래 시세</span>
            <div className="text-right">
              <p className={`font-mono font-black text-2xl tracking-tight transition-colors duration-300 ${
                priceDirection === "up" ? "text-brand-lime" : "text-red-400"
              }`}>
                {exchangeRate} KRW
              </p>
              <p className="text-[10px] text-white/40 font-mono">
                ≈ $0.25 USD ({priceDirection === "up" ? "▲ +1.42%" : "▼ -0.85%"})
              </p>
            </div>
          </div>

          {/* Mini chart visualizer */}
          <div className="h-10 w-full flex items-end gap-1 px-1 bg-black/40 border border-white/5 rounded-sm overflow-hidden">
            {Array.from({length: 20}).map((_, i) => {
              const height = 15 + Math.sin(i * 0.4) * 10 + Math.random() * 12;
              return (
                <div 
                  key={i} 
                  className={`flex-1 transition-all duration-500 ${
                    priceDirection === "up" ? "bg-brand-lime/30" : "bg-red-400/20"
                  }`} 
                  style={{ height: `${height}%` }}
                ></div>
              );
            })}
          </div>

          <div className="flex flex-col gap-1.5 text-[10px] font-mono text-white/60">
            <div className="flex justify-between">
              <span>LISTING PARTNERS:</span>
              <span className="text-white/80 font-bold">UPBIT, BITHUMB, L-BANK</span>
            </div>
            <div className="flex justify-between">
              <span>MY BALANCE:</span>
              <span className="text-brand-pink font-bold">{balance} KCC</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Core Interactive Module: PSY Audition & Ecosystem Utility */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Play Choreo & Earn Coins */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* PSY Choreo Master & Assessment Simulation */}
          <div className="bg-[#151513]/60 p-6 border border-white/5 flex flex-col gap-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-lime/5 rounded-full filter blur-xl pointer-events-none"></div>

            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-brand-lime" />
                <h4 className="font-display font-bold text-lg text-brand-bg uppercase">
                  싸이(PSY) 강남스타일 안무 시뮬레이션 트랙
                </h4>
              </div>
              <span className="font-mono text-xs text-brand-pink font-bold uppercase tracking-wider">
                CHOREOGRAPHER OFFICIAL
              </span>
            </div>

            {/* Video Player Display */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              
              {/* YouTube Guide */}
              <div className="md:col-span-7 flex flex-col gap-3">
                <div className="relative w-full aspect-video bg-black border border-white/10 overflow-hidden group">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/qdCf8lc-laM?autoplay=0&mute=1&loop=1&playlist=qdCf8lc-laM&controls=1"
                    title="PSY - Gangnam Style Choreo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-brand-bg/50 px-1">
                  <span>TRACK: PSY - 강남스타일 (132 BPM)</span>
                  <span className="text-brand-lime">LEADER: 이주선 안무 감독</span>
                </div>
              </div>

              {/* Live Evaluator Simulator Panel */}
              <div className="md:col-span-5 bg-brand-dark/95 border border-white/10 p-4 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] text-brand-lime font-black uppercase tracking-widest flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5 text-brand-lime animate-pulse" /> AI REAL-TIME ORACLE
                  </span>
                  <h5 className="font-display font-bold text-sm text-brand-bg uppercase">
                    싸이 말춤 정밀 매칭 엔진
                  </h5>
                  <p className="font-sans text-[11px] text-brand-bg/60 leading-normal">
                    카메라 가이드를 켜고 영상을 보며 춤을 추세요. 인공지능이 손목 교차 벡터 및 양 무릎의 바운스 진폭 주파수를 스캐닝하여 실시간 검인 등급을 산출합니다.
                  </p>
                </div>

                {danceAssessmentState === "idle" && (
                  <button
                    onClick={handleSimulateAssessment}
                    className="w-full py-3 bg-brand-lime text-brand-dark font-mono text-xs font-black uppercase tracking-wider rounded-sm hover:bg-white transition-all cursor-pointer shadow-[0_0_12px_rgba(180,255,0,0.4)]"
                  >
                    ⚡ 안무 매칭 스캔 및 리워드 받기
                  </button>
                )}

                {danceAssessmentState === "evaluating" && (
                  <div className="py-4 flex flex-col items-center justify-center gap-2 bg-black/40 border border-white/5 rounded-sm">
                    <Loader2 className="w-6 h-6 animate-spin text-brand-pink" />
                    <span className="font-mono text-[9px] text-brand-pink uppercase tracking-widest font-black animate-pulse">
                      [관절 기하학적 대칭 벡터 정밀 분석 중...]
                    </span>
                  </div>
                )}

                {danceAssessmentState === "rewarded" && (
                  <div className="flex flex-col gap-3 bg-brand-lime/10 border border-brand-lime/30 p-3 rounded-sm text-center">
                    <div>
                      <p className="font-sans text-[10px] text-brand-bg/60">오라클 판정 스코어</p>
                      <h4 className="font-display font-black text-3xl text-brand-lime tracking-tight">
                        {assessScore}% MATCH RATE
                      </h4>
                    </div>

                    <div className="bg-black/60 py-2 border border-brand-lime/20 rounded-sm">
                      <span className="font-mono text-[10px] text-white/50 block mb-0.5">ESTIMATED REWARD</span>
                      <span className="font-mono text-sm text-brand-pink font-black tracking-wider flex items-center justify-center gap-1">
                        🏆 +{earnedCoins} KCC COINS
                      </span>
                    </div>

                    <button
                      onClick={() => setDanceAssessmentState("idle")}
                      className="w-full py-2 bg-white/5 hover:bg-white/10 text-white font-mono text-[10px] uppercase font-bold border border-white/10 rounded-sm cursor-pointer transition-colors"
                    >
                      재도전 & 추가 마이닝 (RE-TRY AUDITION)
                    </button>
                  </div>
                )}

                <div className="text-[9.5px] text-brand-bg/40 leading-normal font-sans text-center">
                  * 획득 등급이 검은띠(95점 이상)인 경우 상위 10위 명예의 전당 후보 자격 획득 및 콘서트 VIP 초청 래플 대상이 됩니다!
                </div>
              </div>

            </div>

          </div>

          {/* Token Utilities and Interactive Store */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-pink" />
                <h4 className="font-display font-bold text-lg text-brand-bg uppercase">
                  K-Choreo Coin (KCC) 활용처 상점
                </h4>
              </div>

              {/* Tab Category filter */}
              <div className="flex gap-1.5 font-mono text-[10px]">
                {[
                  { id: "all", label: "전체 (ALL)" },
                  { id: "education", label: "강습해금 (EDUCATION)" },
                  { id: "goods", label: "실물굿즈 (GOODS)" },
                  { id: "ticket", label: "티켓 (TICKETS)" }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveShopCategory(cat.id as any)}
                    className={`px-2.5 py-1.5 transition-all cursor-pointer font-sans font-bold border ${
                      activeShopCategory === cat.id
                        ? "bg-brand-pink text-white border-brand-pink"
                        : "bg-transparent border-white/10 text-brand-bg/60 hover:border-white/20"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Shop items grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredItems.map(item => {
                const isPurchased = purchasedItems.includes(item.id);
                return (
                  <div 
                    key={item.id}
                    className="bg-[#121210] border border-white/10 p-4 flex flex-col justify-between gap-4 rounded-xl group hover:border-brand-pink/50 transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Item Thumbnail */}
                    <div className="relative aspect-video w-full overflow-hidden bg-black rounded-lg">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      
                      {/* Category and Lock tags */}
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 text-white font-mono text-[9px] uppercase tracking-wider rounded-sm border border-white/10">
                        {item.category === "education" ? "🎓 CLASS" : item.category === "goods" ? "📦 GOODS" : "🎫 TICKET"}
                      </span>

                      {item.category === "education" && item.isLocked && !isPurchased && (
                        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-1.5">
                          <Lock className="w-6 h-6 text-brand-pink" />
                          <span className="font-mono text-[9px] text-brand-pink font-black uppercase tracking-widest">
                            LOCKED (KCC UNLOCK REQUIRED)
                          </span>
                        </div>
                      )}

                      {isPurchased && (
                        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-1 text-brand-lime">
                          <CheckCircle2 className="w-7 h-7 text-brand-lime" />
                          <span className="font-mono text-[10px] text-brand-lime font-black uppercase tracking-widest">
                            PURCHASED & ACTIVATED
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Specifications */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-baseline">
                        <h5 className="font-sans font-bold text-xs text-brand-bg group-hover:text-brand-pink transition-colors line-clamp-1">
                          {item.name}
                        </h5>
                      </div>
                      <p className="font-sans text-[10px] text-brand-bg/50 leading-relaxed h-12 overflow-hidden text-ellipsis line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    {/* Price and Action button */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-3">
                      <div className="flex items-center gap-1.5">
                        <Coins className="w-4 h-4 text-brand-pink animate-pulse" />
                        <span className="font-mono text-sm font-black text-brand-bg">
                          {item.price} <span className="text-[10px] font-bold text-brand-pink">KCC</span>
                        </span>
                        <span className="text-[9px] text-brand-bg/40 font-mono">
                          (≈ {Math.floor(item.price * exchangeRate).toLocaleString()}원)
                        </span>
                      </div>

                      <button
                        onClick={() => handlePurchase(item)}
                        disabled={isPurchased}
                        className={`px-4 py-2 font-mono text-[10px] font-black uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                          isPurchased
                            ? "bg-white/5 text-white/40 border border-white/5 cursor-not-allowed"
                            : "bg-brand-pink text-white hover:bg-white hover:text-brand-dark shadow-md"
                        }`}
                      >
                        {isPurchased ? "해금 완료" : item.category === "education" ? "자격영상 해금" : "토큰 교환신청"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Audition Top 10 Leaderboard & Mission Upload Board */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          {/* Gangnam Style Audition TOP 10 */}
          <div className="p-5 bg-brand-dark/40 border-2 border-brand-lime/30 relative flex flex-col gap-4">
            <div className="absolute top-0 right-0 w-16 h-16 bg-brand-lime/5 rounded-full filter blur-xl pointer-events-none"></div>

            <div className="flex flex-col gap-1 border-b border-white/5 pb-2.5">
              <span className="font-mono text-[9px] text-brand-lime font-bold uppercase tracking-widest flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-brand-lime shrink-0 animate-pulse" /> WORLD AUDITION LEADERBOARD
              </span>
              <h4 className="font-display font-bold text-base text-brand-bg uppercase">
                강남스타일 오디션 명예의 전당 (Top 10)
              </h4>
              <p className="font-sans text-[10px] text-brand-bg/50 leading-normal">
                안무의 정확도(Accuracy) 및 필링 매치율이 가장 높은 최상위 전세계 10명의 라이브 기록입니다.
              </p>
            </div>

            {/* Leaderboard list container */}
            <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-1">
              {leaderboard.map((user, idx) => (
                <div 
                  key={idx}
                  className={`flex items-center justify-between p-2.5 border transition-all text-xs font-mono rounded-lg ${
                    idx === 0 ? "bg-amber-500/10 border-amber-500/40 text-amber-400 font-bold" :
                    idx === 1 ? "bg-stone-300/10 border-stone-300/30 text-stone-200" :
                    idx === 2 ? "bg-orange-500/10 border-orange-500/30 text-orange-400" :
                    "bg-black/35 border-white/5 text-brand-bg/80"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-4 font-bold text-center text-[11px]">{user.rank}</span>
                    <div className="flex flex-col">
                      <span className="font-sans font-semibold text-white text-[11px] flex items-center gap-1.5">
                        {user.name}
                        {user.rank <= 5 && (
                          <span className="px-1 py-0.2 bg-brand-pink/10 text-brand-pink border border-brand-pink/20 font-mono text-[8px] font-black uppercase rounded-sm shrink-0">
                            VIP_티켓
                          </span>
                        )}
                      </span>
                      <span className="text-[9px] text-white/40">{user.country} • {user.belt}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[11px] text-brand-lime font-black">{user.score}%</p>
                    <p className="text-[8.5px] text-white/30 font-mono">+{user.coinsEarned} KCC</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-2.5 bg-brand-pink/5 border border-brand-pink/20 font-sans text-[9px] text-brand-bg/60 leading-normal text-center mt-1">
              📢 <strong>실전 흠뻑쇼 초청 이벤트:</strong> 매달 최종 상위 10명을 선정하여 <strong>싸이 단독 월드 콘서트 VIP 좌석 및 무대 백스테이지 VIP 패스</strong>를 전면 발행합니다!
            </div>
          </div>

          {/* Submit/Upload Custom Mission Video Form */}
          <div className="p-5 bg-brand-dark border-2 border-brand-pink/30 relative flex flex-col gap-4">
            <div className="absolute top-0 right-0 w-16 h-16 bg-brand-pink/5 rounded-full filter blur-xl pointer-events-none"></div>

            <div className="flex flex-col gap-1 border-b border-white/5 pb-2.5">
              <span className="font-mono text-[9px] text-brand-pink font-bold uppercase tracking-widest flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-brand-pink animate-pulse" /> AUDITION SUBMISSION HUB
              </span>
              <h4 className="font-display font-bold text-base text-brand-bg uppercase">
                나의 유튜브 미션 영상 제출하기
              </h4>
              <p className="font-sans text-[10px] text-brand-bg/50 leading-normal">
                어려운 싸이 안무나 에스파 안무를 마스터해 성취했을 때의 전율을 유튜브 영상으로 전세계 팬들과 공유하세요!
              </p>
            </div>

            {/* Submission Form */}
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-3 font-mono text-xs text-left">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] text-brand-pink font-black uppercase">PARTICIPANT NAME (성명)</label>
                <input 
                  type="text"
                  placeholder="지갑 연동 및 인증용 이름"
                  value={uploadName}
                  onChange={(e) => setUploadName(e.target.value)}
                  className="px-2.5 py-2 bg-black border border-white/10 text-brand-bg font-sans text-xs outline-none focus:border-brand-pink"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] text-brand-pink font-black uppercase">COUNTRY (국가)</label>
                  <input 
                    type="text"
                    placeholder="예: South Korea"
                    value={uploadCountry}
                    onChange={(e) => setUploadCountry(e.target.value)}
                    className="px-2.5 py-2 bg-black border border-white/10 text-brand-bg font-sans text-xs outline-none focus:border-brand-pink"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] text-brand-pink font-black uppercase">TRACK (선택 곡)</label>
                  <select 
                    value={uploadSong}
                    onChange={(e) => setUploadSong(e.target.value)}
                    className="px-2.5 py-2 bg-black border border-white/10 text-brand-bg font-sans text-xs outline-none focus:border-brand-pink"
                  >
                    <option>강남스타일 (Gangnam Style)</option>
                    <option>Supernova (aespa)</option>
                    <option>Magnetic (ILLIT)</option>
                    <option>Armageddon (aespa)</option>
                    <option>Hype Boy (NewJeans)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] text-brand-pink font-black uppercase">YOUTUBE URL (유튜브 링크)</label>
                <input 
                  type="text"
                  placeholder="예: https://youtu.be/..."
                  value={uploadUrl}
                  onChange={(e) => setUploadUrl(e.target.value)}
                  className="px-2.5 py-2 bg-black border border-white/10 text-brand-bg font-sans text-xs outline-none focus:border-brand-pink"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] text-brand-pink font-black uppercase">CHALLENGE LOG (연습 성취 소감)</label>
                <textarea 
                  rows={2}
                  placeholder="성취감이나 소감을 세계 팬들에게 공유해보세요!"
                  value={uploadMessage}
                  onChange={(e) => setUploadMessage(e.target.value)}
                  className="px-2.5 py-2 bg-black border border-white/10 text-brand-bg font-sans text-xs outline-none focus:border-brand-pink resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 bg-brand-pink text-white font-mono text-[10px] font-black uppercase tracking-wider hover:bg-white hover:text-brand-dark transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    [UPLOADING TO ECOSYSTEM DATABASE...]
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" /> 나의 댄스 오디션 미션 제출하기
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Fan Feed Activity Hub */}
          <div className="p-5 bg-brand-bg/5 border border-white/10 flex flex-col gap-4">
            <span className="font-display font-bold text-sm text-brand-bg uppercase flex items-center gap-1.5 border-b border-white/5 pb-2">
              <MessageSquare className="w-4 h-4 text-brand-pink" /> GLOBAL CHOREO ACTIVITY FEED
            </span>

            <div className="flex flex-col gap-4 max-h-[350px] overflow-y-auto pr-1">
              {fanFeed.map((feed) => (
                <div 
                  key={feed.id}
                  className="p-3 bg-black/40 border border-white/5 flex flex-col gap-2.5 font-sans"
                >
                  <div className="flex justify-between items-start text-[10px]">
                    <div>
                      <p className="font-bold text-white flex items-center gap-1">
                        {feed.name}
                        <span className="px-1 py-0.2 bg-brand-lime/10 text-brand-lime border border-brand-lime/20 font-mono text-[8px] font-bold rounded-sm">
                          {feed.beltColor}
                        </span>
                      </p>
                      <p className="text-white/40 text-[8.5px]">{feed.country} • {feed.songTitle}</p>
                    </div>
                    <span className="font-mono text-brand-lime text-[10px] font-black bg-brand-lime/10 px-1.5 py-0.5 border border-brand-lime/20 rounded-sm">
                      {feed.accuracy}% MATCH
                    </span>
                  </div>

                  <p className="text-[10.5px] text-white/80 leading-relaxed font-sans">
                    {feed.message}
                  </p>

                  <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[10px]">
                    {/* Interactive YouTube play preview inline or popup */}
                    <button
                      onClick={() => setActiveVideoId(feed.youtubeId)}
                      className="text-brand-pink font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      <PlayCircle className="w-3.5 h-3.5" /> 안무 영상 시청
                    </button>

                    <button
                      onClick={() => handleLike(feed.id)}
                      className={`flex items-center gap-1 font-mono cursor-pointer transition-colors ${
                        feed.hasLiked ? "text-brand-pink font-bold" : "text-white/40 hover:text-white/70"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${feed.hasLiked ? "fill-brand-pink text-brand-pink" : ""}`} /> 
                      {feed.likes}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* YOUTUBE OVERLAY MODAL */}
      <AnimatePresence>
        {activeVideoId && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-3xl bg-[#0e0e0d] border-2 border-brand-pink/50 p-4 relative shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4 font-mono text-xs">
                <span className="text-brand-pink font-bold uppercase">K-POP CHALLENGER DANCE PREVIEW</span>
                <button
                  onClick={() => setActiveVideoId(null)}
                  className="px-2 py-1 bg-white/5 hover:bg-white/10 transition-all text-white border border-white/10 cursor-pointer"
                >
                  CLOSE [X]
                </button>
              </div>

              <div className="relative w-full aspect-video bg-black border border-white/5">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`}
                  title="Ecosystem Challenger Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
