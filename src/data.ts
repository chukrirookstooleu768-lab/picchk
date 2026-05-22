/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InsuranceCategory, InsuranceProduct, ClaimForm, FAQItem } from './types.ts';

export const INSURANCE_PRODUCTS: InsuranceProduct[] = [
  {
    id: 'home',
    name: '卓越家居綜合保險',
    englishName: 'PICC Excellence Home Multi-Protection',
    category: InsuranceCategory.PERSONAL,
    shortDescription: '為您的安樂窩提供全方位實體財產與高額大額公眾第三者責任保障，安心守護家庭。',
    detailedDescription: '本計劃專為香港家庭設計，提供極具競爭力的保障範圍。保障因火災、颱風、水管爆裂、盜竊等意外引致的家居財物及室內裝修損失。特別提供高達 HK$5,000,000 的全球個人及家庭第三者責任保額，賠償因您或您的家庭成員意外造成第三者身體傷害或財物損失的法律責任。',
    features: [
      '火災、水災、颱風爆破等意外財物重置補償',
      '高達 HK$5,000,000 的全球個人及家庭公眾責任保障',
      '免費贈送臨時住宿費用保障（高達每日 HK$1,000，最高30天）',
      '保費相宜，特別適合私人屋苑、居屋及租戶投保',
      '24小時緊急家居支援熱線（包括電力、水喉、開鎖轉介）'
    ],
    coverageLimit: 'HK$ 1,500,000 財物 / HK$ 5,000,000 責任',
    basePremium: 680
  },
  {
    id: 'motor',
    name: '專業汽車保險計劃',
    englishName: 'PICC Professional Motor Insurance',
    category: InsuranceCategory.PERSONAL,
    shortDescription: '符合香港法規要求，特設高額第三者責任险、高保額全險，專業理賠，出行無休。',
    detailedDescription: '人保香港為香港私家車車主量身定制。提供基本「第三者責任險」（滿足法規最低保額並額外提升至 HK$100,000,000 生產財產責任）及「綜合保險 (全險)」，綜合保險包括私家車本身損毀、擋風玻璃保障、拖車服務、意外醫療費用及無索償折扣(NCB)保護保障。',
    features: [
      '法定第三者人身傷亡保障高達 HK$100,000,000，第三者財物保障高達 HK$2,000,000',
      '全險特設防盜及全車損毀按新車購置價100%全額賠償（限新車註冊12個月內）',
      '擋風玻璃免費特快賠償，不扣減無索償折扣(NCB)（限額 HK$5,000）',
      '享用 24小時路面緊急拖車及輪胎急修服務',
      '自選「NCB 扣減免除條款」，發生一次意外亦不扣減來年續保九折'
    ],
    coverageLimit: 'HK$ 100,000,000 傷亡 / HK$ 2,000,000 財產',
    basePremium: 1250
  },
  {
    id: 'travel',
    name: '「人保全球伴」旅遊保險',
    englishName: 'PICC Global Companion Travel Insurance',
    category: InsuranceCategory.PERSONAL,
    shortDescription: '全方位守護漫步世界。保障高額海外醫療、旅程阻礙、行李遺失及24小時海外支援。',
    detailedDescription: '踏上旅途，安枕無憂。覆蓋休閒旅遊與商務出行，保障範圍包含海外緊急住院費用、重大意外傷亡、因惡劣天氣或罷工導致的旅行阻礙（延誤、取消或縮短行程）、行李及護照失竊等。特設24小時全球直撥中文援助熱線，危急關頭代墊醫療費用。',
    features: [
      '海外醫療及住院費用保障高達 HK$1,500,000，且無自付額',
      '承保高空彈跳、潛水、滑雪、熱氣球等一般消閒及防衛性體育運動',
      '旅程延誤每 6 小時補償 HK$300（最高 HK$3,000）',
      '外地遺失行李及護照證件及重辦費用保障（高達 HK$15,000）',
      '支援24小時全球緊急醫療援助（包括緊急醫療運送及送返回港）'
    ],
    coverageLimit: 'HK$ 1,500,000 醫療 / HK$ 50,000 旅行延誤與財產',
    basePremium: 145
  },
  {
    id: 'fire',
    name: '標準樓宇火險',
    englishName: 'PICC Standard Building Fire Insurance',
    category: InsuranceCategory.CORPORATE,
    shortDescription: '針對商業大廈、工廠、住宅及商舖，符合銀行按揭的基本火險要求，安全兜底。',
    detailedDescription: '最基礎且核心的實體財產保障。承保投保之樓宇、辦公室、廠房、商鋪，在不幸因火災、閃電、爆炸、燃氣或雷擊引起的直接毀壞。本計劃條款已被香港各大主要銀行及金融機構廣泛認可，作為按揭貸款的核准火險憑証。',
    features: [
      '符合香港所有主要按揭銀行標準要求的樓宇重修重建保證',
      '承保火災、閃電、工業或家居燃氣爆炸等引起的直接實體損失',
      '可加批加保惡劣天氣（颱風、暴雨及洪水）或水管溢裂附帶責任',
      '保費費率極具競爭力，並享有專業結構工程估值轉介服務'
    ],
    coverageLimit: '按樓宇重建重修估估價值（最高達 HK$100,000,000+）',
    basePremium: 500
  },
  {
    id: 'all_risks',
    name: '商業財產一切險',
    englishName: 'PICC Commercial Property All Risks',
    category: InsuranceCategory.CORPORATE,
    shortDescription: '比標準火險提供更闊的綜合保障，涵蓋不可預知的實體意外損毀，企業護城河。',
    detailedDescription: '本險種承保除本保險單特定明示除外項目（如腐蝕、核輻射、磨損）之外，因其他任何不可預見、突發而意外之物理損失。保障範圍涵蓋企業的存貨、辦公家具、裝修工程、機器設備及改良裝置。最適合零售商戶、餐飲連鎖、物流倉儲與寫字樓。',
    features: [
      '「全險」結構，非明示列明的除外責任均屬承保，保障範圍遠超傳統火險',
      '承保存貨（按重置成本）、辦公室資產、電腦系統及內部裝修在意外中的損失',
      '保障因強風、暴雨、水浸、盜劫或車輛撞擊對店鋪或資產引致的實損',
      '特設清拆垃圾及重置臨時招牌所需之附帶費用賠償（限額高達 HK$50,000）'
    ],
    coverageLimit: '按企業所持固定資產與存貨明細估值',
    basePremium: 1500
  },
  {
    id: 'machinery',
    name: '商業機器損壞保險',
    englishName: 'PICC Machinery Breakdown Insurance',
    category: InsuranceCategory.CORPORATE,
    shortDescription: '保障工廠設備、空調電梯、供電配電系統等因操作失誤、短路或意外物理之修復費。',
    detailedDescription: '現代大廈及廠房深度依賴各種複雜機械。此保險著重承保在正常運轉期間，承保機器因操作人錯誤、不熟練、設計缺陷、鑄造不當、超壓、短路或物理破損引致突發其來的損修，防範因高昂機器修理費拖垮現金流。',
    features: [
      '保障中央空調發電機、扶手電梯、冷庫、生產線及機房配電盤意外機械破損',
      '補償內容包括原廠急派零件、工程專家差旅工資、起重及安裝物理復原費用',
      '可加保冷藏庫存食品等因停電/機器停轉引致的間接腐壞和變質損失',
      '提供專門的定製防範性預檢服務轉介，降低意外停機概率'
    ],
    coverageLimit: '按單台/多台核心機械设备重置採購原價核算',
    basePremium: 2500
  },
  {
    id: 'loss_of_profit',
    name: '營業中斷利潤損失險',
    englishName: 'PICC Business Interruption & Loss of Profits',
    category: InsuranceCategory.CORPORATE,
    shortDescription: '配合財產險，補償因承保災禍停業期間遺失的淨利潤及員工工資、租金固定開支。',
    detailedDescription: '實體重建需要數月。在停業重建期間，企業雖然完全沒有營業額收入，但仍需支付高昂的辦公室租金、員工基本薪資、向銀行按揭償還貸款。利潤損失險承保這段復原期（如12個月）內公司預計可賺取的淨利潤及這些不可分開的固定開支支出。',
    features: [
      '補償因火災或暴雨水災物理損毀後造成被迫部分或全部停業的經營淨利潤流失',
      '承保停業期間必須付清的營運固定費用（員工工資、辦公設備租賃、不動產租金）',
      '承保為了恢復營運、避免更大中斷而支出之合理額外費用（如租用臨時寫字樓費用）',
      '自選彌補期間（賠償期），可選擇 12個月、18個月或24個月的完整安全期'
    ],
    coverageLimit: '按企業上年度審計報告之毛利潤與固定支出總額比例核定',
    basePremium: 3000
  },
  {
    id: 'cash',
    name: '企業現金安全保險',
    englishName: 'PICC Commercial Money Insurance',
    category: InsuranceCategory.CORPORATE,
    shortDescription: '承保存放在保險箱內、辦公室內或在指定押運、解款途中遭竊、被搶劫劫走的損失。',
    detailedDescription: '針對日常交易有大量現金流的零售、連鎖餐飲、超市而設。保證您保存在安全保險箱內、在日間營業期間櫃檯裡的現金，或是被負責幹員經由特定路線押解運送到銀行存款途中，不幸發生非除外原因的意外遺失、劫掠、武裝行劫或爆竊。',
    features: [
      '保障存放於企業固定保險庫/保險箱、工作時間內收銀台內之款項與有價兌換證',
      '保障由指定合資格僱員押運送交银行途中的全部現金、支票或匯票',
      '保障因爆竊或武裝搶劫導致的保險箱、收銀機實體硬體物理破壞',
      '對由於意外及搶劫所引致押運幹部的意外人身傷亡給予自選意外醫療補償'
    ],
    coverageLimit: 'HK$ 50,000 至 HK$ 100,000 限額（每次意外）',
    basePremium: 800
  }
];

export const CLAIM_FORMS: ClaimForm[] = [
  {
    id: 'f1',
    title: '私家車/商業車輛保險理賠申請書',
    englishTitle: 'Motor Insurance Claims Application Form',
    category: '汽車保險',
    fileSize: '320 KB',
    fileType: 'PDF',
    downloadUrl: '#'
  },
  {
    id: 'f2',
    title: '個人家居財物/第三者責任索償表',
    englishTitle: 'Home Insurance Combined Claim Statement',
    category: '家居保險',
    fileSize: '240 KB',
    fileType: 'PDF',
    downloadUrl: '#'
  },
  {
    id: 'f3',
    title: '「人保全球伴」旅遊保險及行李延誤索償申請表',
    englishTitle: 'Travel Insurance and Baggage Delay Reimbursement Form',
    category: '旅遊保險',
    fileSize: '411 KB',
    fileType: 'PDF',
    downloadUrl: '#'
  },
  {
    id: 'f4',
    title: '商業火險/財產一切險索償呈報表格',
    englishTitle: 'Property & Fire Commercial Loss Claim Intimation',
    category: '商業財產險',
    fileSize: '380 KB',
    fileType: 'PDF',
    downloadUrl: '#'
  },
  {
    id: 'f5',
    title: '僱員補償（勞保）工傷事故呈報及索償書',
    englishTitle: 'Employees Compensation Injury Notification Form',
    category: '僱員保險',
    fileSize: '512 KB',
    fileType: 'PDF',
    downloadUrl: '#'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: '一般投保',
    question: '中國人民保險（香港）的實體保單是否獲香港各大銀行及金融機構認可？',
    answer: '是的。人保香港（中國人民保險（香港）有限公司）是香港註冊認可的保險公司。我們的商業樓宇火險及各類財產保障保單條款完全符合香港金融管理局（HKMA）及各大主要銀行房屋按揭（包括匯豐、中銀香港、恒生、渣打等）的要求，均可直接用作抵押核准憑証。'
  },
  {
    category: '港車北上 / 跨境車車險',
    question: '「等效先認」是什麼？經港珠澳大橋去廣東可以買哪種保險？',
    answer: '「等效先認」指香港車主在購買香港私家車汽車保險時，可向人保香港投保「等效先認」附加條款，即在香港保單項下擴展承保經港珠澳大橋進入廣東省的「機動車交通事故責任強制保險」（交強險）及「港車北上商業第三者責任保險」。一單兩用，不需另外在內地出單，極度簡捷。'
  },
  {
    category: '一般投保',
    question: '怎樣獲取投保報價？能否自選保額？',
    answer: '您可以直接使用本門戶網站的各項「保險計算器」提供預測。對於正式合約，您可以親自蒞臨我們位於香港中遠大廈或中保大廈的首頁接待處，或填寫「聯絡我們」表單、致電 (852) 2517 2333 經由我們的執業經理進行深度保額量身定制。'
  },
  {
    category: '理賠申報',
    question: '發生意外事故後應在多長時間內提交理賠申請？',
    answer: '一般而言，請在事故發生後 30 天之內向本公司提交填妥的理賠申請表及完整的證明文件（如警方報告、行車記錄儀、相片、收據或損毁清單等）。如有身體意外受傷涉及第三者刑事責任，應在第一時間撥打本港或當地警務電話備案。'
  }
];

export const COMPANY_PROFILE = {
  heritage: '中國人民保險集團股份有限公司（中人保，PICC Group）是新中國第一家全國性保險公司，成立於 1949 年 10 月 20 日，總部設於北京，世界 500 強企業。',
  hkProfile: '中國人民保險（香港）有限公司（以下簡稱「人保香港」）是中國人民保險集團旗下唯一的境外注冊的子公司，成立於 2002 年。作爲集團在亞太樞紐香港的境外戰略基地，人保香港積極承接國內與國際的金融對接，承保各類個人保險及大型企業財產、海運航空航天保險。',
  values: [
    { title: '求實 (Pragmatism)', desc: '立足香港，專業務實，在每一份保單及每一次理賠中踐行承諾，追求穩健。' },
    { title: '誠信 (Integrity)', desc: '誠信為本，守法合規，贏得廣大市民、企業伙伴與監管機構的長久信賴。' },
    { title: '拼搏 (Ambition)', desc: '銳意開拓，不斷進取，努力成為亞洲一流的跨境保險與資產配置卓越平台。' },
    { title: '創新 (Innovation)', desc: '科技賦能，服務創新。精準應對港珠澳大橋等雙向一體化發展等新興需求。' }
  ],
  management: '人保香港管理團隊具備資深的兩地及國際保險運營經驗，遵守香港保險業監管局（IA）的各項嚴格資本及風險控管指標（RBC），財務評級及資本充足率常年保持在安全穩定的頂尖區段。'
};
