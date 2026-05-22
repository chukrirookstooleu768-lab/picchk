/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, Mail, Landmark, ShieldCheck, MapPin, Printer } from 'lucide-react';

interface FooterProps {
  onTabChange: (tab: string) => void;
  lang: 'zh' | 'en';
}

export default function Footer({ onTabChange, lang }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-neutral-400 text-sm border-t-4 border-rose-600 mt-auto">
      {/* Upper Footer section: 4-column link tree */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-rose-600 rounded-full flex items-center justify-center font-bold text-white text-xs">
              PICC
            </div>
            <span className="text-white font-bold font-sans tracking-wide">
              {lang === 'zh' ? '中國人民保險（香港）' : 'PICC HONG KONG'}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-neutral-500 mb-6">
            {lang === 'zh'
              ? '成立於 2002 年，為中國人民保險集團旗下唯一的境外註冊子公司。守護粵港澳大灣區，與您溫暖同行，提供堅不可摧的保障。'
              : 'Registered in HK in 2002, the sole overseas corporate underwriting platform of PICC Group. Guarding the GBA since inception.'}
          </p>
          <div className="flex items-center gap-1 text-[11px] bg-neutral-950 px-3 py-2 rounded-lg border border-neutral-800 text-amber-500 font-sans">
            <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0 animate-pulse" />
            <span>香港保監局（IA）註冊合規保險機構</span>
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-[13px] border-l-2 border-rose-600 pl-2">
            {lang === 'zh' ? '一般個人與跨境保險' : 'Personal & Cross-Border'}
          </h3>
          <ul className="space-y-2.5 text-xs text-neutral-500">
            <li>
              <button
                id="footer-home-btn"
                onClick={() => onTabChange('products-personal')}
                className="hover:text-white transition hover:underline"
              >
                卓越家居綜合保險
              </button>
            </li>
            <li>
              <button
                id="footer-motor-btn"
                onClick={() => onTabChange('products-personal')}
                className="hover:text-white transition hover:underline"
              >
                專業汽車綜合及三者險
              </button>
            </li>
            <li>
              <button
                id="footer-travel-btn"
                onClick={() => onTabChange('products-personal')}
                className="hover:text-white transition hover:underline"
              >
                「人保全球伴」海外旅遊險
              </button>
            </li>
            <li>
              <button
                id="footer-hzmb-btn"
                onClick={() => onTabChange('hzmb')}
                className="hover:text-amber-400 transition hover:underline font-semibold"
              >
                🌌 港珠澳大橋「等效先認」車險
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-[13px] border-l-2 border-rose-600 pl-2">
            {lang === 'zh' ? '商業與大型企業大額險' : 'Corporate Risk Control'}
          </h3>
          <ul className="space-y-2.5 text-xs text-neutral-500">
            <li>
              <button
                id="footer-fire-btn"
                onClick={() => onTabChange('products-corporate')}
                className="hover:text-white transition hover:underline"
              >
                標準樓宇火險 (按揭適用)
              </button>
            </li>
            <li>
              <button
                id="footer-all-risks-btn"
                onClick={() => onTabChange('products-corporate')}
                className="hover:text-white transition hover:underline"
              >
                商業財產一切全險 (Property All Risks)
              </button>
            </li>
            <li>
              <button
                id="footer-breakdown-btn"
                onClick={() => onTabChange('products-corporate')}
                className="hover:text-white transition hover:underline"
              >
                機電與大廈升降機空調機器損壞險
              </button>
            </li>
            <li>
              <button
                id="footer-bi-btn"
                onClick={() => onTabChange('products-corporate')}
                className="hover:text-white transition hover:underline"
              >
                營業額中斷與固定薪資租金賠償險
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-white font-semibold text-[13px] border-l-2 border-rose-600 pl-2">
            {lang === 'zh' ? '總部聯絡聯絡渠道' : 'Contact Us Channels'}
          </h3>
          <ul className="space-y-3.5 text-xs text-neutral-500 font-mono">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span className="leading-snug">
                {lang === 'zh'
                  ? '香港中環德輔道中141號中保集團大廈15樓'
                  : '15/F, China Insurance Group Building, 141 Des Voeux Road Central, Hong Kong'}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-rose-500 shrink-0" />
              <span>(852) 2517 2333</span>
            </li>
            <li className="flex items-center gap-2">
              <Printer className="w-4 h-4 text-rose-500 shrink-0" />
              <span>(852) 2540 6266</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-rose-500 shrink-0" />
              <span className="hover:text-white transition">info@picchk.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Middle Footer: regulatory disclaimer text required by HKIA */}
      <div className="bg-neutral-950/60 border-t border-neutral-800/80 px-6 py-6 text-[11px] text-neutral-600 leading-relaxed font-sans select-none">
        <div className="max-w-7xl mx-auto flex flex-col gap-3">
          <p>
            {lang === 'zh'
              ? '聲明：本網站所載的一切資料、保單承保、報價參數僅供參考用途。保單契約細節、責任限制、除外責任條款完全以中国人民保险（香港）有限公司簽發之正式核准正本保單契約為依據。在未獲本公司書面授權之前，任何人不得複製、抄襲、傳播、轉載本網站中之任何圖像、標誌及表格文本。'
              : 'Disclaimer: All materials, quote references and plan limits displayed are for informational purposes only. The official issued insurance policy contract remains the sole binding legal evidence of insurance. All rights of logo, text and images are fully reserved.'}
          </p>
          <p>
            {lang === 'zh'
              ? '中國人民保險（香港）有限公司已獲香港特別行政區保險業監管局授權在香港經營一般一般保險業務並受其規管監控。'
              : 'PICC Hong Kong is fully authorized and regulated by the Insurance Authority of the Hong Kong Special Administrative Region.'}
          </p>
        </div>
      </div>

      {/* Bottom Footer block: Copyright */}
      <div className="bg-neutral-950 border-t border-neutral-900 py-4 px-6 text-center text-xs text-neutral-600 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>
            © {currentYear} 中國人民保險（香港）有限公司。版權所有。
          </span>
          <span className="text-[10px] text-neutral-700">
            THE PEOPLE'S INSURANCE COMPANY OF CHINA (HONG KONG) LIMITED. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
