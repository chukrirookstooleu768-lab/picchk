/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Shield, MapPin, Car, HelpCircle, AlertCircle, Calendar, ArrowRight, Save, Receipt, CheckSquare, Sparkles } from 'lucide-react';

interface HZMBCalculatorProps {
  lang: 'zh' | 'en';
}

export default function HZMBCalculator({ lang }: HZMBCalculatorProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form states
  const [routeType, setRouteType] = useState<'HK_TO_GD' | 'GD_TO_HK'>('HK_TO_GD');
  const [carPlate, setCarPlate] = useState('HK-');
  const [carBrand, setCarBrand] = useState('Tesla Model Y');
  const [engineCc, setEngineCc] = useState('ELECTRIC'); // UNDER_1500, 1500_2500, OVER_2500, ELECTRIC
  const [driverAge, setDriverAge] = useState(38);
  const [ncb, setNcb] = useState(60); // 0, 10, 20, 30, 40, 50, 60
  const [hasCommercial, setHasCommercial] = useState(true);
  const [commercialLimit, setCommercialLimit] = useState(2000000); // 1M, 2M, 3M, 5M, 10M CNY
  const [hasMacaoExtension, setHasMacaoExtension] = useState(false);
  
  // Results
  const [quoteOutput, setQuoteOutput] = useState({
    compulsoryPremium: 950, //交強險 (CNY)
    commercialPremium: 820, //商業險 (CNY)
    macaoPremium: 0,
    hkFee: 0,
    totalCny: 1770,
    totalHkd: 1947,
  });

  const runCalculation = () => {
    //交強險 standard base rate is roughly 950 CNY for 6-seat or less private cars.
    const baseCompulsory = 950;
    
    //商業三者險 calculation based on limit and NCB
    let baseCommercial = 0;
    if (commercialLimit === 1000000) baseCommercial = 750;
    else if (commercialLimit === 2000000) baseCommercial = 980;
    else if (commercialLimit === 3000000) baseCommercial = 1250;
    else if (commercialLimit === 5000000) baseCommercial = 1600;
    else if (commercialLimit === 10000000) baseCommercial = 2200;

    // Apply NCB reduction
    const ncbFactor = (100 - ncb) / 100;
    let finalCommercial = Math.round(baseCommercial * ncbFactor);

    // If driver is under-age or super senior, add a small multiplier
    if (driverAge < 25 || driverAge > 70) {
      finalCommercial = Math.round(finalCommercial * 1.5);
    }

    // Engine type factor
    if (engineCc === 'OVER_2500' || engineCc === 'ELECTRIC') {
      finalCommercial = Math.round(finalCommercial * 1.25);
    }

    // Macao extension
    const macaoAddition = hasMacaoExtension ? 480 : 0;

    const totalCny = baseCompulsory + (hasCommercial ? finalCommercial : 0) + macaoAddition;
    // 1 CNY = 1.10 HKD average rate
    const totalHkd = Math.round(totalCny * 1.1);

    setQuoteOutput({
      compulsoryPremium: baseCompulsory,
      commercialPremium: hasCommercial ? finalCommercial : 0,
      macaoPremium: macaoAddition,
      hkFee: routeType === 'GD_TO_HK' ? 1200 : 0, // Southbound HK Compulsory TPL
      totalCny,
      totalHkd: totalHkd + (routeType === 'GD_TO_HK' ? 1200 : 0),
    });

    setStep(3);
  };

  return (
    <div id="hzmb-portal-box" className="bg-white border border-neutral-150 rounded-2xl shadow-md overflow-hidden animate-fade-in max-w-4xl mx-auto">
      {/* Decorative Banner Header */}
      <div className="bg-gradient-to-r from-neutral-900 to-rose-955 p-6 md:p-8 text-white relative">
        <div className="absolute top-0 right-0 w-48 h-full bg-[linear-gradient(135deg,rgba(194,26,26,0.15),rgba(0,0,0,0))] pointer-events-none" />
        <span className="inline-flex items-center gap-1.5 bg-rose-600/30 border border-rose-500/40 px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-rose-200 mb-3 font-sans">
          <Sparkles className="w-3.5 h-3.5 text-rose-300" />
          雙向一體化 · 大灣區指定保障
        </span>
        <h2 className="text-xl sm:text-2xl font-bold font-sans tracking-tight">
          港珠澳大橋跨境車險專項服務 (HZMB Special Portal)
        </h2>
        <p className="text-xs sm:text-sm text-neutral-300 mt-1.5 leading-relaxed">
          首批支持「港車北上」國家戰略，提供合規「等效先認」一網通投保，覆蓋粵港澳三地法定第三方責任法律要求，理賠全大灣區直通無憂。
        </p>

        {/* Wizard step markers */}
        <div className="flex items-center gap-2 mt-6">
          <div className="flex items-center gap-1.5">
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 1 ? 'bg-rose-600 text-white' : 'bg-neutral-800 text-neutral-500'}`}>1</span>
            <span className={`text-[11px] font-semibold ${step >= 1 ? 'text-white' : 'text-neutral-500'}`}>大跨度方案選擇</span>
          </div>
          <div className="w-8 h-0.5 bg-neutral-800" />
          <div className="flex items-center gap-1.5">
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 2 ? 'bg-rose-600 text-white' : 'bg-neutral-800 text-neutral-500'}`}>2</span>
            <span className={`text-[11px] font-semibold ${step >= 2 ? 'text-white' : 'text-neutral-500'}`}>車底及司機詳情</span>
          </div>
          <div className="w-8 h-0.5 bg-neutral-800" />
          <div className="flex items-center gap-1.5">
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 3 ? 'bg-rose-600 text-white' : 'bg-neutral-800 text-neutral-500'}`}>3</span>
            <span className={`text-[11px] font-semibold ${step >= 3 ? 'text-white' : 'text-neutral-500'}`}>投保保費算明書</span>
          </div>
        </div>
      </div>

      {/* STEP 1: ROUTING SELECTION */}
      {step === 1 && (
        <div id="hzmb-step-1" className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div
              id="route-card-north"
              onClick={() => setRouteType('HK_TO_GD')}
              className={`border-2 p-5 rounded-xl cursor-pointer transition flex flex-col items-center text-center gap-3 select-none ${
                routeType === 'HK_TO_GD'
                  ? 'border-rose-600 bg-rose-50/20 shadow-sm'
                  : 'border-neutral-200 hover:border-neutral-300'
              }`}
            >
              <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-600">
                <MapPin className="w-6 h-6 shrink-0" />
              </div>
              <div>
                <h4 className="font-bold text-neutral-800 text-sm">港車北上 (Hong Kong to Guangdong)</h4>
                <p className="text-xs text-neutral-500 mt-1 leading-relaxed max-w-xs">
                  香港註冊之私家車輛，經大橋前往廣東省旅遊或探親，投保「等效先認」交強及商業三者保障。
                </p>
              </div>
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold ${routeType === 'HK_TO_GD' ? 'bg-rose-600 text-white' : 'bg-neutral-100 text-neutral-500'}`}>
                {routeType === 'HK_TO_GD' ? '已選擇門戶' : '點擊選擇'}
              </span>
            </div>

            <div
              id="route-card-south"
              onClick={() => setRouteType('GD_TO_HK')}
              className={`border-2 p-5 rounded-xl cursor-pointer transition flex flex-col items-center text-center gap-3 select-none ${
                routeType === 'GD_TO_HK'
                  ? 'border-rose-600 bg-rose-50/20 shadow-sm'
                  : 'border-neutral-200 hover:border-neutral-300'
              }`}
            >
              <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-600">
                <Car className="w-6 h-6 shrink-0 font-bold" />
              </div>
              <div>
                <h4 className="font-bold text-neutral-800 text-sm">粵車南下 / 澳門車進港 (Inbound to HK)</h4>
                <p className="text-xs text-neutral-500 mt-1 leading-relaxed max-w-xs">
                  廣東或澳門註冊車輛，申請大橋許可進入香港，依循香港法規投保法定第三者責任險。
                </p>
              </div>
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold ${routeType === 'GD_TO_HK' ? 'bg-rose-600 text-white' : 'bg-neutral-100 text-neutral-500'}`}>
                {routeType === 'GD_TO_HK' ? '已選擇門戶' : '點擊選擇'}
              </span>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-neutral-100">
            <button
              id="hzmb-next-1-btn"
              onClick={() => setStep(2)}
              className="bg-neutral-900 hover:bg-rose-600 text-white font-semibold text-xs py-2 px-6 rounded transition flex items-center gap-1 cursor-pointer"
            >
              <span>繼續填寫詳情</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: DETAILS CONFIGURATION */}
      {step === 2 && (
        <div id="hzmb-step-2" className="p-6 md:p-8 space-y-6">
          <div className="bg-neutral-50 p-4 rounded-xl flex gap-3 items-center text-xs text-neutral-600 border border-neutral-100 mb-2">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <p>
              您已選擇 <strong>{routeType === 'HK_TO_GD' ? '「港車北上」廣東行車線' : '「粵車南下」香港行車線'}</strong>。請填寫真實車輛及司機基礎信息，確保理賠評級精準。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold text-neutral-500 mb-1.5">車輛註冊登記車牌</label>
              <input
                id="hzmb-plate-input"
                type="text"
                placeholder="例如: AB 1234"
                value={carPlate}
                onChange={(e) => setCarPlate(e.target.value.toUpperCase())}
                className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-500 mb-1.5">車輛製造品牌型號</label>
              <input
                id="hzmb-brand-input"
                type="text"
                value={carBrand}
                onChange={(e) => setCarBrand(e.target.value)}
                className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-500 mb-1.5">引擎氣量/新能源類型</label>
              <select
                id="hzmb-engine-cc"
                value={engineCc}
                onChange={(e) => setEngineCc(e.target.value)}
                className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
              >
                <option value="UNDER_1500">1,499cc 或以下</option>
                <option value="1500_2500">1,500cc 至 2,499cc</option>
                <option value="OVER_2500">2,500cc 以上汽油車</option>
                <option value="ELECTRIC">純電動汽車 (EV) / 混合動力</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-500 mb-1.5">最主要司機年齡</label>
              <input
                id="hzmb-driver-age"
                type="number"
                value={driverAge}
                onChange={(e) => setDriverAge(Number(e.target.value))}
                className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
                min="18"
                max="85"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-500 mb-1.5">香港汽續無索償 NCB 折扣</label>
              <select
                id="hzmb-ncb-select"
                value={ncb}
                onChange={(e) => setNcb(Number(e.target.value))}
                className="w-full text-xs font-medium border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none"
              >
                <option value="0">0% (無索償折扣)</option>
                <option value="20">20%</option>
                <option value="40">40% / 已獲1年無索償</option>
                <option value="60">60% (五年以上無意外最高保障)</option>
              </select>
            </div>

            {routeType === 'HK_TO_GD' && (
              <div className="flex flex-col justify-end pb-1.5">
                <label className="flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer select-none">
                  <input
                    id="hzmb-macao-chk"
                    type="checkbox"
                    checked={hasMacaoExtension}
                    onChange={(e) => setHasMacaoExtension(e.target.checked)}
                    className="w-4 h-4 rounded text-rose-650 accent-rose-600 cursor-pointer"
                  />
                  <span>加保跨海至「澳門特別行政區」 (+$480)</span>
                </label>
              </div>
            )}
          </div>

          {/* COMPULSORY VS COMMERCIAL EXPLANATION */}
          {routeType === 'HK_TO_GD' && (
            <div className="border border-neutral-100 rounded-xl p-4 bg-rose-50/10 space-y-4">
              <span className="text-[11px] font-bold text-neutral-450 uppercase tracking-wider block">跨境自選險種條款配置</span>
              <div className="flex flex-col md:flex-row gap-5">
                <div className="flex-1 bg-white border border-neutral-150 p-3.5 rounded-lg">
                  <span className="inline-block bg-red-100 border border-red-200 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded mb-2">
                    交強險 (法定必須投保之交強保險)
                  </span>
                  <p className="text-xs leading-relaxed text-neutral-500">
                    根據中華人民共和國法律，跨境車輛進入廣東省必須具備「機動車交通事故責任強制保險」。
                  </p>
                  <div className="text-[11px] font-mono text-neutral-450 mt-2">
                    保額：最高累計賠償 <strong>CNY 200,000</strong>
                  </div>
                </div>

                <div className="flex-1 bg-white border border-neutral-150 p-3.5 rounded-lg flex flex-col justify-between">
                  <div>
                    <label className="flex items-center gap-1.5 mb-1.5 text-neutral-800 cursor-pointer select-none">
                      <input
                        id="hzmb-commercial-chk"
                        type="checkbox"
                        checked={hasCommercial}
                        onChange={(e) => setHasCommercial(e.target.checked)}
                        className="w-4 h-4 text-rose-600 accent-rose-600 cursor-pointer"
                      />
                      <span className="text-xs font-bold text-neutral-800">
                        加保：港車北上商業第三者責任險 (強烈推薦)
                      </span>
                    </label>
                    <p className="text-xs leading-relaxed text-neutral-500">
                      交強險額度較小，商業三者險能加碼保障。保障在內地意外損毀、以及高額的致死傷民事侵權賠償。
                    </p>
                  </div>

                  {hasCommercial && (
                    <div className="mt-3">
                      <label className="block text-[10.5px] font-semibold text-neutral-400 mb-1">內地商業第三者責任保額</label>
                      <select
                        id="hzmb-commercial-limit"
                        value={commercialLimit}
                        onChange={(e) => setCommercialLimit(Number(e.target.value))}
                        className="w-full text-xs font-semibold border border-neutral-200 bg-neutral-50 p-1.5 rounded focus:border-rose-500 outline-none font-mono text-neutral-700"
                      >
                        <option value="1000000">RMB 1,000,000 (壹佰萬元)</option>
                        <option value="2000000">RMB 2,000,000 (貳佰萬元)</option>
                        <option value="3000000">RMB 3,000,000 (參佰萬元)</option>
                        <option value="5000000">RMB 5,000,000 (伍佰萬元)</option>
                        <option value="10000000">RMB 10,000,000 (最高壹仟萬元)</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-4 border-t border-neutral-100">
            <button
              id="hzmb-prev-2-btn"
              onClick={() => setStep(1)}
              className="px-4 py-2 border border-neutral-250 text-neutral-600 hover:bg-neutral-50 font-semibold text-xs rounded transition cursor-pointer"
            >
              返回上一步
            </button>
            <button
              id="hzmb-next-2-btn"
              onClick={runCalculation}
              className="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs py-2 px-6 rounded transition flex items-center gap-1 cursor-pointer"
            >
              <span>立即計算保費報價</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: SUMMARY QUOTE REPORT */}
      {step === 3 && (
        <div id="hzmb-step-3" className="p-6 md:p-8 space-y-6 animate-fade-in">
          <div className="text-center">
            <span className="inline-block bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200 mb-2">
              ✓ 大橋保險智能核保報價成功
            </span>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-md mx-auto">
              此金額為中国人民保险（香港）有限公司依據您所填寫之車輛牌照 {carPlate} 核算之預計保額應繳款項。
            </p>
          </div>

          <div className="bg-neutral-50/50 border border-neutral-150 rounded-xl p-5 md:p-6 max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold text-neutral-450 uppercase tracking-wider block">專項合約清單明細:</span>
            
            <div className="space-y-3 divide-y divide-neutral-100">
              <div className="flex justify-between items-center py-2 text-xs">
                <span className="text-neutral-500 font-medium">車輛詳情 & 行車路徑</span>
                <span className="text-neutral-800 font-semibold font-mono">
                  {carBrand} ({carPlate}) | {routeType === 'HK_TO_GD' ? '港往廣東' : '粵往香港'}
                </span>
              </div>

              {routeType === 'HK_TO_GD' ? (
                <>
                  <div className="flex justify-between items-center py-2.5 text-xs">
                    <div>
                      <span className="text-neutral-700 font-semibold block">內地機動車交通事故責任保險 (交強險)</span>
                      <span className="text-neutral-400 text-[10px]">國內法律規定進入內地之法定義務險</span>
                    </div>
                    <span className="text-neutral-800 font-mono font-bold">CNY {quoteOutput.compulsoryPremium}</span>
                  </div>

                  {hasCommercial && (
                    <div className="flex justify-between items-center py-2.5 text-xs">
                      <div>
                        <span className="text-neutral-700 font-semibold block">港車北上商業第三者責任險 (RMB {commercialLimit.toLocaleString()})</span>
                        <span className="text-neutral-400 text-[10px]">保障在內地的超額人身死傷及財產自選賠償額度</span>
                      </div>
                      <span className="text-neutral-800 font-mono font-bold">CNY {quoteOutput.commercialPremium}</span>
                    </div>
                  )}

                  {hasMacaoExtension && (
                    <div className="flex justify-between items-center py-2.5 text-xs">
                      <div>
                        <span className="text-neutral-700 font-semibold block">澳門跨境行車法律第三方擴展責任險</span>
                        <span className="text-neutral-400 text-[10px]">擴展進入澳門特別行政區的行車安全責任</span>
                      </div>
                      <span className="text-neutral-800 font-mono font-bold">CNY {quoteOutput.macaoPremium}</span>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex justify-between items-center py-2.5 text-xs">
                  <div>
                    <span className="text-neutral-700 font-semibold block">香港法定汽車第三者責任保險 (Inbound Compulsory TPL)</span>
                    <span className="text-neutral-400 text-[10px]">滿足香港法例第272章《汽車保險(第三者風險)條例》最低要求</span>
                  </div>
                  <span className="text-neutral-800 font-mono font-bold">HKD {quoteOutput.hkFee}</span>
                </div>
              )}

              {/* Grand Total */}
              <div className="flex justify-between items-center pt-4 text-neutral-800 font-sans">
                <span className="text-sm font-bold text-neutral-700">港澳人民保險 預估總金額:</span>
                <div className="text-right">
                  <span className="text-rose-600 text-3xl font-mono font-extrabold flex items-baseline justify-end">
                    <span className="text-neutral-400 text-xs font-sans font-medium mr-1.5">(CNY {quoteOutput.totalCny}) ≈ </span>
                    <span className="text-sm mr-0.5">HK$</span>
                    {quoteOutput.totalHkd}
                  </span>
                  <span className="text-[10px] text-neutral-400 block -mt-0.5 font-sans">（已含稅費及政府徵費，保單首年適用）</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200/50 p-4 rounded-xl text-neutral-700 text-xs flex items-start gap-2.5 max-w-2xl mx-auto">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-800 block mb-0.5">💡 首頁智能出單特別提示：</span>
              <p className="leading-relaxed">
                人保香港已開通廣東與香港保險兩地雙向對接。點擊「立即出單」後，系統會生成您的核投保號（PICC-HZMB-{Math.floor(Math.random() * 900000 + 100000)}），我們的跨境客服專員將在 10 分鐘內聯絡您，直接協助上傳香港車證及內地港澳居民通行證（回鄉卡），免除親自前往窗口的繁雜。
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto pt-2">
            <button
              id="hzmb-reset-btn"
              onClick={() => {
                setStep(1);
                setHasMacaoExtension(false);
              }}
              className="px-5 py-2 border border-neutral-250 text-neutral-600 hover:bg-neutral-50 font-semibold text-xs rounded transition cursor-pointer"
            >
              重新配置
            </button>
            <button
              id="hzmb-buy-btn"
              onClick={() => {
                alert('報價明細已存檔！跨境港車專用通道已派單，核保人員將立即向您的信箱發送回執文件，多謝信任人保香港！');
              }}
              className="px-6 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded shadow-md hover:shadow-lg transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>網上立即一鍵出單 (Buy Now)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
