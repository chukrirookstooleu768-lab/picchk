/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Phone, Menu, X, ChevronDown, Award, ShieldCheck, Heart, Sparkles, Flame, User, Globe } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  lang: 'zh' | 'en';
  setLang: (lang: 'zh' | 'en') => void;
}

export default function Header({ currentTab, onTabChange, lang, setLang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: '首頁', engLabel: 'Home' },
    { id: 'about', label: '關於我們', engLabel: 'About Us' },
    { id: 'products', label: '保險產品', engLabel: 'Insurance Products', hasSub: true },
    { id: 'hzmb', label: '港珠澳大橋保險', engLabel: 'HZMB Insurance', highlight: true },
    { id: 'services', label: '客戶服務', engLabel: 'Customer Service' },
    { id: 'contact', label: '聯絡我們', engLabel: 'Contact Us' },
  ];

  const handleNavClick = (tabId: string) => {
    onTabChange(tabId);
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
  };

  return (
    <header className="bg-white shadow-sm border-b border-neutral-100 relative z-40">
      {/* Upper bar: utility & hotlines */}
      <div className="bg-neutral-50 border-b border-neutral-100 text-xs text-neutral-600 font-mono py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-neutral-500">
              <Phone className="w-3.5 h-3.5 text-rose-600" />
              <span>客戶熱線 / 報案電話:</span>
              <strong className="text-neutral-800 hover:text-rose-600 transition">(852) 2517 2333</strong>
            </span>
            <span className="hidden sm:inline text-neutral-300">|</span>
            <span className="hidden sm:inline text-neutral-500">
              辦公時間: 週一至週五 09:00 - 17:45
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-amber-700 bg-amber-50 border border-amber-200/50 px-2 py-0.5 rounded text-[10px] font-sans">
              <Award className="w-3 h-3 text-amber-600" />
              <span>PICC 創立於 1949 年 · 世界500強企業</span>
            </span>

            <div className="flex items-center gap-1.5 border-l border-neutral-200 pl-3">
              <Globe className="w-3.5 h-3.5 text-neutral-400" />
              <button
                id="lang-btn-zh"
                onClick={() => setLang('zh')}
                className={`transition px-1 ${lang === 'zh' ? 'text-rose-600 font-semibold underline underline-offset-4' : 'hover:text-neutral-900'}`}
              >
                繁
              </button>
              <span className="text-neutral-300">/</span>
              <button
                id="lang-btn-en"
                onClick={() => setLang('en')}
                className={`transition px-1 ${lang === 'en' ? 'text-rose-600 font-semibold underline underline-offset-4' : 'hover:text-neutral-900'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Bar logo & navigation */}
      <div className="max-w-7xl mx-auto px-4 py-3 pb-4 md:py-4 flex items-center justify-between">
        {/* LOGO AREA */}
        <div
          id="picc-logo-container"
          className="flex items-center gap-3 cursor-pointer select-none shrink-0"
          onClick={() => handleNavClick('home')}
        >
          {/* Authentic SVG stylized logo based on PICC circle-shield badge design */}
          <div className="relative w-11 h-11 bg-rose-600 rounded-full flex items-center justify-center p-1.5 shadow-sm border border-rose-700">
            <span className="text-white font-extrabold tracking-tighter text-[13px] font-serif leading-none flex flex-col items-center">
              <span>PICC</span>
              <span className="text-[7.5px] -mt-0.5 font-sans font-medium tracking-normal text-amber-300 opacity-90">香港</span>
            </span>
            {/* Custom vector patterns represent China insurance shield */}
            <div className="absolute inset-0.5 border border-amber-400/30 rounded-full pointer-events-none" />
          </div>

          <div className="flex flex-col">
            <h1 className="text-rose-600 font-extrabold tracking-tight text-lg sm:text-xl font-sans flex items-center gap-1">
              {lang === 'zh' ? '中國人民保險（香港）' : 'PICC Hong Kong'}
              <span className="text-[10px] bg-rose-50 text-rose-700 border border-rose-200 font-medium px-1 rounded ml-1 scale-90 origin-left">
                {lang === 'zh' ? '有限公司' : 'LIMITED'}
              </span>
            </h1>
            <p className="text-[9.5px] sm:text-[10.5px] text-neutral-500 font-mono tracking-widest leading-none mt-0.5 font-medium">
              THE PEOPLE'S INSURANCE COMPANY OF CHINA (HONG KONG) LTD.
            </p>
          </div>
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            if (item.hasSub) {
              return (
                <div key={item.id} className="relative">
                  <button
                    id={`nav-dropdown-${item.id}`}
                    onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
                    onMouseEnter={() => setProductsDropdownOpen(true)}
                    className={`flex items-center gap-1 px-3 py-2 text-[14px] font-medium transition rounded-md ${
                      currentTab === 'products' || currentTab === 'products-personal' || currentTab === 'products-corporate'
                        ? 'text-rose-700 bg-rose-50/50 font-semibold'
                        : 'text-neutral-700 hover:text-rose-600 hover:bg-neutral-50'
                    }`}
                  >
                    {lang === 'zh' ? item.label : item.engLabel}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${productsDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {productsDropdownOpen && (
                    <div
                      id="products-dropdown-menu"
                      onMouseLeave={() => setProductsDropdownOpen(false)}
                      className="absolute left-1/2 -translate-x-1/2 mt-1 w-64 bg-white border border-neutral-100 rounded-lg shadow-xl py-2 z-50 animate-fade-in"
                    >
                      <div className="px-3.5 py-1 mb-1 border-b border-neutral-100 pb-2">
                        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block">保險產品分類</span>
                      </div>
                      <button
                        id="drop-personal-btn"
                        onClick={() => handleNavClick('products-personal')}
                        className="w-full text-left px-4 py-2 text-[13.5px] hover:bg-rose-50 hover:text-rose-700 text-neutral-700 font-medium transition flex items-center justify-between"
                      >
                        <span>個人保險 (Personal)</span>
                        <span className="text-[10px] bg-neutral-100 text-neutral-500 px-1.5 py-0.5 rounded">家居/車險/旅遊</span>
                      </button>
                      <button
                        id="drop-corporate-btn"
                        onClick={() => handleNavClick('products-corporate')}
                        className="w-full text-left px-4 py-2 text-[13.5px] hover:bg-rose-50 hover:text-rose-700 text-neutral-700 font-medium transition flex items-center justify-between"
                      >
                        <span>企業商務保險 (Corporate)</span>
                        <span className="text-[10px] bg-neutral-100 text-neutral-500 px-1.5 py-0.5 rounded">火險/全險/責任</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                id={`nav-${item.id}`}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3 py-2 text-[14px] font-medium transition rounded-md ${
                  currentTab === item.id
                    ? 'text-rose-700 bg-rose-50/50 font-bold shadow-sm'
                    : 'text-neutral-700 hover:text-rose-600 hover:bg-neutral-50'
                } ${item.highlight ? 'border border-rose-200 text-rose-600 pl-3 pr-4 flex items-center gap-1.5 hover:border-rose-400 hover:bg-rose-50/30 font-semibold' : ''}`}
              >
                {item.highlight && <span className="absolute -top-1 right-2 w-2 h-2 rounded-full bg-rose-600 animate-ping" />}
                {item.highlight && <span className="absolute -top-1 right-2 w-2 h-2 rounded-full bg-rose-600" />}
                {item.highlight && lang === 'zh' ? '🌉' : ''}
                {lang === 'zh' ? item.label : item.engLabel}
              </button>
            );
          })}
        </nav>

        {/* MOBILE MENU TOGGLE */}
        <button
          id="mobile-hamburger-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-neutral-600 hover:text-rose-600 hover:bg-neutral-50 rounded-lg transition"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="md:hidden border-t border-neutral-100 bg-white p-4 absolute top-full left-0 right-0 shadow-lg z-50 animate-slide-down">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              if (item.hasSub) {
                return (
                  <div key={item.id} className="border-b border-neutral-50 pb-1 pt-1">
                    <div className="text-[11px] font-semibold text-neutral-400 px-3 py-1 uppercase tracking-wider mb-1">
                      {lang === 'zh' ? '保險產品' : 'INSURANCE PRODUCTS'}
                    </div>
                    <button
                      id="mobile-personal-btn"
                      onClick={() => handleNavClick('products-personal')}
                      className="w-full text-left px-5 py-2 text-sm text-neutral-700 hover:bg-rose-50 rounded-md hover:text-rose-600 flex items-center justify-between"
                    >
                      <span>個人及家庭保險</span>
                      <span className="text-[10px] bg-neutral-100 px-1.5 rounded">家居、汽車、旅遊</span>
                    </button>
                    <button
                      id="mobile-corporate-btn"
                      onClick={() => handleNavClick('products-corporate')}
                      className="w-full text-left px-5 py-2 text-sm text-neutral-700 hover:bg-rose-50 rounded-md hover:text-rose-600 flex items-center justify-between"
                    >
                      <span>企業商業大額保險</span>
                      <span className="text-[10px] bg-neutral-100 px-1.5 rounded">火險、全險及機器險</span>
                    </button>
                  </div>
                );
              }

              return (
                <button
                  id={`mobile-nav-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center justify-between font-semibold ${
                    currentTab === item.id
                      ? 'bg-rose-600 text-white font-bold'
                      : 'text-neutral-700 hover:bg-rose-50 hover:text-rose-600 bg-neutral-50/50'
                  }`}
                >
                  <span>{lang === 'zh' ? item.label : item.engLabel}</span>
                  {item.highlight && <span className="bg-rose-900 text-white text-[9px] px-2 py-0.5 rounded-full font-sans tracking-wide">HOT 大橋車險 🌉</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
