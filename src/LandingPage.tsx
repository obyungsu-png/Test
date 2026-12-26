import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Search, ChevronRight, BookOpen, Globe, Award, Users, TrendingUp, Star, Sparkles, CheckCircle, LogOut, User } from "lucide-react";
import { BrandLogo, BrandIcon } from "./components/BrandLogo";
import { LoginForm } from "./components/auth/LoginForm";
import { supabase } from "./utils/supabase/client";
import MobileAdBanner from "./components/MobileAdBanner";
import { VideoAdPlayer } from "./components/VideoAds";
import { useSession } from "./session/SessionContext";

export default function LandingPage() {
  const navigate = useNavigate();
  const { setUserRole } = useSession();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);

  // 마운트 시 로그인 상태 복원 (Supabase 세션 + localStorage)
  useEffect(() => {
    const stored = localStorage.getItem("toefl_current_user");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.username) setCurrentUser(parsed.username);
      } catch {}
    }
    // Supabase 세션 변경 감지
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        // 사용자 메타데이터 또는 이메일에서 username 추출
        const email = session.user.email || "";
        const stored = localStorage.getItem("toefl_current_user");
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            if (parsed.username) setCurrentUser(parsed.username);
            return;
          } catch {}
        }
        // 합성 이메일에서 username 추출 (username@members.allmyexam.com)
        const username = email.split("@")[0];
        setCurrentUser(username);
      } else {
        setCurrentUser(null);
        localStorage.removeItem("toefl_current_user");
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLoginSuccess = (username: string) => {
    const cleanUsername = username.trim().toLowerCase();
    setCurrentUser(cleanUsername);
    localStorage.setItem("toefl_current_user", JSON.stringify({ username: cleanUsername, loginAt: new Date().toISOString() }));
    setShowLoginModal(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    localStorage.removeItem("toefl_current_user");
  };

  const handleUserTypeSelect = (userType: 'learner' | 'teacher' | 'student' | 'certification') => {
    if (userType === 'teacher') {
      setUserRole('teacher');
      navigate('/app/international/GPA');
    } else if (userType === 'certification') {
      navigate('/certification');
    } else {
      setUserRole('student');
      navigate('/korean');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-white flex flex-col">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Left side */}
            <div className="flex items-center space-x-4 sm:space-x-8">
              <button className="text-cyan-600 hover:text-cyan-700 font-medium flex items-center space-x-1 text-sm sm:text-base">
                <span>Explore</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              
              <div className="relative hidden md:block">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  className="block w-80 pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="Search"
                  type="search"
                />
              </div>
            </div>

            {/* Center - Logo */}
            <div className="flex items-center">
              <BrandLogo size="md" />
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              {currentUser ? (
                <>
                  {/* 로그인된 사용자 정보 표시 */}
                  <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-cyan-50 border border-cyan-200 rounded-lg">
                    <User className="w-4 h-4 text-cyan-600" />
                    <span className="text-sm font-medium text-cyan-700">{currentUser}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-md font-medium text-white bg-cyan-600 hover:bg-cyan-700 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    로그아웃
                  </button>
                  {/* 모바일용 */}
                  <div className="flex md:hidden items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-md font-medium text-cyan-700 bg-cyan-50 max-w-[100px] truncate">
                      {currentUser}
                    </span>
                    <button
                      onClick={handleLogout}
                      className="text-xs px-3 py-1.5 rounded-md font-medium text-white bg-cyan-600 flex items-center gap-1"
                    >
                      <LogOut className="w-3 h-3" />
                      로그아웃
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="hidden md:block">
                    <button
                      onClick={() => setShowLoginModal(true)}
                      className="px-4 py-2 rounded-md font-medium text-white bg-cyan-600 hover:bg-cyan-700 transition-colors"
                    >
                      로그인 / 회원가입
                    </button>
                  </div>
                  {/* 모바일용 */}
                  <button
                    onClick={() => setShowLoginModal(true)}
                    className="md:hidden text-xs px-3 py-1.5 rounded-md font-medium text-white bg-cyan-600"
                  >
                    로그인
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-12 lg:py-14 pb-20 sm:pb-12">
        {/* Top Ad Banner */}
        <MobileAdBanner page="home" position="top" />

        {/* 제목 줄 - 전체 폭 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden sm:block mb-8 lg:mb-10"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
            Smarter Prep.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-teal-400">Better Scores.</span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-gray-600 leading-relaxed">
            한국학교와 국제학교 학생들을 위한 맞춤형 교육 플랫폼
          </p>
        </motion.div>

        {/* 영상과 선택 카드 - 큰 화면에서는 위아래 끝이 맞고, 작은 화면에서는 카드가 먼저 나온다 */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-2 lg:order-1 min-w-0"
          >
            <VideoAdPlayer />
          </motion.div>

          <div className="order-1 lg:order-2 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex h-full flex-col"
            >
              {/* Mobile compact title */}
              <div className="sm:hidden mb-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">AllMyExam</h1>
                <p className="text-sm text-gray-500">맞춤형 교육 플랫폼으로 목표 점수를 달성하세요</p>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-4 hidden sm:block">
                Start learning today by signing up!
              </h2>
              
              <div className="flex flex-1 flex-col gap-4">
                {/* 한국학교 */}
                <motion.button
                  onClick={() => handleUserTypeSelect('learner')}
                  whileHover={{ 
                    scale: 1.02,
                    y: -4,
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-white border border-gray-200 rounded-xl p-5 flex flex-1 items-center gap-5 text-left transition-all hover:border-gray-300"
                >
                  {/* Icon Box - Salmon/Orange */}
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-orange-200 border border-black/5">
                    <BookOpen className="w-6 h-6 text-gray-900" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1.5">
                      한국학교
                    </h3>
                    <p className="text-[15px] text-gray-600 leading-relaxed">
                      내신, 특례, 서류전형
                    </p>
                  </div>
                </motion.button>
                
                {/* 국제학교 */}
                <motion.button
                  onClick={() => navigate('/international')}
                  whileHover={{ 
                    scale: 1.02,
                    y: -4,
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-white border border-gray-200 rounded-xl p-5 flex flex-1 items-center gap-5 text-left transition-all hover:border-gray-300"
                >
                  {/* Icon Box - Lavender/Purple */}
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-purple-200 border border-black/5">
                    <Globe className="w-6 h-6 text-gray-900" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1.5">
                      국제학교
                    </h3>
                    <p className="text-[15px] text-gray-600 leading-relaxed">
                      AP, IB, A-level, IGCSE
                    </p>
                  </div>
                </motion.button>
                
                {/* 인증시험 */}
                <motion.button
                  onClick={() => handleUserTypeSelect('certification')}
                  whileHover={{ 
                    scale: 1.02,
                    y: -4,
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-white border border-gray-200 rounded-xl p-5 flex flex-1 items-center gap-5 text-left transition-all hover:border-gray-300"
                >
                  {/* Icon Box - Green */}
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-green-200 border border-black/5">
                    <Award className="w-6 h-6 text-gray-900" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1.5">
                      인증시험
                    </h3>
                    <p className="text-[15px] text-gray-600 leading-relaxed">
                      TOEFL, SAT, ACT, Voca등
                    </p>
                  </div>
                </motion.button>
              </div>
              
            </motion.div>
          </div>
        </div>

        <p className="mt-6 hidden sm:block text-sm text-gray-600 lg:text-right">
          Are you a district admin? Learn more of our offerings on{" "}
          <button
            onClick={() => navigate('/international')}
            className="text-blue-600 hover:text-blue-700 hover:underline"
          >
            our district page
          </button>
          .
        </p>

        {/* Middle Ad Banner */}
        <MobileAdBanner page="home" position="middle" />

        {/* Mobile-only additional content to fill screen */}
        <div className="sm:hidden mt-8 space-y-5">
          {/* Stats Row */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-3 gap-3"
          >
            <div className="bg-white rounded-xl p-3 text-center border border-gray-100 shadow-sm">
              <div className="flex justify-center mb-1.5">
                <Users className="w-5 h-5 text-cyan-500" />
              </div>
              <p className="text-lg font-bold text-gray-900">2,500+</p>
              <p className="text-[11px] text-gray-500">수강생</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center border border-gray-100 shadow-sm">
              <div className="flex justify-center mb-1.5">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
              <p className="text-lg font-bold text-gray-900">95%</p>
              <p className="text-[11px] text-gray-500">성적 향상</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center border border-gray-100 shadow-sm">
              <div className="flex justify-center mb-1.5">
                <Star className="w-5 h-5 text-amber-500" />
              </div>
              <p className="text-lg font-bold text-gray-900">4.9</p>
              <p className="text-[11px] text-gray-500">만족도</p>
            </div>
          </motion.div>

          {/* Why AllMyExam */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-100"
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-cyan-600" />
              <h3 className="font-bold text-gray-900 text-sm">왜 AllMyExam인가요?</h3>
            </div>
            <div className="space-y-2.5">
              {[
                "과목별 맞춤 학습 자료 제공",
                "실전 모의고사 & 기출문제 분석",
                "1:1 학습 관리 및 상담 지원",
                "내신 + 입시 통합 관리 시스템"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Notice */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"
          >
            <h3 className="font-bold text-gray-900 text-sm mb-2">공지사항</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-700 truncate flex-1">2025년 2학기 중간고사 자료 업데이트</span>
                <span className="text-[10px] text-gray-400 ml-2 flex-shrink-0">NEW</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-700 truncate flex-1">SAT/TOEFL 최신 기출문제 추가</span>
                <span className="text-[10px] text-gray-400 ml-2 flex-shrink-0">NEW</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-700 truncate flex-1">AP 과목별 핵심 정리 노트 업데이트</span>
                <span className="text-[10px] text-gray-400 ml-2 flex-shrink-0">02.20</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Ad Banner */}
        <MobileAdBanner page="home" position="bottom" />
      </main>

      {/* Footer */}
      <footer className="hidden md:block bg-gradient-to-r from-gray-50 to-emerald-50/40 border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center">
                <BrandLogo size="sm" />
              </div>
              <p className="text-gray-600">
                Empowering learners worldwide with personalized education.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Courses</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Math</a></li>
                <li><a href="#" className="hover:text-gray-900">Science</a></li>
                <li><a href="#" className="hover:text-gray-900">English</a></li>
                <li><a href="#" className="hover:text-gray-900">Korean</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Help Center</a></li>
                <li><a href="#" className="hover:text-gray-900">Contact Us</a></li>
                <li><a href="#" className="hover:text-gray-900">Community</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">About</a></li>
                <li><a href="#" className="hover:text-gray-900">Careers</a></li>
                <li><a href="#" className="hover:text-gray-900">Privacy</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <LoginForm
            onClose={() => setShowLoginModal(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        </div>
      )}


    </div>
  );
}