import React, { useState, useEffect } from "react";
import { 
  X, LogIn, UserPlus, LogOut, Calendar, Award, ShieldCheck, 
  Flame, Mail, Lock, ShieldAlert, Sparkles, Database, Coins 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  auth, 
  googleProvider, 
  githubProvider,
  isOfflineMode,
  signInWithPopupCustom,
  signInWithEmailAndPasswordCustom,
  createUserWithEmailAndPasswordCustom,
  signOutCustom,
  getBookingsCustom,
  getScoresCustom,
  setUserDocCustom
} from "../lib/firebase";
import { User } from "firebase/auth";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

interface SavedBooking {
  id: string;
  name: string;
  contact: string;
  email: string;
  selectedTrack: string;
  preferredDate: string;
  preferredTime?: string;
  repName?: string;
  country?: string;
  headcount?: string;
  visaHelp?: string;
  comments?: string;
  type: "culture" | "oneday";
  timestamp: string;
}

interface SavedScore {
  id: string;
  testType: string;
  score: number;
  grade: string;
  belt?: string;
  timestamp: string;
}

export default function AuthModal({ isOpen, onClose, user }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<"login" | "signup" | "profile">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Database synchronizations
  const [bookings, setBookings] = useState<SavedBooking[]>([]);
  const [scores, setScores] = useState<SavedScore[]>([]);

  // Toggle profile tab if logged in
  useEffect(() => {
    if (user) {
      setActiveTab("profile");
      fetchUserData(user.uid);
    } else {
      setActiveTab("login");
    }
  }, [user]);

  const fetchUserData = async (uid: string) => {
    try {
      // 1. Fetch Bookings
      const fetchedBookings = await getBookingsCustom(uid);
      setBookings(fetchedBookings as SavedBooking[]);

      // 2. Fetch Scores
      const fetchedScores = await getScoresCustom(uid);
      setScores(fetchedScores as SavedScore[]);
    } catch (err) {
      console.error("Error fetching user data: ", err);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await signInWithPopupCustom(googleProvider);
      // Create user document
      if (result.user) {
        await setUserDocCustom(result.user.uid, {
          uid: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName,
          photoURL: result.user.photoURL,
          updatedAt: new Date().toISOString()
        });
        setSuccess("구글 로그인 성공!");
        setTimeout(() => {
          onClose();
          setSuccess("");
        }, 1000);
      }
    } catch (err: any) {
      setError(err.message || "구글 로그인 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleGithubLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await signInWithPopupCustom(githubProvider);
      if (result.user) {
        await setUserDocCustom(result.user.uid, {
          uid: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName || (result.user as any).reloadUserInfo?.screenName || result.user.email?.split("@")[0],
          photoURL: result.user.photoURL,
          updatedAt: new Date().toISOString()
        });
        setSuccess("깃허브 로그인 성공!");
        setTimeout(() => {
          onClose();
          setSuccess("");
        }, 1000);
      }
    } catch (err: any) {
      setError(err.message || "깃허브 로그인 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("이메일과 비밀번호를 모두 입력해 주세요.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPasswordCustom(email, password);
      setSuccess("로그인 성공!");
      setTimeout(() => {
        onClose();
        setSuccess("");
      }, 1000);
    } catch (err: any) {
      if (err.message === "auth/wrong-password" || err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
        setError("이메일 또는 비밀번호가 정확하지 않거나 신규 계정 등록이 필요합니다.");
      } else {
        setError(err.message || "로그인 중 오류가 발생했습니다.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !displayName) {
      setError("모든 필수 항목을 기입해 주세요.");
      return;
    }
    if (password.length < 6) {
      setError("비밀번호는 최소 6자 이상이어야 합니다.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPasswordCustom(email, password, displayName);
      if (result.user) {
        await setUserDocCustom(result.user.uid, {
          uid: result.user.uid,
          email: result.user.email,
          displayName: displayName,
          updatedAt: new Date().toISOString()
        });
        setSuccess("성공적으로 회원가입 되었습니다!");
        setTimeout(() => {
          onClose();
          setSuccess("");
        }, 1000);
      }
    } catch (err: any) {
      if (err.message === "auth/email-already-in-use" || err.code === "auth/email-already-in-use") {
        setError("이미 사용 중인 이메일 주소입니다.");
      } else {
        setError(err.message || "회원가입 중 오류가 발생했습니다.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOutCustom();
      setBookings([]);
      setScores([]);
      onClose();
    } catch (err) {
      console.error("Logout error", err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-dark/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-2xl bg-brand-bg border-4 border-brand-dark text-brand-dark overflow-hidden shadow-[12px_12px_0px_0px_#0f0f0e] flex flex-col md:flex-row relative"
      >
        {/* Floating close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1 bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-brand-bg border border-brand-dark transition-all z-10 cursor-pointer"
          title="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left branding banner */}
        <div className="w-full md:w-2/5 bg-brand-dark text-brand-bg p-6 flex flex-col justify-between border-b-2 md:border-b-0 md:border-r-2 border-brand-dark min-h-[200px] md:min-h-0">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 bg-brand-lime text-brand-dark uppercase tracking-widest self-start rounded-sm">
              JuneEnt MEMBER GATEWAY
            </span>
            <h3 className="font-display font-black text-2xl tracking-tighter uppercase text-white leading-none mt-2">
              kpop route
            </h3>
            {isOfflineMode ? (
              <span className="mt-1.5 text-amber-400 font-mono text-[9.5px] font-bold bg-amber-400/10 border border-amber-400/20 px-1.5 py-0.5 uppercase rounded-sm flex items-center gap-1.5 self-start">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0"></span>
                <span>SANDBOX ACTIVE</span>
              </span>
            ) : (
              <span className="text-brand-pink text-xs font-mono">DATABASE & AUTH PORTAL ✦</span>
            )}
          </div>

          <div className="flex flex-col gap-3 font-mono text-[10px] text-brand-bg/60">
            <div className="flex items-center gap-1.5 text-brand-lime font-bold">
              <Database className="w-3.5 h-3.5 shrink-0" />
              <span>{isOfflineMode ? "로컬 브라우저 보안 저장" : "실시간 클라우드 DB 연동"}</span>
            </div>
            <p className="font-sans text-[10.5px] leading-relaxed text-white/70">
              {isOfflineMode 
                ? "현재 로컬 개발자 환경으로 실행 중입니다. 회원 가입, 승단 심사, 댄싱 이력이 내 브라우저 보안 세션에 즉시 영구 캐싱되어 완벽히 연동됩니다."
                : "구글/깃허브 계정 연동 시, 나의 8대 벨트 승단 심사 내역, AI 댄싱 분석 스코어, 보컬 주파수 전산 및 해외 연수 예약 티켓이 안전하게 보존됩니다."
              }
            </p>
          </div>
        </div>

        {/* Right transactional form */}
        <div className="w-full md:w-3/5 p-6 flex flex-col justify-between bg-brand-bg max-h-[85vh] overflow-y-auto">
          <div>
            {/* Header Tabs */}
            {activeTab !== "profile" && (
              <div className="flex border-b-2 border-brand-dark/15 mb-6 text-xs font-mono font-bold uppercase">
                <button 
                  onClick={() => { setActiveTab("login"); setError(""); }}
                  className={`flex-1 py-2 text-center border-b-2 cursor-pointer transition-all ${
                    activeTab === "login" ? "border-brand-dark text-brand-dark bg-brand-dark/5" : "border-transparent text-brand-dark/40 hover:text-brand-dark"
                  }`}
                >
                  <span className="flex items-center justify-center gap-1"><LogIn className="w-4 h-4" /> 로그인</span>
                </button>
                <button 
                  onClick={() => { setActiveTab("signup"); setError(""); }}
                  className={`flex-1 py-2 text-center border-b-2 cursor-pointer transition-all ${
                    activeTab === "signup" ? "border-brand-dark text-brand-dark bg-brand-dark/5" : "border-transparent text-brand-dark/40 hover:text-brand-dark"
                  }`}
                >
                  <span className="flex items-center justify-center gap-1"><UserPlus className="w-4 h-4" /> 가입하기</span>
                </button>
              </div>
            )}

            {/* Error & Success Feedback banners */}
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 text-xs font-sans rounded-md flex items-start gap-1.5 leading-snug">
                <ShieldAlert className="w-4.5 h-4.5 text-red-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div className="mb-4 p-3 bg-brand-lime/10 border border-brand-lime text-brand-dark text-xs font-sans rounded-md flex items-start gap-1.5 leading-snug">
                <Sparkles className="w-4.5 h-4.5 text-brand-dark shrink-0 mt-0.5" />
                <span>{success}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {/* LOGIN VIEW */}
              {activeTab === "login" && (
                <motion.form 
                  key="login"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  onSubmit={handleEmailLogin}
                  className="flex flex-col gap-4 font-mono text-xs text-left"
                >
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-brand-dark/70 uppercase tracking-wider">이메일 주소</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-dark/30" />
                      <input 
                        type="email"
                        required
                        placeholder="yourname@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border-2 border-brand-dark rounded-none outline-none font-sans"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-brand-dark/70 uppercase tracking-wider">비밀번호</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-dark/30" />
                      <input 
                        type="password"
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 bg-brand-bg border-2 border-brand-dark rounded-none outline-none font-sans"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-brand-bg font-display font-bold uppercase transition-all mt-2 cursor-pointer border-2 border-brand-dark"
                  >
                    {loading ? "인증 로딩 중..." : "이메일 로그인"}
                  </button>

                  {isOfflineMode && (
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-brand-dark rounded text-[11px] font-sans leading-normal">
                      <strong>💡 개발자 로컬 샌드박스 힌트:</strong> 아직 계정을 등록하지 않았다면 위의 <strong>[가입하기]</strong> 탭을 선택해 즉시 가상 계정을 등록하고 로그인할 수 있습니다!
                    </div>
                  )}


                </motion.form>
              )}

              {/* SIGN UP VIEW */}
              {activeTab === "signup" && (
                <motion.form 
                  key="signup"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  onSubmit={handleEmailSignUp}
                  className="flex flex-col gap-4 font-mono text-xs text-left"
                >
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-brand-dark/70 uppercase tracking-wider">이름 / 닉네임 *</label>
                    <input 
                      type="text"
                      required
                      placeholder="예: 홍길동 (아이돌 지망생)"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark rounded-none outline-none font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-brand-dark/70 uppercase tracking-wider">이메일 주소 *</label>
                    <input 
                      type="email"
                      required
                      placeholder="yourname@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark rounded-none outline-none font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-brand-dark/70 uppercase tracking-wider">비밀번호 * (최소 6자)</label>
                    <input 
                      type="password"
                      required
                      placeholder="비밀번호 설정"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-2.5 bg-brand-bg border-2 border-brand-dark rounded-none outline-none font-sans"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-brand-bg font-display font-bold uppercase transition-all mt-2 cursor-pointer border-2 border-brand-dark"
                  >
                    {loading ? "계정 생성 중..." : "신규 아티스트 회원 등록"}
                  </button>
                </motion.form>
              )}

              {/* PROFILE VIEW (LOGGED IN) */}
              {activeTab === "profile" && user && (
                <motion.div 
                  key="profile"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col gap-6 text-left font-sans"
                >
                  {/* User Badge Info */}
                  <div className="flex items-center gap-4 bg-brand-dark/5 p-4 border-2 border-brand-dark">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="Profile" className="w-12 h-12 rounded-full border-2 border-brand-dark" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-brand-lime text-brand-dark border-2 border-brand-dark flex items-center justify-center font-display font-black text-lg">
                        {user.displayName?.charAt(0) || user.email?.charAt(0) || "?"}
                      </div>
                    )}
                    <div>
                      <h4 className="font-display font-black text-lg text-brand-dark leading-none">{user.displayName || "K-Pop 아티스트"}</h4>
                      <p className="text-xs font-mono text-brand-dark/60 mt-1">{user.email}</p>
                    </div>
                  </div>

                  {/* Synchronized Cloud Data Dashboard */}
                  <div className="flex flex-col gap-4">
                    <h5 className="font-display font-black text-xs uppercase tracking-wider text-brand-dark/50 flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5" /> 나의 클라우드 전산 연동 내역
                    </h5>

                    {/* Bookings block */}
                    <div>
                      <p className="font-mono text-[10px] font-black uppercase text-brand-dark/70 mb-2 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-accent" /> 예약 승인 연수 티켓 ({bookings.length})
                      </p>
                      {bookings.length === 0 ? (
                        <p className="text-xs text-brand-dark/40 bg-brand-dark/5 p-3 rounded border border-dashed border-brand-dark/10">
                          등록된 활성 연수/체험 예약이 없습니다. 아래 간편 예약 센터에서 예약을 등록해 보세요.
                        </p>
                      ) : (
                        <div className="flex flex-col gap-2 max-h-[140px] overflow-y-auto">
                          {bookings.map((b) => (
                            <div key={b.id} className="p-2.5 bg-brand-dark text-brand-bg font-mono text-[11px] border border-brand-dark flex justify-between items-center">
                              <div>
                                <p className="font-sans font-bold text-white text-xs truncate max-w-[180px]">{b.selectedTrack}</p>
                                <span className="text-[10px] text-brand-lime block mt-0.5">{b.preferredDate} • {b.preferredTime || b.headcount + "명"}</span>
                              </div>
                              <span className="text-[9px] bg-brand-lime/25 text-brand-lime border border-brand-lime/20 px-1.5 py-0.5 font-bold rounded">
                                ACTIVE
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Scores / Belt Status block */}
                    <div>
                      <p className="font-mono text-[10px] font-black uppercase text-brand-dark/70 mb-2 flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-amber-500" /> 공인 댄싱 / 보컬 단증 심사 ({scores.length})
                      </p>
                      {scores.length === 0 ? (
                        <p className="text-xs text-brand-dark/40 bg-brand-dark/5 p-3 rounded border border-dashed border-brand-dark/10">
                          완료된 정밀 댄싱/보컬 오디션 검증 이력이 없습니다.
                        </p>
                      ) : (
                        <div className="flex flex-col gap-2 max-h-[140px] overflow-y-auto">
                          {scores.map((s) => (
                            <div key={s.id} className="p-2.5 bg-white border border-brand-dark/20 font-mono text-[11px] flex justify-between items-center">
                              <div>
                                <p className="font-sans font-bold text-brand-dark text-xs">{s.testType}</p>
                                <span className="text-[10px] text-brand-dark/60 block mt-0.5">점수: <strong className="text-brand-accent">{s.score}점</strong> ({s.grade}) {s.belt && `• ${s.belt}`}</span>
                              </div>
                              <span className="text-[9px] bg-brand-lime text-brand-dark px-1.5 py-0.5 font-bold rounded flex items-center gap-0.5">
                                <ShieldCheck className="w-3 h-3" /> VERIFIED
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="border-t border-brand-dark/10 pt-4 flex gap-4">
                    <button 
                      onClick={handleLogout}
                      className="flex-1 py-2.5 border-2 border-brand-dark bg-transparent text-brand-dark hover:bg-red-500 hover:text-white font-mono font-bold text-xs uppercase cursor-pointer flex items-center justify-center gap-1.5 transition-all"
                    >
                      <LogOut className="w-4 h-4" /> 로그아웃
                    </button>
                    <button 
                      onClick={onClose}
                      className="flex-1 py-2.5 bg-brand-dark text-white hover:bg-brand-accent font-mono font-bold text-xs uppercase cursor-pointer text-center transition-all"
                    >
                      마이 스페이스 닫기
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
