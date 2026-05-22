/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, BookOpen, ShieldCheck, TrendingUp, Sparkles, Building, Briefcase } from 'lucide-react';
import { COMPANY_PROFILE } from '../data.ts';

export default function AboutUsPage() {
  return (
    <div className="space-y-10 animate-fade-in max-w-5xl mx-auto">
      {/* Group Heritage Hero section */}
      <div className="text-center space-y-3 pb-4">
        <span className="inline-flex items-center gap-1 text-[11px] bg-neutral-950 text-amber-500 font-sans tracking-wide px-3 py-1 rounded-full border border-neutral-800">
          <Sparkles className="w-3.5 h-3.5" />
          成立七十餘載 · 中資境內外戰略雙輪驅動
        </span>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-neutral-800 tracking-tight font-sans">
          中國人民保險（香港）有限公司
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl mx-auto leading-relaxed">
          作為香港一般一般保險市場的穩健力量，發揮中資保險主力軍與一帶一路防衛柱石作用，為兩地和亞太客戶穩步經營發揮重要的保障補償。
        </p>
      </div>

      {/* Grid: Group Heritage vs HK operation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div id="about-heritage-card" className="border border-neutral-150 p-6 md:p-8 rounded-2xl bg-white shadow-sm space-y-4">
          <div className="w-10 h-10 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
            <Building className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-neutral-800 text-base">集團宏偉歷史與根基 (Group History)</h3>
          <p className="text-xs text-neutral-500 leading-relaxed font-sans font-medium">
            {COMPANY_PROFILE.heritage}
          </p>
          <div className="text-[11px] font-mono text-neutral-450 bg-neutral-50 p-3 rounded-lg border border-neutral-100 space-y-1">
            <strong>📊 集onet全球排位與實力指標：</strong>
            <p>• 財富雜誌世界 500 強常年位列 120 前後位次。</p>
            <p>• 承保客戶量累算覆蓋數億人口與成千上萬大額企業。</p>
          </div>
        </div>

        <div id="about-hk-card" className="border border-neutral-150 p-6 md:p-8 rounded-2xl bg-white shadow-sm space-y-4">
          <div className="w-10 h-10 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-neutral-800 text-base">人保香港戰略定位 (PICC Hong Kong)</h3>
          <p className="text-xs text-neutral-500 leading-relaxed font-sans font-medium">
            {COMPANY_PROFILE.hkProfile}
          </p>
          <div className="text-[10.5px] text-rose-800 bg-rose-50/50 p-3 rounded-lg border border-rose-100 space-y-1">
            <strong>🌉 港珠澳雙向一體化主力：</strong>
            <p>配合「港車北上」和「一帶一路」倡議，創新提供一單多用的等效先認跨境大橋車險，解決兩地不同車主之行車風險隔離。</p>
          </div>
        </div>
      </div>

      {/* Slogan values section */}
      <div className="border border-neutral-150 rounded-2xl p-6 md:p-10 bg-neutral-900 text-white space-y-6 relative overflow-hidden">
        <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-[radial-gradient(ellipse_at_center,rgba(194,26,26,0.2),rgba(0,0,0,0))] rounded-full" />
        
        <div className="text-center space-y-2">
          <span className="text-[10px] text-amber-400 font-mono font-bold uppercase tracking-widest block">經營指導原則</span>
          <h3 className="text-lg md:text-xl font-extrabold font-sans">
            求實、誠信、拼搏、創新 (PICC Spirit)
          </h3>
          <p className="text-xs text-neutral-400 max-w-xl mx-auto leading-relaxed">
            人保香港團隊始終秉持這八字方針，走好每一格樓梯，做好每一單核保，讓市民、企業、投資者倍感溫暖、安全與堅定。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {COMPANY_PROFILE.values.map((val, idx) => (
            <div key={idx} className="bg-neutral-950 p-5 rounded-xl border border-neutral-850 hover:border-rose-600/50 transition">
              <h4 className="font-bold text-rose-400 text-sm mb-2">{val.title}</h4>
              <p className="text-[11.5px] text-neutral-400 leading-relaxed font-sans">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* HKIA Compliance / Financial Indicator Section */}
      <div className="border border-neutral-150 p-6 md:p-8 rounded-2xl bg-white shadow-sm flex flex-col md:flex-row gap-6 items-center">
        <div className="w-16 h-16 rounded-full bg-rose-50 shrink-0 flex items-center justify-center text-rose-650 border border-rose-100">
          <TrendingUp className="w-8 h-8 shrink-0" />
        </div>
        <div className="space-y-2 flex-1">
          <h3 className="font-extrabold text-neutral-800 text-[14.5px]">財務穩健評級與合規宣告</h3>
          <p className="text-xs text-neutral-500 leading-relaxed font-sans">
            {COMPANY_PROFILE.management} 人保香港始終恪守香港保監局（IA）有關《保險業條例》中有關「風險資本限額制度」（RBC）之頂級資本適足率規限。我們的流動性及各個一般險種理賠儲備金比例長期維持在 200% 以上的比率，保障發生大額颶風或商事索償時，履行合約應給付義務安如磐石。
          </p>
        </div>
      </div>
    </div>
  );
}
