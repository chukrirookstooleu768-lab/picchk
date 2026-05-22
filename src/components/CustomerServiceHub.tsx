/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Download, Search, FileText, CheckCircle2, ChevronDown, ChevronRight, HelpCircle, PhoneCall, Info, User, HelpCircleIcon } from 'lucide-react';
import { CLAIM_FORMS, FAQS } from '../data.ts';

export default function CustomerServiceHub() {
  const [claimSearch, setClaimSearch] = useState('');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Claim Tracker States
  const [policyNo, setPolicyNo] = useState('');
  const [trackResult, setTrackResult] = useState<null | 'FOUND' | 'NOT_FOUND'>(null);

  const handleTrackClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (policyNo.trim().toUpperCase().startsWith('PICC')) {
      setTrackResult('FOUND');
    } else {
      setTrackResult('NOT_FOUND');
    }
  };

  // Filter claim forms based on search
  const filteredForms = CLAIM_FORMS.filter(form =>
    form.title.toLowerCase().includes(claimSearch.toLowerCase()) ||
    form.category.toLowerCase().includes(claimSearch.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Upper banner section */}
      <div className="bg-rose-50 border border-rose-100 p-6 rounded-2xl flex flex-col md:flex-row gap-5 items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-rose-900 flex items-center gap-1.5">
            <PhoneCall className="w-5 h-5 text-rose-600 shrink-0" />
            <span>人保大會堂：全天候客戶保障服務中心</span>
          </h2>
          <p className="text-xs text-rose-800 mt-1 max-w-2xl leading-relaxed">
            在這裡，您可以下載最新修訂的理賠申請與變更表格，解答投保中的各種疑難雜症，或直接跟進您已呈報案子的最新審查賠償進度。
          </p>
        </div>
        <div className="flex gap-4">
          <div className="text-center bg-white p-3.5 px-5 rounded-xl border border-rose-100 shadow-sm">
            <span className="text-xs text-neutral-400 font-medium block uppercase tracking-wider">全港報案熱線</span>
            <strong className="text-rose-600 text-lg font-mono leading-none block mt-1">(852) 2517 2333</strong>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left columns: Downloads & Tracker (Span 2) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Section 1: Claim Forms Downloads */}
          <div className="bg-white border border-neutral-150 rounded-xl p-5 md:p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center flex-wrap gap-3">
              <h3 className="text-sm font-bold text-neutral-800 border-l-2 border-rose-600 pl-2">
                理賠申請書與常用表格下載
              </h3>
              <div className="relative max-w-xs">
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-neutral-400" />
                <input
                  id="claim-search-input"
                  type="text"
                  placeholder="搜尋表格名稱或類別..."
                  value={claimSearch}
                  onChange={(e) => setClaimSearch(e.target.value)}
                  className="w-full text-xs border border-neutral-200 bg-neutral-50 p-2 pl-8 rounded focus:border-rose-500 outline-none font-medium"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              {filteredForms.length > 0 ? (
                filteredForms.map((form) => (
                  <div
                    id={`form-row-${form.id}`}
                    key={form.id}
                    className="border border-neutral-100 rounded-lg p-3.5 hover:border-neutral-250 transition flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap hover:bg-neutral-50/40"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded bg-rose-50 flex items-center justify-center text-rose-600 shrink-0 mt-0.5 border border-rose-100/50">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-neutral-400 bg-neutral-100 px-1.5 py-0.5 rounded tracking-wide">
                          {form.category}
                        </span>
                        <h4 className="font-semibold text-neutral-800 text-xs sm:text-sm mt-1 leading-snug">
                          {form.title}
                        </h4>
                        <p className="text-[10px] text-neutral-400 font-mono mt-0.5">
                          {form.englishTitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 ml-auto sm:ml-0">
                      <span className="text-[10.5px] font-mono text-neutral-400 bg-neutral-100/50 px-2 py-1 rounded font-semibold">
                        {form.fileType} • {form.fileSize}
                      </span>
                      <button
                        id={`download-form-${form.id}`}
                        onClick={() => {
                          alert(`模擬下載表格：已下載《${form.title}》文件！`);
                        }}
                        className="bg-neutral-900 hover:bg-rose-600 text-white p-2 rounded transition flex items-center justify-center cursor-pointer"
                        title="立即下載檔案"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 border border-dashed border-neutral-200 rounded-lg text-neutral-400 text-xs">
                  沒有尋找到符合條件的申請書。請更換關鍵字重新過濾。
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Claim Tracker (Interactive Widget) */}
          <div className="bg-white border border-neutral-150 rounded-xl p-5 md:p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-neutral-800 border-l-2 border-rose-600 pl-2">
              理賠賠案審核進度追蹤 (Claim Tracker)
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              呈報意外後，您可以輸入您的投保核准單號（以 <strong>PICC-</strong> 開頭，如 <strong>PICC-100293</strong>），即時追溯本理賠案件從接案、案發現場勘驗、金額審定到最終開立賠款支票的完整流程。
            </p>

            <form onSubmit={handleTrackClaim} className="flex gap-2">
              <input
                id="tracker-policy-input"
                type="text"
                placeholder="例如: PICC-100293"
                value={policyNo}
                onChange={(e) => setPolicyNo(e.target.value)}
                className="flex-1 text-xs border border-neutral-200 bg-white p-2 rounded focus:border-rose-500 outline-none uppercase font-mono font-bold font-semibold"
              />
              <button
                id="tracker-submit-btn"
                type="submit"
                className="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs py-2 px-5 rounded transition cursor-pointer shrink-0"
              >
                智能檢索案情
              </button>
            </form>

            {trackResult === 'FOUND' && (
              <div id="tracker-success-box" className="border border-neutral-150 bg-neutral-50 p-5 rounded-lg space-y-5 animate-fade-in">
                <div className="flex justify-between flex-wrap gap-2">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase font-mono tracking-wider block">理賠檔案名</span>
                    <span className="font-bold text-neutral-800 text-xs font-mono">{policyNo.toUpperCase()} / T-088721</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase font-mono tracking-wider block">目前狀態</span>
                    <span className="inline-block bg-amber-50 text-amber-700 border border-amber-200/50 px-2 py-0.5 rounded text-[10.5px] font-bold">
                      ● 案发现场責任判定完成，待財務撥款
                    </span>
                  </div>
                </div>

                {/* Progress Tracker Bar */}
                <div className="relative mt-2">
                  <div className="absolute top-1/2 left-4 right-4 h-1 bg-neutral-200 -translate-y-1/2 -z-0" />
                  <div className="absolute top-1/2 left-4 w-3/4 h-1 bg-rose-500 -translate-y-1/2 -z-0" />
                  
                  <div className="relative z-10 flex justify-between">
                    {[
                      { l: '接報立案', d: '05/18', c: true },
                      { l: '查勘估損', d: '05/19', c: true },
                      { l: '責任審核', d: '05/21', c: true },
                      { l: '核定賠案', d: '待撥付', c: false },
                    ].map((step, idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold shadow-sm ${
                          step.c ? 'bg-rose-600 text-white' : 'bg-neutral-200 text-neutral-450 border border-neutral-300'
                        }`}>
                          ✓
                        </span>
                        <span className="text-[10.5px] font-bold text-neutral-700 mt-1.5">{step.l}</span>
                        <span className="text-[9.5px] text-neutral-400 font-mono">{step.d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {trackResult === 'NOT_FOUND' && (
              <div id="tracker-failed-box" className="border border-rose-100 bg-rose-50/20 p-4 rounded-lg flex items-start gap-2 animate-fade-in text-rose-800 text-xs">
                <Info className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <p>
                  沒有尋找到對應的理賠案號。請確認案號格式，必須以 <strong>PICC-</strong> 為首（例如 <strong>PICC-100293</strong>）。若案子剛剛於 24 小時內口頭呈報，可能因系統備案延誤而未開機，請稍後重試。
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Searchable FAQs Accordion (Span 1) */}
        <div>
          <div className="bg-white border border-neutral-150 rounded-xl p-5 md:p-6 shadow-sm space-y-5 h-full">
            <h3 className="text-sm font-bold text-neutral-800 border-l-2 border-rose-600 pl-2">
              常見問題解答 FAQs
            </h3>

            <div className="space-y-3.5">
              {FAQS.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div key={idx} className="border border-neutral-100 rounded-lg overflow-hidden transition-all">
                    <button
                      id={`faq-btn-${idx}`}
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full text-left p-3.5 bg-neutral-50/50 hover:bg-neutral-50 transition flex items-start justify-between gap-3 text-xs"
                    >
                      <span className="font-bold text-neutral-700 leading-snug flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                        {faq.question}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-neutral-400 shrink-0 mt-0.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                      <div id={`faq-answer-${idx}`} className="p-3.5 bg-white border-t border-neutral-100 text-xs text-neutral-500 leading-relaxed font-sans">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
