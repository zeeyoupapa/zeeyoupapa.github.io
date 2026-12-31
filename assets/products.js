/* Product catalogue: 6 live Kmong listings (verified 2026-12-31 on kmong.com/@zeeyoupapa).
   Titles, prices and facts follow the public Kmong gig pages.
   price.krw is the list price on Kmong (KRW). fromPrice: true means "starting at".
   Buy URLs live only in window.SITE_CONFIG (index.html). */
window.PRODUCTS = [
  { id: "payroll_2027", category: "excel", featured: 1, format: "XLSX + PDF", price: { krw: 7000 },
    title: { ko: "2027 급여/4대보험/프리랜서 2.2 계산기 엑셀", en: "2027 Payroll, 4 Social Insurances & Freelancer 2.2% Calculator (Excel)", ja: "2027 給与・4大保険・フリーランス2.2% 計算機 Excel" },
    desc: { ko: "2027년 최저시급 10,700원·4대보험·프리랜서 원천징수 2.2%(예외 업종 3.3%)까지 반영한 급여 실수령 계산기입니다. 급여·시급·지급액만 넣으면 실수령액까지 자동으로 계산됩니다.", en: "An Excel calculator for 2027 take-home pay: minimum wage, the four social insurances, and the 2.2% freelancer withholding (3.3% for excepted categories). Enter salary, hourly pay or payment amount and net pay is calculated automatically.", ja: "2027年の最低時給・4大保険・フリーランス源泉2.2%（例外業種は3.3%）まで反映した手取り給与計算機です。給与・時給・支払額を入れるだけで手取りまで自動計算します。" },
    tags: ["급여", "4대보험", "실수령", "프리랜서", "원천징수", "2027", "payroll", "paycheck", "給与", "手取り"],
    points: { ko: ["엑셀 6시트 · 수식 295개 · 매크로 없음", "직장인·시급 알바·프리랜서 2.2%/3.3% 비교", "사용설명서 PDF 3쪽 포함"], en: ["6 sheets, 295 formulas, no macros", "Employee, hourly and freelancer (2.2% vs 3.3%) modes", "3-page PDF manual included"], ja: ["Excel 6シート・数式295個・マクロなし", "会社員・時給・フリーランス2.2%/3.3%比較", "使い方PDF 3ページ付き"] } },
  { id: "receivables_all_in_one", category: "excel", featured: 1, format: "XLSX + PDF", price: { krw: 9000 },
    title: { ko: "거래처 정산/미수금 관리 엑셀 ALL IN ONE", en: "Accounts Receivable & Settlement Excel — ALL IN ONE", ja: "取引先精算・未収金管理 Excel ALL IN ONE" },
    desc: { ko: "청구와 입금을 한 줄씩 기록하면 부분입금 자동 차감, 연체등급, 월별 세금계산서·입금 대조까지 자동으로 정리되는 미수금 관리 엑셀입니다.", en: "Record each invoice and payment line, and the workbook automatically deducts partial payments, grades overdue balances, and reconciles monthly invoices against deposits.", ja: "請求と入金を1行ずつ記録するだけで、一部入金の自動差し引き、延滞区分、月別の請求・入金照合まで自動で整理される未収金管理Excelです。" },
    tags: ["미수금", "정산", "거래처", "세금계산서", "입금", "연체", "receivables", "invoice", "未収金", "精算"],
    points: { ko: ["엑셀 6시트 · 수식 14,506개", "미수잔액·연체등급·월별 대조 자동", "사용설명서 PDF 3쪽 포함"], en: ["6 sheets, 14,506 formulas", "Open balance, overdue grade and monthly reconciliation", "3-page PDF manual included"], ja: ["Excel 6シート・数式14,506個", "未収残高・延滞区分・月別照合を自動計算", "使い方PDF 3ページ付き"] } },
  { id: "family_camping_notes_2027", category: "excel", featured: 1, format: "XLSX + PDF", price: { krw: 9000 },
    title: { ko: "2027 가족 캠핑/여행 준비노트(체크+예산표+식단표)", en: "2027 Family Camping & Trip Planner (Packing, Budget, Meals)", ja: "2027 家族キャンプ・旅行 準備ノート（チェック・予算表・献立表）" },
    desc: { ko: "짐 목록(54개), 예산·지출 정산, 식단·장보기, 캠핑장 기록을 한 파일에 모은 가족 캠핑·여행 준비 엑셀입니다. 패킹 완료율과 예산 차액이 자동으로 계산됩니다.", en: "One workbook for family camping and trips: a 54-item packing checklist, budget vs. actual spending, meal and grocery planning, and campsite records — with automatic completion rates and totals.", ja: "持ち物リスト54項目、予算・支出の精算、献立と買い物リスト、キャンプ場の記録を1つのファイルにまとめた家族キャンプ・旅行用Excelです。" },
    tags: ["캠핑", "가족여행", "체크리스트", "예산", "식단", "camping", "travel", "キャンプ", "旅行", "準備"],
    points: { ko: ["엑셀 9시트 · 수식 241개 · 차트 2개", "패킹 체크 54항목 · 예산/지출 정산", "사용설명서 PDF 3쪽 포함"], en: ["9 sheets, 241 formulas, 2 charts", "54-item packing checklist, budget vs. actual", "3-page PDF manual included"], ja: ["Excel 9シート・数式241個・グラフ2個", "持ち物チェック54項目・予算/支出精算", "使い方PDF 3ページ付き"] } },
  { id: "receivable_automation_custom", category: "b2b", featured: 1, format: "Custom", price: { krw: 19000 }, fromPrice: true,
    title: { ko: "엑셀 정산/미수금 자동화 맞춤 제작", en: "Custom Excel: Settlement & Receivables Automation", ja: "Excel 精算・未収金 自動化 カスタム制作" },
    desc: { ko: "거래처별 정산표, 미수금 관리표, 입금 대조표를 업무 흐름에 맞춰 제작해 드립니다. 매크로 없이 함수와 조건부 서식만으로 만듭니다. STANDARD 19,000원 / DELUXE 49,000원 / PREMIUM 99,000원.", en: "Custom-built Excel sheets for client settlement, receivables and payment reconciliation, designed around your workflow — formulas and conditional formatting only, no macros. STANDARD ₩19,000 / DELUXE ₩49,000 / PREMIUM ₩99,000.", ja: "取引先別の精算表・未収金管理表・入金照合表を業務の流れに合わせて制作します。マクロなし、関数と条件付き書式だけで作ります。STANDARD 19,000ウォン / DELUXE 49,000ウォン / PREMIUM 99,000ウォン。" },
    tags: ["맞춤제작", "엑셀", "정산", "미수금", "자동화", "custom", "excel", "自動化", "カスタム"],
    points: { ko: ["STANDARD 19,000원 ~ PREMIUM 99,000원", "시트 1~6개 · 수정 1~3회", "상담 → 제작 → 수정 → 납품"], en: ["STANDARD ₩19,000 to PREMIUM ₩99,000", "1 to 6 sheets, 1 to 3 revisions", "Consult → build → revise → deliver"], ja: ["STANDARD 19,000ウォン〜PREMIUM 99,000ウォン", "シート1〜6枚・修正1〜3回", "相談→制作→修正→納品"] } },
  { id: "excel_functions_50", category: "excel", featured: 0, format: "PDF + XLSX", price: { krw: 6000 },
    title: { ko: "엑셀 실무 함수/단축키 50선 치트시트+실습파일", en: "Excel Functions & Shortcuts: 50 Cheat Sheet + Practice File", ja: "Excel実務関数・ショートカット50選 チートシート+練習ファイル" },
    desc: { ko: "함수 30선과 실무 단축키 25선을 A4 3쪽 치트시트로 정리하고, 실습용 엑셀(6시트)로 바로 따라 해 보는 입문 패키지입니다.", en: "A 3-page A4 cheat sheet covering 30 Excel functions and 25 keyboard shortcuts, plus a 6-sheet practice workbook with automatic answer checking.", ja: "関数30選と実務ショートカット25選をA4・3ページのチートシートにまとめ、6シートの練習ワークブックで手を動かして学べる入門パッケージです。" },
    tags: ["엑셀함수", "단축키", "치트시트", "실습", "excel", "formula", "shortcut", "関数", "ショートカット"],
    points: { ko: ["치트시트 PDF A4 3쪽", "실습 xlsx 6시트 · 수식 273개", "자동 채점으로 바로 따라하기"], en: ["3-page A4 PDF cheat sheet", "6-sheet practice workbook, 273 formulas", "Automatic answer checking"], ja: ["PDFチートシート A4・3ページ", "練習用xlsx 6シート・数式273個", "自動採点ですぐ確認"] } },
  { id: "demand_letter_ebook", category: "pdf", featured: 0, format: "PDF", price: { krw: 12000 },
    title: { ko: "못 받은 돈 내용증명 지급명령 셀프 정리 전자책", en: "Unpaid Debt Self-Guide: Demand Letter & Payment Order (PDF eBook)", ja: "未回収金 内容証明・支払督促 セルフ整理 電子書籍" },
    desc: { ko: "증거 정리부터 지급 요청, 내용증명, 지급명령·소액소송, 입금 관리까지 순서대로 정리한 32쪽 PDF입니다. 바로 채워 쓰는 실전 양식 10종을 수록했습니다.", en: "A 32-page PDF covering evidence organization, payment requests, a certified demand letter, payment orders and small-claims court, and payment follow-up — with 10 ready-to-fill forms.", ja: "証拠の整理から支払請求、内容証明、支払督促・少額訴訟、入金管理まで順番にまとめた32ページのPDFです。すぐ使える実務様式10種を収録しています。" },
    tags: ["내용증명", "지급명령", "소액소송", "미수금", "전자책", "demand letter", "payment order", "内容証明", "支払督促", "電子書籍"],
    points: { ko: ["A4 PDF 32쪽", "실전 양식 10종 수록", "일반인 눈높이 교육용 가이드"], en: ["32-page A4 PDF", "10 ready-to-fill forms", "Plain-language educational guide"], ja: ["A4 PDF 32ページ", "実務様式10種を収録", "一般向けの教育用ガイド"] } }
];
