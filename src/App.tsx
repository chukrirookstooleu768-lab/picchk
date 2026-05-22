/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, Car, Home, Plane, Building, Flame, Briefcase, 
  HelpCircle, ChevronRight, ChevronLeft, ArrowRight, Download, 
  Users, CheckCircle2, Phone, AlertTriangle, FileText, Info
} from 'lucide-react';

import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import ProductCalculator from './components/ProductCalculator.tsx';
import CustomerServiceHub from './components/CustomerServiceHub.tsx';
import AboutUsPage from './components/AboutUsPage.tsx';

import { INSURANCE_PRODUCTS } from './data.ts';
import { InsuranceCategory, InsuranceProduct } from './types.ts';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [lang, setLang] = useState<'zh' | 'en'>('zh');

  // Home Page Banner Carousel states
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: '追求卓越，溫暖同行',
      engTitle: 'Pursuing Excellence, Walking with Warmth',
      subTitle: '人保香港 — 您的可靠保險夥伴',
      engSubTitle: 'PICC Hong Kong — Your Reliable Insurance Partner',
      desc: '為個人及企業提供全面的保險保障方案',
      engDesc: 'Providing comprehensive insurance protection solutions for individuals and enterprises.',
      badge: '領先中資一般保險品牌',
      buttons: [
        { text: '港珠澳大橋保險', engText: 'HZMB Auto Insurance', tab: 'products-personal', isOrange: true },
        { text: '北上醫無憂跨境醫療險', engText: 'Cross-Border Medical Care', tab: 'products-personal', isOrange: false }
      ],
      bgImage: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=2076&auto=format&fit=crop',
    },
    {
      title: '「卓越家居」· 全家溫暖伴',
      engTitle: 'Excellence Home Combined Protection',
      subTitle: '承保颱風、火災及全屋水管爆裂外物',
      engSubTitle: 'Fulfilling comprehensive household safety',
      desc: '特設高額公眾家庭責任，每天只需低至港幣二元。',
      engDesc: 'Fulfilling comprehensive household safety, temporary accommodation and family liabilities from HKD 2/day.',
      badge: '香港家庭熱推保障',
      buttons: [
        { text: '立即試算家居保障額', engText: 'Estimate Home Premium', tab: 'products-personal', isOrange: true }
      ],
      bgImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop',
    }
  ];

  // News announcement details popup state
  const [announcementPopup, setAnnouncementPopup] = useState<null | { title: string, content: string }>(null);

  // Auto carousel slide transition effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const handleSlideChange = (dir: 'next' | 'prev') => {
    if (dir === 'next') {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    } else {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    }
  };

  // Helper selectors for products list filter
  const personalProducts = INSURANCE_PRODUCTS.filter(p => p.category === InsuranceCategory.PERSONAL);
  const corporateProducts = INSURANCE_PRODUCTS.filter(p => p.category === InsuranceCategory.CORPORATE);

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-800 font-sans selection:bg-rose-600 selection:text-white">
      {/* 2. CORPORATE HEADER */}
      <Header 
        currentTab={currentTab} 
        onTabChange={setCurrentTab} 
        lang={lang} 
        setLang={setLang} 
      />

      {/* 3. MAIN TAB ROUTED PAGES */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* ================ HOME TAB ================ */}
          {currentTab === 'home' && (
            <motion.div
              id="home-tab-view"
              key="home"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="space-y-12 pb-16"
            >
              {/* Carousel Hero Slider */}
              <div className="relative h-[28rem] sm:h-[32rem] bg-neutral-950 overflow-hidden select-none">
                <div className="absolute inset-0 z-0">
                  {slides[currentSlide].bgImage ? (
                    <>
                      <img
                        src={slides[currentSlide].bgImage}
                        alt="Hero mountain background"
                        className="w-full h-full object-cover select-none pointer-events-none transition-all duration-1000 scale-102"
                        referrerPolicy="no-referrer"
                      />
                      {/* Dark blue tint gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-900/40 mix-blend-multiply" />
                      <div className="absolute inset-0 bg-slate-950/30" />
                    </>
                  ) : (
                    <div className="w-full h-full bg-slate-900" />
                  )}
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center animate-fade-in">
                  <div className="max-w-2xl space-y-3 sm:space-y-4 text-white">
                    <span className="inline-block bg-rose-600/30 border border-rose-500/40 text-[9px] sm:text-[10px] font-bold text-rose-300 px-2.5 py-0.5 sm:py-1 rounded-full uppercase tracking-wider font-sans">
                      {slides[currentSlide].badge}
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-sans leading-none animate-slide-up">
                      {lang === 'zh' ? slides[currentSlide].title : slides[currentSlide].engTitle}
                    </h2>
                    {slides[currentSlide].subTitle && (
                      <p className="text-lg sm:text-2xl font-bold text-neutral-100 tracking-wide font-sans pt-1">
                        {lang === 'zh' ? slides[currentSlide].subTitle : slides[currentSlide].engSubTitle}
                      </p>
                    )}
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans font-medium max-w-xl pb-2">
                      {lang === 'zh' ? slides[currentSlide].desc : slides[currentSlide].engDesc}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      {slides[currentSlide].buttons.map((btn, bIdx) => (
                        <button
                          key={bIdx}
                          id={`banner-btn-${bIdx}`}
                          onClick={() => setCurrentTab(btn.tab)}
                          className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                            btn.isOrange
                              ? 'bg-[#e04300] hover:bg-[#c83a00] text-white hover:shadow-md'
                              : 'bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/45 backdrop-blur-sm'
                          }`}
                        >
                          <span>{lang === 'zh' ? btn.text : btn.engText}</span>
                          <ChevronRight className="w-4 h-4 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Left/Right click controls (Hidden on mobile to keep typography clean) */}
                <button
                  id="slide-prev-btn"
                  onClick={() => handleSlideChange('prev')}
                  className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-neutral-900/40 hover:bg-rose-600/60 text-white border border-white/10 transition z-20 cursor-pointer"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  id="slide-next-btn"
                  onClick={() => handleSlideChange('next')}
                  className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-neutral-900/40 hover:bg-rose-600/60 text-white border border-white/10 transition z-20 cursor-pointer"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Dot slider indicators */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                  {slides.map((_, idx) => (
                    <button
                      id={`slide-dot-${idx}`}
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${currentSlide === idx ? 'bg-rose-600 w-6' : 'bg-white/40'}`}
                      aria-label={`Slide indicator ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Core Portals Section (2-Column Grid) */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 -mt-8 md:-mt-16 relative z-20">
                  
                  {/* Portal 1: Personal */}
                  <div
                    id="portal-card-personal"
                    onClick={() => setCurrentTab('products-personal')}
                    className="bg-white border border-neutral-150 p-5 sm:p-6 rounded-2xl shadow-md hover:shadow-xl hover:border-rose-450 transition-all cursor-pointer flex flex-col justify-between group h-auto min-h-[13rem] md:h-64"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 group-hover:scale-110 transition-transform">
                        <Home className="w-5 h-5 shrink-0" />
                      </div>
                      <h3 className="font-extrabold text-neutral-800 text-sm">個人及家庭保險 (Personal)</h3>
                      <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                        保障包括卓越家居、專業私家商用車、全球伴海外旅遊保險等。全方位貼心護照，網上估價即可預約投保手續。
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-rose-600 flex items-center gap-1 group-hover:gap-2 transition-all mt-4 md:mt-0">
                      <span>查閱各險種保障</span> <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Portal 2: Corporate */}
                  <div
                    id="portal-card-corporate"
                    onClick={() => setCurrentTab('products-corporate')}
                    className="bg-white border border-neutral-150 p-5 sm:p-6 rounded-2xl shadow-md hover:shadow-xl hover:border-rose-450 transition-all cursor-pointer flex flex-col justify-between group h-auto min-h-[13rem] md:h-64"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 group-hover:scale-110 transition-transform">
                        <Building className="w-5 h-5 shrink-0" />
                      </div>
                      <h3 className="font-extrabold text-neutral-800 text-sm">商業及大額企業保險 (Corporate)</h3>
                      <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                        針對寫字樓、租舖、工廠機械運轉，提供大額火險、財產一切險、固定支出中斷利潤險等核心屏障，企業遮風避雨。
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-rose-600 flex items-center gap-1 group-hover:gap-2 transition-all mt-4 md:mt-0">
                      <span>企業詢問直通車</span> <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>

                </div>
              </div>

              {/* Highlights & News list segment */}
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* News Area (lg: Span 8) */}
                <div className="lg:col-span-8 bg-neutral-50 border border-neutral-100 p-6 rounded-2xl space-y-5">
                  <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider border-l-2 border-rose-600 pl-2">
                    📢 重要新聞及公規澄清公告
                  </h3>

                  <div className="divide-y divide-neutral-200">
                    {[
                      {
                        title: '澄清聲明 - 防範偽冒人保香港官方網站與詐騙短訊提示',
                        date: '2026-05-18',
                        content: '本公司鄭重聲明，中國人民保險（香港）有限公司唯一的香港認可域名為 picchk.net 和 picchk.com。近日有不合規的微信公眾號及偽冒域名企圖獲取用戶電話、車牌等信息，我司已向香港保監局及香港警務處通報，請廣大市民切勿受騙輕信。',
                      },
                      {
                        title: '全新智能核心保險估值與線上服務門戶全新發佈',
                        date: '2026-05-10',
                        content: '人保香港隆重推出的全新線上估值服務。市民可在個人及家庭保險頁面使用多維智能估算引擎，快速比對家居、汽車及海外出行等多種保障，幾步快速生成合規方案登記，體驗數智化保險卓越便利。',
                      },
                      {
                        title: '中國人民保險(香港)榮獲「深港跨境金融對接服務」卓越中資名錄',
                        date: '2026-04-25',
                        content: '在香港中資特別金融論壇中，我司因提供靈活高保額跨境商業大額火險 and 利潤險，助力中資在亞太及香港總部平穩度過各類自然災害，榮膺深港一體化卓越服務大獎。深表多謝廣大企業伴。',
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="py-3.5 flex items-start gap-4 flex-wrap sm:flex-nowrap">
                        <span className="text-xs font-mono font-semibold text-neutral-400 pt-0.5 shrink-0 w-24">({item.date})</span>
                        <div className="space-y-1">
                          <button
                            id={`news-link-${idx}`}
                            onClick={() => setAnnouncementPopup({ title: item.title, content: item.content })}
                            className="text-left font-bold text-neutral-800 text-xs sm:text-[13px] hover:text-rose-650 hover:underline transition"
                          >
                            {item.title}
                          </button>
                          <p className="text-[11px] text-neutral-500 font-sans line-clamp-2 leading-relaxed">
                            {item.content}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Slogan details Area (lg: Span 4) */}
                <div className="lg:col-span-4 border border-rose-100 bg-rose-50/10 rounded-2xl p-6 space-y-5">
                  <div className="flex items-center gap-1.5 border-b border-rose-100 pb-3">
                    <ShieldCheck className="w-5 h-5 text-rose-600 shrink-0" />
                    <span className="font-extrabold text-[13.5px] text-neutral-800">
                      人保精神 · 追求卓越
                    </span>
                  </div>

                  <p className="text-xs text-neutral-500 leading-relaxed font-sans font-medium">
                     中國人民保險集團創自1949年，作爲新中國保險業的「長子」，歷經數十年風雨磨礪，財務資質高增長，資本實力宏大。
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="bg-rose-100 text-rose-700 font-bold text-[11px] px-2 py-0.5 rounded-md shrink-0 w-12 text-center select-none font-sans">
                        求實
                      </span>
                      <p className="text-xs text-neutral-600 leading-relaxed font-sans pt-0.5 font-medium">
                        實事求是，以真誠賠款、透明條款化解企業行車疑慮。
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="bg-rose-100 text-rose-700 font-bold text-[11px] px-2 py-0.5 rounded-md shrink-0 w-12 text-center select-none font-sans">
                        誠信
                      </span>
                      <p className="text-xs text-neutral-600 leading-relaxed font-sans pt-0.5 font-medium">
                        人保誠信如一，遵守兩地保險條例法規，防範假冒與欺詐。
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="bg-rose-100 text-rose-700 font-bold text-[11px] px-2 py-0.5 rounded-md shrink-0 w-12 text-center select-none font-sans">
                        創研
                      </span>
                      <p className="text-xs text-neutral-600 leading-relaxed font-sans pt-0.5 font-medium">
                        率先研發推出全新智能保費估值引擎，便利本地客戶自選保障。
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* ================ ABOUT US TAB ================ */}
          {currentTab === 'about' && (
            <div className="max-w-7xl mx-auto px-6 py-12">
              <AboutUsPage />
            </div>
          )}

          {/* ================ PERSONAL PRODUCTS TAB ================ */}
          {currentTab === 'products-personal' && (
            <motion.div
              id="personal-products-view"
              key="products-personal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-6 py-12 space-y-12"
            >
              <div className="text-center space-y-2">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-800 tracking-tight font-sans">
                  核心個人及家庭綜合保險方案
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 max-w-xl mx-auto leading-relaxed">
                  提供包括卓越家居財物责任、車輛全險與第三者險、旅遊保險等貼近香港居民日常需要的精選險種。
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {personalProducts.map((p) => (
                  <div
                    id={`product-card-${p.id}`}
                    key={p.id}
                    className="border border-neutral-150 rounded-2xl bg-white shadow-sm overflow-hidden flex flex-col justify-between"
                  >
                    <div className="p-6 space-y-4">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[10px] bg-rose-50 border border-rose-100 text-rose-700 py-0.5 px-2.5 rounded font-bold uppercase tracking-wider font-sans">
                          個人綜合險
                        </span>
                        <span className="text-xs text-rose-600 font-mono font-bold">
                          HK$ {p.basePremium} 起 / 年
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-extrabold text-neutral-900 text-[14.5px] leading-tight">
                          {p.name}
                        </h3>
                        <p className="text-[9.5px] text-neutral-400 font-mono">
                          {p.englishName}
                        </p>
                      </div>

                      <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                        {p.shortDescription}
                      </p>

                      <div className="pt-2 border-t border-neutral-100 space-y-2">
                        <span className="text-[10.5px] font-bold text-neutral-500 block uppercase tracking-wider">🌟 核心保障權益:</span>
                        {p.features.slice(0, 3).map((f, i) => (
                          <div key={i} className="flex gap-2 text-xs text-neutral-600 leading-snug">
                            <span className="text-rose-600 font-bold">•</span>
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 bg-neutral-50 border-t border-neutral-150">
                      <ProductCalculator product={p} lang={lang} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ================ CORPORATE PRODUCTS TAB ================ */}
          {currentTab === 'products-corporate' && (
            <motion.div
              id="corporate-products-view"
              key="products-corporate"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-6 py-12 space-y-12"
            >
              <div className="text-center space-y-2">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-800 tracking-tight font-sans">
                  企業商務財產安全大額險方案
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 max-w-xl mx-auto leading-relaxed">
                  提供包括寫字樓火險、財產一切全險、營業中斷利潤險、機器故障以及櫃台庫存現金等全面企業守護屏障，保證穩健經營。
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {corporateProducts.map((p) => (
                  <div
                    id={`corp-card-${p.id}`}
                    key={p.id}
                    className="border border-neutral-150 rounded-2xl bg-white shadow-sm overflow-hidden flex flex-col md:flex-row justify-between"
                  >
                    <div className="p-6 md:p-8 flex-1 space-y-4">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[10px] bg-neutral-900 text-amber-500 py-0.5 px-2.5 rounded font-bold uppercase tracking-wider font-sans">
                          企業大額保障
                        </span>
                        <span className="text-xs text-rose-600 font-mono font-bold">
                          HK$ {p.basePremium} 起 / 年
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-extrabold text-neutral-900 text-base leading-tight">
                          {p.name}
                        </h3>
                        <p className="text-[9.5px] text-neutral-400 font-mono">
                          {p.englishName}
                        </p>
                      </div>

                      <p className="text-xs text-neutral-500 leading-relaxed font-sans font-medium">
                        {p.detailedDescription}
                      </p>

                      <div className="space-y-2 pt-2 border-t border-neutral-100">
                        <span className="text-[10.5px] font-bold text-neutral-400 block uppercase tracking-wider">🌟 核心承保權益明細:</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-600">
                          {p.features.map((f, i) => (
                            <div key={i} className="flex gap-2 leading-snug">
                              <span className="text-rose-600 font-bold">•</span>
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 md:p-8 bg-neutral-50 md:w-80 shrink-0 border-t md:border-t-0 md:border-l border-neutral-150 flex flex-col justify-between">
                      <div className="space-y-3 text-center md:text-left">
                        <span className="text-[10.5px] font-bold text-neutral-400 block uppercase tracking-wider">承保最高責任保額：</span>
                        <span className="font-bold text-neutral-800 text-xs sm:text-sm block leading-snug border-b border-neutral-200 pb-2">
                          {p.coverageLimit}
                        </span>
                        <p className="text-[10.5px] leading-relaxed text-neutral-500">
                          大額企業商業險保費受物理現場裝修、機電防火設備等多要素影響。此報價為符合銀行放款之大廈起保基本價。
                        </p>
                      </div>

                      <button
                        id={`corp-btn-contact-${p.id}`}
                        onClick={() => {
                          alert('感謝關注！您的企業投保意願登記已成功接收，請保留此產品條例參考。');
                        }}
                        className="w-full mt-4 bg-neutral-900 hover:bg-rose-600 text-white font-semibold text-xs py-2 px-4 rounded transition flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>登記投保意向</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ================ SERVICES / CLAIMS HUB TAB ================ */}
          {currentTab === 'services' && (
            <div className="max-w-7xl mx-auto px-6 py-12">
              <CustomerServiceHub />
            </div>
          )}

        </AnimatePresence>
      </main>

      {/* 4. MODAL POPUP FOR DETAILED NEWS AND ANNOUNCEMENTS */}
      {announcementPopup && (
        <div id="announcement-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm select-text">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white border border-neutral-200 shadow-2xl rounded-2xl max-w-lg w-full overflow-hidden"
          >
            <div className="bg-rose-600 text-white p-5">
              <h4 className="font-extrabold text-sm sm:text-base leading-tight">
                {announcementPopup.title}
              </h4>
            </div>
            <div className="p-6 space-y-4 max-h-[24rem] overflow-y-auto">
              <p className="text-xs leading-relaxed text-neutral-600 font-sans whitespace-pre-line font-medium">
                {announcementPopup.content}
              </p>
            </div>
            <div className="bg-neutral-50 p-4 border-t border-neutral-100 flex justify-end">
              <button
                id="close-news-modal-btn"
                onClick={() => setAnnouncementPopup(null)}
                className="bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold py-1.5 px-5 rounded transition cursor-pointer"
              >
                已閱閉
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* 6. CORPORATE FOOTER */}
      <Footer onTabChange={setCurrentTab} lang={lang} />
    </div>
  );
}
