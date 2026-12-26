import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Search, ChevronRight, ArrowLeft, BookCheck, Languages, GraduationCap, Globe2, Target, Clock, BarChart2, Zap } from "lucide-react";
import { LoginModal } from "./components/auth/LoginModal";
import { SignupModal } from "./components/auth/SignupModal";
import MobileAdBanner from "./components/MobileAdBanner";
import { VideoAdPlayer } from "./components/VideoAds";
import { BrandLogo } from "./components/BrandLogo";

export default function CertificationTestsPage() {
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [hoveredButton, setHoveredButton] = useState<'login' | 'signup' | null>('signup');

  const handleTestSelect = (test: 'SAT' | 'ACT' | 'TOEFL' | 'IELTS') => {
    navigate(`/app/cert/${test}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/30 to-white">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Left side */}
            <div className="flex items-center space-x-4 sm:space-x-8">
              <button 
                onClick={() => navigate('/')}
                className="text-cyan-600 hover:text-cyan-700 font-medium flex items-center space-x-1 text-sm sm:text-base"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
              
              <div className="relative hidden md:block">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  className="block w-80 pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="Search certification tests"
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
              <div className="hidden md:flex items-center relative bg-gray-100 rounded-lg p-1">
                {/* Sliding background */}
                <motion.div
                  className="absolute bg-cyan-600 rounded-md h-8 top-1"
                  animate={{ 
                    x: hoveredButton === 'login' ? 2 : hoveredButton === 'signup' ? "calc(100% - 2px)" : "calc(100% - 2px)",
                    width: "calc(50% - 4px)"
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
                
                <button 
                  onClick={() => setShowLoginModal(true)}
                  onMouseEnter={() => setHoveredButton('login')}
                  onMouseLeave={() => setHoveredButton('signup')}
                  className={`relative z-10 px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
                    hoveredButton === 'login' ? 'text-white' : 'text-gray-700'
                  }`}
                >
                  로그인
                </button>
                <button 
                  onClick={() => setShowSignupModal(true)}
                  onMouseEnter={() => setHoveredButton('signup')}
                  onMouseLeave={() => setHoveredButton('signup')}
                  className={`relative z-10 px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
                    hoveredButton === 'signup' ? 'text-white' : 'text-gray-700'
                  }`}
                >
                  회원가입
                </button>
              </div>
              
              {/* Mobile menu button */}
              <button className="md:hidden p-2">
                <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                  <div className="w-full h-0.5 bg-gray-600"></div>
                  <div className="w-full h-0.5 bg-gray-600"></div>
                  <div className="w-full h-0.5 bg-gray-600"></div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-12 lg:py-14 pb-20 sm:pb-12">
        {/* Top Ad Banner */}
        <MobileAdBanner page="certification" position="top" />

        {/* 제목 줄 - 전체 폭 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden sm:block mb-8 lg:mb-10"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Ace your certification tests!
          </h1>
          <p className="mt-3 text-base sm:text-lg text-gray-600 leading-relaxed">
            SAT, ACT, TOEFL, IELTS 인증시험을 위한 체계적인 학습 자료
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

          {/* Right side - Test selection section */}
          <div className="order-1 lg:order-2 flex min-w-0 flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-4"
            >
              {/* Mobile compact title */}
              <div className="sm:hidden mb-2">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">인증시험</h1>
                <p className="text-sm text-gray-500">SAT, TOEFL, ACT, IELTS 준비</p>
              </div>

              <h2 className="text-xl font-bold text-gray-900 hidden sm:block">
                Choose your certification test
              </h2>
            </motion.div>
              
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid flex-1 auto-rows-fr grid-cols-2 gap-3 sm:gap-4"
            >
              {/* SAT */}
              <motion.button
                onClick={() => handleTestSelect('SAT')}
                whileHover={{ 
                  scale: 1.03,
                  y: -6,
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)'
                }}
                whileTap={{ scale: 0.97 }}
                className="bg-white border border-gray-200 rounded-xl p-3 sm:p-5 flex flex-col sm:flex-row lg:flex-col items-center justify-center sm:justify-start lg:justify-center gap-2 sm:gap-5 text-center sm:text-left lg:text-center transition-all hover:border-gray-400"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-200 border border-black/5">
                  <BookCheck className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" />
                </div>
                <div className="sm:flex-1 lg:flex-none">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 sm:mb-1.5">
                    SAT
                  </h3>
                  <p className="text-xs sm:text-[15px] text-gray-600 leading-relaxed">
                    미국 대학입학시험
                  </p>
                </div>
              </motion.button>

              {/* TOEFL */}
              <motion.button
                onClick={() => handleTestSelect('TOEFL')}
                whileHover={{ 
                  scale: 1.03,
                  y: -6,
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)'
                }}
                whileTap={{ scale: 0.97 }}
                className="bg-white border border-gray-200 rounded-xl p-3 sm:p-5 flex flex-col sm:flex-row lg:flex-col items-center justify-center sm:justify-start lg:justify-center gap-2 sm:gap-5 text-center sm:text-left lg:text-center transition-all hover:border-gray-400"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-purple-200 border border-black/5">
                  <Languages className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" />
                </div>
                <div className="sm:flex-1 lg:flex-none">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 sm:mb-1.5">
                    TOEFL
                  </h3>
                  <p className="text-xs sm:text-[15px] text-gray-600 leading-relaxed">
                    영어능력평가시험
                  </p>
                </div>
              </motion.button>

              {/* ACT - Coming Soon */}
              <motion.button
                onClick={() => {}}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                className="bg-white border border-gray-200 rounded-xl p-3 sm:p-5 flex flex-col sm:flex-row lg:flex-col items-center justify-center sm:justify-start lg:justify-center gap-2 sm:gap-5 text-center sm:text-left lg:text-center transition-all opacity-60 cursor-not-allowed relative"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-green-200 border border-black/5">
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" />
                </div>
                <div className="sm:flex-1 lg:flex-none">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 sm:mb-1.5">
                    ACT
                  </h3>
                  <p className="text-xs sm:text-[15px] text-gray-600 leading-relaxed">
                    미국 대학입학시험
                  </p>
                </div>
                <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 bg-orange-100 text-orange-600 text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full font-medium">
                  Soon
                </div>
              </motion.button>

              {/* IELTS - Coming Soon */}
              <motion.button
                onClick={() => {}}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                className="bg-white border border-gray-200 rounded-xl p-3 sm:p-5 flex flex-col sm:flex-row lg:flex-col items-center justify-center sm:justify-start lg:justify-center gap-2 sm:gap-5 text-center sm:text-left lg:text-center transition-all opacity-60 cursor-not-allowed relative"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-cyan-200 border border-black/5">
                  <Globe2 className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" />
                </div>
                <div className="sm:flex-1 lg:flex-none">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 sm:mb-1.5">
                    IELTS
                  </h3>
                  <p className="text-xs sm:text-[15px] text-gray-600 leading-relaxed">
                    국제 영어시험
                  </p>
                </div>
                <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 bg-orange-100 text-orange-600 text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full font-medium">
                  Soon
                </div>
              </motion.button>
            </motion.div>
            
          </div>
        </div>

        <div className="mt-6 hidden sm:block">
          <p className="text-sm text-gray-600 lg:text-right">
            Need help choosing the right test?{" "}
            <button className="text-cyan-600 hover:text-cyan-700 hover:underline">
              Compare tests
            </button>
            {" "}or{" "}
            <button className="text-cyan-600 hover:text-cyan-700 hover:underline">
              contact our advisors
            </button>
            .
          </p>
        </div>

        {/* Middle Ad Banner */}
        <MobileAdBanner page="certification" position="middle" />

        {/* Bottom Ad Banner */}
        <MobileAdBanner page="certification" position="bottom" />
      </main>

      {/* Footer */}
      <footer className="hidden md:block bg-gradient-to-r from-gray-50 to-emerald-50/40 border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center">
                <BrandLogo size="xs" />
              </div>
              <p className="text-gray-600 text-sm">
                Empowering test takers worldwide with comprehensive preparation.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Tests</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">SAT</a></li>
                <li><a href="#" className="hover:text-gray-900">ACT</a></li>
                <li><a href="#" className="hover:text-gray-900">TOEFL</a></li>
                <li><a href="#" className="hover:text-gray-900">IELTS</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Practice Tests</a></li>
                <li><a href="#" className="hover:text-gray-900">Study Guides</a></li>
                <li><a href="#" className="hover:text-gray-900">Test Strategies</a></li>
                <li><a href="#" className="hover:text-gray-900">Score Reports</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Help Center</a></li>
                <li><a href="#" className="hover:text-gray-900">Contact Us</a></li>
                <li><a href="#" className="hover:text-gray-900">Community</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © 2025 AllMyExam. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)}
        onSwitchToSignup={() => {
          setShowLoginModal(false);
          setShowSignupModal(true);
        }}
      />
      
      <SignupModal 
        isOpen={showSignupModal} 
        onClose={() => setShowSignupModal(false)}
        onSwitchToLogin={() => {
          setShowSignupModal(false);
          setShowLoginModal(true);
        }}
      />
    </div>
  );
}