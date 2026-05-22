/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Loader, Send, Printer, Calendar, Clock, Smile } from 'lucide-react';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    policyNo: '',
    subject: 'INQUIRY_PERSONAL',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('請填寫姓名、電子郵箱及留言內容！');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        policyNo: '',
        subject: 'INQUIRY_PERSONAL',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="space-y-10 animate-fade-in max-w-5xl mx-auto">
      <div className="text-center space-y-2">
        <h2 className="text-xl sm:text-2xl font-bold text-neutral-800 tracking-tight font-sans">
          您需要貼心的幫忙嗎？聯絡人保香港
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 max-w-xl mx-auto leading-relaxed">
          您可以親臨我們在中環德輔道中的人保大會堂，或者直接給我們致電。您也可以線上填寫以下留言，我們的工作人員將在一個工作日內給您回覆。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Office Contacts Card (lg:Span 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-neutral-900 border border-neutral-850 p-6 md:p-8 rounded-2xl text-white space-y-6 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-full bg-[linear-gradient(135deg,rgba(194,26,26,0.1),rgba(0,0,0,0))] pointer-events-none" />
            
            <h3 className="font-extrabold text-sm uppercase tracking-widest text-rose-400">
              總部辦公室詳情
            </h3>

            <div className="space-y-4 text-xs select-text">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold block text-sm">中國人民保險（香港）總部</span>
                  <p className="text-neutral-450 leading-relaxed font-sans mt-0.5">
                    香港中環德輔道中141號中保集團大廈15樓
                  </p>
                  <p className="text-[10px] text-neutral-500 font-mono">
                    15/F, China Insurance Group Building, 141 Des Voeux Road Central, Hong Kong
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-rose-500 shrink-0" />
                <div>
                  <span className="font-bold block text-sm">客戶電話 / 報案熱線</span>
                  <a href="tel:+85225172333" className="text-rose-450 hover:text-white transition font-mono mt-0.5 block font-bold">
                    (852) 2517 2333
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Printer className="w-5 h-5 text-rose-500 shrink-0" />
                <div>
                  <span className="font-bold block text-sm">傳真號碼 (Fax)</span>
                  <span className="text-neutral-450 font-mono mt-0.5 block">
                    (852) 2540 6266
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-rose-500 shrink-0" />
                <div>
                  <span className="font-bold block text-sm">官方詢問電郵</span>
                  <a href="mailto:info@picchk.com" className="text-neutral-400 hover:text-white transition font-mono mt-0.5 block">
                    info@picchk.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Service Hours Card */}
          <div className="border border-neutral-150 p-6 rounded-2xl bg-white shadow-sm space-y-4">
            <h4 className="font-bold text-neutral-800 text-xs uppercase tracking-wider block text-rose-600">
              🕰 受理及營業服務時間
            </h4>
            <div className="text-xs text-neutral-500 space-y-2 leading-relaxed font-mono">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                <span>
                  <strong>星期一至星期五:</strong> 09:00 - 12:45 / 14:00 - 17:45
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Calendar className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                <span>
                  <strong>星期六、星期日及香港公眾假期:</strong> 休息
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Consultation Mailbox (lg:Span 7) */}
        <div id="contact-form-box" className="lg:col-span-7 bg-white border border-neutral-150 p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-neutral-800 border-l-2 border-rose-600 pl-2">
            網上智能諮詢信箱
          </h3>

          {success ? (
            <div id="contact-success-msg" className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl text-center space-y-3 animate-fade-in max-w-md mx-auto py-8">
              <Smile className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-emerald-800 text-sm">十分感謝您的寶貴留言！</h4>
              <p className="text-xs text-emerald-700 leading-relaxed font-sans">
                您的留言（以及保單編號等信息）已直接流轉到中環人保總理賠核保科主管經紀的審理系統中，我們將在下一個工作日內致電或經由電郵給您作出妥善答覆。
              </p>
              <button
                id="contact-renew-btn"
                onClick={() => setSuccess(false)}
                className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs rounded transition mt-2 cursor-pointer"
              >
                再次填寫諮詢
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">您的真實姓名 *</label>
                  <input
                    id="contact-name-input"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xs font-medium border border-neutral-200 bg-neutral-50 p-2 rounded focus:border-rose-500 focus:bg-white outline-none"
                    placeholder="例如: 陳大文"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">聯絡電子郵箱 *</label>
                  <input
                    id="contact-email-input"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-xs font-medium border border-neutral-200 bg-neutral-50 p-2 rounded focus:border-rose-500 focus:bg-white outline-none"
                    placeholder="例如: taiman@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">聯絡電話號碼</label>
                  <input
                    id="contact-phone-input"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full text-xs font-medium border border-neutral-200 bg-neutral-50 p-2 rounded focus:border-rose-500 focus:bg-white outline-none"
                    placeholder="例如: 9876 5432"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">您的保單或理賠編號 (選填)</label>
                  <input
                    id="contact-policy-input"
                    type="text"
                    value={formData.policyNo}
                    onChange={(e) => setFormData({ ...formData, policyNo: e.target.value })}
                    className="w-full text-xs font-medium border border-neutral-200 bg-neutral-50 p-2 rounded focus:border-rose-500 focus:bg-white outline-none uppercase font-mono"
                    placeholder="例如: PICC-110293"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-500 mb-1">諮詢主題類別</label>
                <select
                  id="contact-subject-select"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full text-xs font-medium border border-neutral-200 bg-neutral-50 p-2 rounded focus:border-rose-500 focus:bg-white outline-none"
                >
                  <option value="INQUIRY_PERSONAL">一般個人與家庭保險服務 (家居/旅遊/中港車)</option>
                  <option value="INQUIRY_HZMB font-bold">港珠澳大橋專項車車險「等效先認」等業務</option>
                  <option value="INQUIRY_CORPORATE">大型中资企业與商業火險大額投保諮詢</option>
                  <option value="CLAIM_HELP">協助處理意外索償理賠和開款核撥</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-500 mb-1">留言諮詢內容 *</label>
                <textarea
                  id="contact-message-input"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full text-xs font-medium border border-neutral-200 bg-neutral-50 p-2 rounded focus:border-rose-500 focus:bg-white outline-none resize-none leading-relaxed"
                  placeholder="請在此輸入您需要協助的詳細內容..."
                />
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs py-2 px-5 rounded transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin shrink-0" />
                    <span>正安全連線發送...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 shrink-0" />
                    <span>安全遞交諮詢信</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
