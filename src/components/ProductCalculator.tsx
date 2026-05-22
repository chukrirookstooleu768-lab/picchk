/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Shield, Sparkles, HelpCircle, Coins, ArrowRight, CheckCircle2, FileText, UserCheck, AlertCircle } from 'lucide-react';
import { InsuranceProduct } from '../types.ts';

interface ProductCalculatorProps {
  product: InsuranceProduct;
  lang: 'zh' | 'en';
}

export default function ProductCalculator({ product, lang }: ProductCalculatorProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState({
    // Home variables
    homeType: 'PRIVATE', // PRIVATE, HOS (居屋), PUBLIC (公屋)
    homeArea: 500, // sq ft
    isOwner: true,
    // Travel variables
    travelRegion: 'ASIA', // ASIA, GLOBAL
    travelDays: 5,
    travelPeople: 1, // 1 to 5
    // Motor variables
    motorModel: 'Sedan',
    motorEngineCc: 1500,
    motorDriverAge: 35,
    motorNcb: 60, // 0, 10, 20, 30, 40, 50, 60
    motorPlan: 'THIRD_PARTY', // THIRD_PARTY, COMPREHENSIVE
  });

  const [calculationResult, setCalculationResult] = useState<number | null>(null);

  const handleCalculate = () => {
    let premium = product.basePremium;

    if (product.id === 'home') {
      const areaFactor = formData.homeArea / 500;
      let typeMultiplier = 1.0;
      if (formData.homeType === 'HOS') typeMultiplier = 0.85;
      if (formData.homeType === 'PUBLIC') typeMultiplier = 0.7;
      let ownershipFactor = formData.isOwner ? 1.0 : 0.85; // Landlord is 1.0, Tenant is 0.85
      premium = Math.round(product.basePremium * areaFactor * typeMultiplier * ownershipFactor);
    } else if (product.id === 'travel') {
      const dayFactor = formData.travelDays <= 3 ? 1.0 : 1.0 + (formData.travelDays - 3) * 0.15;
      const regionFactor = formData.travelRegion === 'GLOBAL' ? 1.4 : 1.0;
      premium = Math.round(product.basePremium * dayFactor * regionFactor * formData.travelPeople);
    } else if (product.id === 'motor') {
      let planFactor = formData.motorPlan === 'COMPREHENSIVE' ? 3.5 : 1.0;
      let ccFactor = formData.motorEngineCc < 1500 ? 0.9 : formData.motorEngineCc < 2500 ? 1.2 : 1.6;
      let ageFactor = formData.motorDriverAge < 25 ? 1.8 : formData.motorDriverAge < 30 ? 1.2 : 1.0;
      let ncbFactor = (100 - formData.motorNcb) / 100;

      premium = Math.round(product.basePremium * planFactor * ccFactor * ageFactor * ncbFactor);
      if (premium < 980) premium = 980; // Minimum regulatory quote threshold
    }

    setCalculationResult(premium);
    setStep(2);
  };

  const resetForm = () => {
    setStep(1);
    setCalculationResult(null);
  };

  return (
    <div className="bg-neutral-50 border border-neutral-100 p-5 rounded-xl shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1 rounded bg-rose-50 border border-rose-100">
          <Coins className="w-5 h-5 text-rose-600 animate-pulse" />
        </div>
        <h3 className="text-[14.5px] font-bold text-neutral-800">
          {lang === 'zh' ? `《${product.name}》快捷保費估算器` : `${product.englishName} Quote Calculator`}
        </h3>
      </div>

      {step === 1 ? (
        <div className="space-y-4">
          {/* HOME PRODUCT QUESTIONS */}
          {product.id === 'home' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-500 mb-1.5">住宅住宅物業類型</label>
                <select
                  id="calc-home-type"
                  value={formData.homeType}
                  onChange={(e) => setFormData({ ...formData, homeType: e.target.value })}
                  className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
                >
                  <option value="PRIVATE">私人屋苑 / 獨立屋 (Private)</option>
                  <option value="HOS">居者有其屋計劃屋苑 (HOS)</option>
                  <option value="PUBLIC">公共房屋大廈 (Public Housing)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-500 mb-1.5">實用建築面積 (平方呎)</label>
                <input
                  id="calc-home-area"
                  type="number"
                  value={formData.homeArea}
                  onChange={(e) => setFormData({ ...formData, homeArea: Number(e.target.value) })}
                  className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
                  min="100"
                  max="5000"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-neutral-500 mb-1.5">您的住戶身份</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-700 cursor-pointer">
                    <input
                      id="calc-home-status-owner"
                      type="radio"
                      checked={formData.isOwner === true}
                      onChange={() => setFormData({ ...formData, isOwner: true })}
                      className="accent-rose-600"
                    />
                    <span>業主及自住 (Owner)</span>
                  </label>
                  <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-700 cursor-pointer">
                    <input
                      id="calc-home-status-tenant"
                      type="radio"
                      checked={formData.isOwner === false}
                      onChange={() => setFormData({ ...formData, isOwner: false })}
                      className="accent-rose-600"
                    />
                    <span>租客及借用人 (Tenant)</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* TRAVEL PRODUCT QUESTIONS */}
          {product.id === 'travel' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-500 mb-1.5">旅遊目的地國家地區</label>
                <select
                  id="calc-travel-region"
                  value={formData.travelRegion}
                  onChange={(e) => setFormData({ ...formData, travelRegion: e.target.value })}
                  className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
                >
                  <option value="ASIA">亞洲地區 (包括中日韓、東南亞、臺灣及澳門)</option>
                  <option value="GLOBAL">全球地區 (包括歐洲、美洲及全球地方)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-500 mb-1.5">單次出行天數 (Days)</label>
                <input
                  id="calc-travel-days"
                  type="number"
                  value={formData.travelDays}
                  onChange={(e) => setFormData({ ...formData, travelDays: Number(e.target.value) })}
                  className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
                  min="1"
                  max="180"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-neutral-500 mb-1.5">投保受保人人數</label>
                <input
                  id="calc-travel-people"
                  type="range"
                  min="1"
                  max="5"
                  value={formData.travelPeople}
                  onChange={(e) => setFormData({ ...formData, travelPeople: Number(e.target.value) })}
                  className="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                />
                <div className="flex justify-between text-[11px] text-neutral-500 font-mono font-semibold mt-1">
                  <span>1 人 (個人)</span>
                  <span>2 人</span>
                  <span>3 人</span>
                  <span>4 人</span>
                  <span>5 人 (家庭上限)</span>
                </div>
              </div>
            </div>
          )}

          {/* MOTOR PRODUCT QUESTIONS */}
          {product.id === 'motor' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-500 mb-1.5">車輛險種方案</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-700 cursor-pointer">
                    <input
                      id="calc-motor-plan-third"
                      type="radio"
                      checked={formData.motorPlan === 'THIRD_PARTY'}
                      onChange={() => setFormData({ ...formData, motorPlan: 'THIRD_PARTY' })}
                      className="accent-rose-600"
                    />
                    <span>第三者責任保險</span>
                  </label>
                  <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-700 cursor-pointer">
                    <input
                      id="calc-motor-plan-comp"
                      type="radio"
                      checked={formData.motorPlan === 'COMPREHENSIVE'}
                      onChange={() => setFormData({ ...formData, motorPlan: 'COMPREHENSIVE' })}
                      className="accent-rose-600"
                    />
                    <span>綜合汽車全險 (包括車損)</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-500 mb-1.5">引擎汽缸容量 (Engine CC)</label>
                <select
                  id="calc-motor-engine-cc"
                  value={formData.motorEngineCc}
                  onChange={(e) => setFormData({ ...formData, motorEngineCc: Number(e.target.value) })}
                  className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
                >
                  <option value="1300">1,499cc 或以下</option>
                  <option value="1800">1,500cc 至 2,499cc</option>
                  <option value="3000">2,500cc 或以上 (包括大容量Tesla等電動車)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-500 mb-1.5">最主要司機年齡</label>
                <input
                  id="calc-motor-driver-age"
                  type="number"
                  value={formData.motorDriverAge}
                  onChange={(e) => setFormData({ ...formData, motorDriverAge: Number(e.target.value) })}
                  className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
                  min="18"
                  max="100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-500 mb-1.5">無索償保費折扣百分比 (NCB %)</label>
                <select
                  id="calc-motor-ncb"
                  value={formData.motorNcb}
                  onChange={(e) => setFormData({ ...formData, motorNcb: Number(e.target.value) })}
                  className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
                >
                  <option value="0">0% (無折購 / 新牌司機)</option>
                  <option value="10">10%</option>
                  <option value="20">20%</option>
                  <option value="30">30%</option>
                  <option value="40">40% / 1年續保</option>
                  <option value="50">50%</option>
                  <option value="60">60% (五年無索償最高優惠)</option>
                </select>
              </div>
            </div>
          )}

          {/* SUBMIT CALCULATION BUTTON */}
          <button
            id="estimate-premium-btn"
            onClick={handleCalculate}
            className="w-full mt-2 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white font-semibold text-sm py-2 px-4 rounded shadow-sm hover:shadow transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>立即計算預估保費</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        /* STEP 2: SUMMARY QUOTE RESULTS */
        <div className="bg-white border border-neutral-150 p-6 rounded-lg text-center animate-fade-in">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
          <p className="text-xs text-neutral-400 font-medium uppercase tracking-wider mb-0.5">人保香港 智能報價引擎</p>
          <h4 className="text-[13.5px] font-bold text-neutral-800">您所得的即時初步估值保費:</h4>

          <div className="my-4 bg-rose-50/50 rounded-xl p-4 border border-rose-100 max-w-xs mx-auto">
            <span className="text-rose-600 text-3xl font-mono font-extrabold flex items-baseline justify-center">
              <span className="text-sm font-sans font-bold mr-1">HK$</span>
              {calculationResult}
              <span className="text-[11px] font-sans font-medium text-neutral-400 ml-1.5">起 / 年</span>
            </span>
            <p className="text-[10.5px] text-neutral-500 mt-1 font-sans">（保費已包含香港保監局收取之保源徵費）</p>
          </div>

          <div className="text-left bg-neutral-50 p-3.5 rounded-lg text-xs leading-relaxed text-neutral-500 max-w-md mx-auto mb-5 space-y-1.5 border border-dashed border-neutral-200">
            <span className="font-bold text-neutral-700 block text-[11px] uppercase tracking-wider">🔒 您享有的尊貴核心權益：</span>
            <span className="flex items-start gap-1">
              <span className="text-rose-600 font-bold">•</span>
              <span>獲取 24小時緊急事故及全方位法律公眾責任索賠承保聲明。</span>
            </span>
            <span className="flex items-start gap-1">
              <span className="text-rose-600 font-bold">•</span>
              <span>網上付款通道立即享受專屬折扣 <strong>20% 豁免</strong>（經正式代理確認後）。</span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
            <button
              id="calc-reset-btn"
              onClick={resetForm}
              className="px-4 py-2 border border-neutral-250 text-neutral-600 hover:bg-neutral-50 transition rounded text-xs font-semibold font-sans cursor-pointer"
            >
              重新配置
            </button>
            <button
              id="calc-contact-agent-btn"
              onClick={() => {
                alert('感謝投保預選！人保香港代理專員將在 1 個工作日內向您的聯絡電郵發送正式承保文件及付款連結。');
              }}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded text-xs transition flex items-center justify-center gap-1 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>聯絡代理出單</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
