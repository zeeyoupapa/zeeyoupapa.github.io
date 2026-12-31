"use strict";
/* Storefront app: language/currency switch, category filter,
   live search, sort, compare tray (localStorage), FAQ, checklist.
   External URLs come only from window.SITE_CONFIG in index.html. */

var I18N = {
  ko: {
    brand_sub: "디지털 템플릿 쇼룸", nav_products: "상품", nav_check: "구매 전 체크", nav_faq: "자주 묻는 질문",
    compare: "비교함", hero_eyebrow: "크몽(Kmong) 공식 판매 중", nav_tools: "무료 도구",
    hero_title: "숫자 정리는 파일 하나로 끝내세요",
    hero_lead: "급여·4대보험 계산기, 미수금 관리 엑셀, 가족 캠핑 준비노트, 전자책까지 — 크몽에서 실제 판매 중인 6개 서비스입니다. 한국어·영어·일본어로 설명을 바꿔 볼 수 있습니다.",
    hero_cta: "상품 둘러보기", hero_cta3: "무료 계산기 19종", hero_cta2: "구매 전 체크",
    hero_p1: "결제 후 바로 다운로드", hero_p2: "예제 데이터 포함", hero_p3: "모바일에서도 확인 가능",
    products_title: "상품 목록", products_sub: "카테고리를 고르거나 키워드로 바로 검색하세요. 비교함에 담으면 나란히 비교할 수 있습니다.",
    sort_label: "정렬", sort_featured: "추천순", sort_price_asc: "가격 낮은 순", sort_price_desc: "가격 높은 순", sort_name: "이름순",
    empty_title: "검색 결과가 없습니다", empty_sub: "키워드를 줄이거나 카테고리를 전체로 바꿔 보세요.", reset: "필터 초기화",
    check_title: "구매 전 체크", check_sub: "결제 전에 아래 네 가지만 확인하면 대부분의 문제를 피할 수 있습니다.",
    faq_title: "자주 묻는 질문", faq_sub: "궁금한 항목을 눌러 펼쳐 보세요.",
    footer_note: "디지털 파일 상품 쇼룸입니다. 구매와 결제는 크몽(Kmong) 페이지에서 진행됩니다.", to_top: "맨 위로", profile_link: "크몽 프로필에서 전체 보기",
    compare_clear: "비우기", compare_view: "비교하기", compare_title: "상품 비교",
    search_ph: "상품명, 키워드로 검색", all: "전체",
    cat_excel: "엑셀 템플릿", cat_pdf: "PDF 가이드", cat_webapp: "미니 웹앱", cat_b2b: "B2B 맞춤",
    buy: "구매 페이지로 이동", buy_soon: "링크 준비 중", buy_soon_note: "판매 링크가 아직 연결되지 않았습니다.",
    add_compare: "비교 담기", in_compare: "비교함에 있음", featured: "추천",
    result: function (n) { return "총 " + n + "개 상품"; },
    stat_products: "등록 상품", stat_categories: "카테고리", stat_languages: "지원 언어", stat_markets: "판매 마켓",
    compare_added: "비교함에 담았습니다.", compare_removed: "비교함에서 뺐습니다.", compare_full: "비교함은 최대 4개까지 담을 수 있습니다.",
    compare_empty: "비교함이 비어 있습니다. 상품 카드에서 비교 담기를 눌러 보세요.",
    row_price: "가격", row_category: "카테고리", row_format: "형식", row_points: "포함 내용", row_buy: "구매",
    remove: "빼기", market_name: "크몽",
    check_items: [
      { t: "엑셀 파일은 Microsoft Excel 권장", d: "엑셀 템플릿은 Microsoft Excel(데스크톱 또는 Microsoft 365)에서 가장 정확하게 열립니다. 구매 전 사용 중인 프로그램과 버전을 먼저 확인하세요." },
      { t: "Numbers·구글 시트 사용 안내", d: "Apple Numbers나 구글 시트에서도 대부분 열리지만, 일부 수식과 서식이 다르게 표시될 수 있습니다. 중요한 계산은 Excel에서 한 번 더 확인하는 것을 권장합니다." },
      { t: "디지털 파일 환불 규정", d: "디지털 파일은 결제 후 바로 다운로드되는 상품 특성상, 크몽의 환불 규정이 적용됩니다. 파일 오류나 중복 구매는 크몽 메시지로 문의해 주세요." },
      { t: "가격은 원(KRW), 결제는 크몽에서", d: "모든 상품 가격은 크몽(Kmong) 판매가(원, KRW) 기준입니다. 상단에서 언어를 바꾸면 상품명과 설명이 한국어·영어·일본어로 전환되고, 구매 버튼은 해당 상품의 크몽 페이지로 연결됩니다." }
    ],
    faq_items: [
      { q: "구매하면 파일은 어떻게 받나요?", a: "결제가 완료되면 크몽에서 바로 다운로드할 수 있습니다. 이 쇼룸에서는 상품을 둘러보고, 실제 결제와 다운로드는 크몽 서비스 페이지에서 진행됩니다." },
      { q: "엑셀 파일이 Numbers에서 깨져 보여요.", a: "Numbers는 일부 Excel 수식과 서식을 다르게 해석할 수 있습니다. 가능하면 Microsoft Excel에서 열어 주시고, 그래도 문제가 있으면 크몽 메시지로 화면 캡처와 함께 문의해 주세요." },
      { q: "무료 도구는 어떤 게 있나요?", a: "상단의 무료 도구 메뉴에서 계산기 19종(마진율·시급 환산·할부 이자·더치페이·러닝 페이스·D-Day 등)을 브라우저에서 무료로 쓸 수 있습니다. 설치가 필요 없고 입력한 값은 서버로 전송되지 않습니다." },
      { q: "B2B 맞춤 제작은 어떻게 진행되나요?", a: "현재 업무 흐름과 필요한 항목을 확인한 뒤 시트 구조를 설계합니다. 세부 범위와 일정은 구매 전 크몽 메시지로 먼저 상담해 주세요." },
      { q: "환불이 가능한가요?", a: "디지털 파일 상품은 크몽의 환불 규정을 따릅니다. 다운로드 전인지, 파일에 오류가 있는지에 따라 처리 기준이 다르므로 크몽의 규정을 먼저 확인해 주세요." },
      { q: "언어를 바꾸면 무엇이 바뀌나요?", a: "상품명과 설명이 한국어·영어·일본어로 바뀝니다. 가격은 언어와 관계없이 크몽 판매가(원, KRW)로 표시됩니다." }
    ]
  },
  en: {
    brand_sub: "Digital template showroom", nav_products: "Products", nav_check: "Before you buy", nav_faq: "FAQ",
    compare: "Compare", hero_eyebrow: "Available now on Kmong", nav_tools: "Free tools",
    hero_title: "Finish your numbers with one file",
    hero_lead: "A payroll and social-insurance calculator, receivables management sheets, a family camping planner and a self-help eBook — six services selling on Kmong. Switch between Korean, English and Japanese for descriptions.",
    hero_cta: "Browse products", hero_cta3: "Free calculators (19)", hero_cta2: "Before you buy",
    hero_p1: "Instant download after payment", hero_p2: "Sample data included", hero_p3: "Works on mobile too",
    products_title: "Products", products_sub: "Pick a category or search by keyword. Add items to the compare tray to see them side by side.",
    sort_label: "Sort", sort_featured: "Featured", sort_price_asc: "Price: low to high", sort_price_desc: "Price: high to low", sort_name: "Name",
    empty_title: "No results", empty_sub: "Try a shorter keyword or switch the category back to All.", reset: "Reset filters",
    check_title: "Before you buy", check_sub: "Check these four things before checkout to avoid most issues.",
    faq_title: "Frequently asked questions", faq_sub: "Tap a question to expand it.",
    footer_note: "A showroom for digital file products. Purchase and payment happen on Kmong.", to_top: "Back to top", profile_link: "See all services on Kmong",
    compare_clear: "Clear", compare_view: "Compare now", compare_title: "Compare products",
    search_ph: "Search by name or keyword", all: "All",
    cat_excel: "Excel templates", cat_pdf: "PDF guides", cat_webapp: "Mini web apps", cat_b2b: "B2B custom",
    buy: "Go to purchase page", buy_soon: "Link coming soon", buy_soon_note: "The sales link is not connected yet.",
    add_compare: "Add to compare", in_compare: "In compare tray", featured: "Featured",
    result: function (n) { return n + (n === 1 ? " product" : " products"); },
    stat_products: "Products", stat_categories: "Categories", stat_languages: "Languages", stat_markets: "Marketplaces",
    compare_added: "Added to the compare tray.", compare_removed: "Removed from the compare tray.", compare_full: "The compare tray holds up to 4 items.",
    compare_empty: "The compare tray is empty. Use Add to compare on a product card.",
    row_price: "Price", row_category: "Category", row_format: "Format", row_points: "Includes", row_buy: "Buy",
    remove: "Remove", market_name: "Kmong",
    check_items: [
      { t: "Microsoft Excel recommended for spreadsheets", d: "Excel templates open most accurately in Microsoft Excel (desktop or Microsoft 365). Check your app and version before buying." },
      { t: "Using Numbers or Google Sheets", d: "Apple Numbers and Google Sheets open most files, but some formulas and formatting may display differently. Double-check important calculations in Excel." },
      { t: "Digital file refund policy", d: "Digital files are downloadable right after payment, so Kmong's refund policy applies. For file errors or duplicate purchases, message the seller on Kmong." },
      { t: "KRW pricing and checkout on Kmong", d: "All prices are Kmong list prices in KRW. Switching language at the top changes product names and descriptions to Korean, English or Japanese; the buy button opens that product's Kmong page." }
    ],
    faq_items: [
      { q: "How do I receive the file after purchase?", a: "Once payment is complete, download it right away from Kmong. This showroom is for browsing; checkout and download happen on the Kmong service page." },
      { q: "The Excel file looks broken in Numbers.", a: "Numbers interprets some Excel formulas and formatting differently. Open it in Microsoft Excel if possible, and if the problem remains, send a screenshot via the Kmong message." },
      { q: "Do the free tools need installation?", a: "No. Open the Free tools menu at the top for 19 browser calculators (margin, wage conversion, interest, shared bills, running pace, D-Day and more). Nothing is installed and your input is not sent to a server." },
      { q: "How does a B2B custom build work?", a: "We first review your workflow and required fields, then design the sheet structure. Please message on Kmong before buying to confirm scope and schedule." },
      { q: "Can I get a refund?", a: "Digital file products follow Kmong's refund policy. The outcome depends on whether the file was downloaded and whether it has an error, so check Kmong's policy first." },
      { q: "What changes when I switch language?", a: "Product names and descriptions switch between Korean, English and Japanese. Prices stay in KRW as listed on Kmong." }
    ]
  },
  ja: {
    brand_sub: "デジタルテンプレート ショールーム", nav_products: "商品", nav_check: "購入前チェック", nav_faq: "よくある質問",
    compare: "比較", hero_eyebrow: "Kmongにて販売中", nav_tools: "無料ツール",
    hero_title: "数字の整理はファイル1つで完了",
    hero_lead: "給与・4大保険の計算機、未収金管理Excel、家族キャンプ準備ノート、電子書籍まで — Kmongで販売中の6サービスです。韓国語・英語・日本語で説明を切り替えて確認できます。",
    hero_cta: "商品を見る", hero_cta3: "無料計算ツール19種", hero_cta2: "購入前チェック",
    hero_p1: "決済後すぐダウンロード", hero_p2: "サンプルデータ付き", hero_p3: "モバイルでも確認可能",
    products_title: "商品一覧", products_sub: "カテゴリを選ぶかキーワードで検索してください。比較に追加すると並べて確認できます。",
    sort_label: "並び順", sort_featured: "おすすめ順", sort_price_asc: "価格が安い順", sort_price_desc: "価格が高い順", sort_name: "名前順",
    empty_title: "検索結果がありません", empty_sub: "キーワードを短くするか、カテゴリを全体に戻してください。", reset: "フィルターをリセット",
    check_title: "購入前チェック", check_sub: "決済前にこの4点を確認すれば、ほとんどの問題を避けられます。",
    faq_title: "よくある質問", faq_sub: "質問をタップすると開きます。",
    footer_note: "デジタルファイル商品のショールームです。購入と決済はKmongのページで行われます。", to_top: "トップへ戻る", profile_link: "Kmongプロフィールで全サービスを見る",
    compare_clear: "クリア", compare_view: "比較する", compare_title: "商品比較",
    search_ph: "商品名・キーワードで検索", all: "すべて",
    cat_excel: "Excelテンプレート", cat_pdf: "PDFガイド", cat_webapp: "ミニWebアプリ", cat_b2b: "B2Bカスタム",
    buy: "購入ページへ", buy_soon: "リンク準備中", buy_soon_note: "販売リンクはまだ接続されていません。",
    add_compare: "比較に追加", in_compare: "比較に追加済み", featured: "おすすめ",
    result: function (n) { return "全" + n + "件の商品"; },
    stat_products: "登録商品", stat_categories: "カテゴリ", stat_languages: "対応言語", stat_markets: "販売マーケット",
    compare_added: "比較に追加しました。", compare_removed: "比較から外しました。", compare_full: "比較には最大4件まで追加できます。",
    compare_empty: "比較リストは空です。商品カードの「比較に追加」を押してください。",
    row_price: "価格", row_category: "カテゴリ", row_format: "形式", row_points: "含まれる内容", row_buy: "購入",
    remove: "外す", market_name: "Kmong",
    check_items: [
      { t: "ExcelファイルはMicrosoft Excel推奨", d: "ExcelテンプレートはMicrosoft Excel（デスクトップまたはMicrosoft 365）で最も正確に開けます。購入前にアプリとバージョンをご確認ください。" },
      { t: "Numbers・Googleスプレッドシートについて", d: "Apple NumbersやGoogleスプレッドシートでもほとんど開けますが、一部の数式や書式が異なる表示になる場合があります。重要な計算はExcelでもご確認ください。" },
      { t: "デジタルファイルの返金規定", d: "デジタルファイルは決済後すぐにダウンロードできるため、Kmongの返金規定が適用されます。ファイルの不具合や重複購入は、Kmongのメッセージ機能でご連絡ください。" },
      { t: "価格はウォン（KRW）、決済はKmongで", d: "すべての価格はKmongの販売価格（ウォン・KRW）です。上部で言語を切り替えると、商品名と説明が韓国語・英語・日本語に変わります。購入ボタンは各商品のKmongページに移動します。" }
    ],
    faq_items: [
      { q: "購入後、ファイルはどう受け取りますか？", a: "決済が完了すると、Kmongからすぐダウンロードできます。このショールームは閲覧用で、決済とダウンロードはKmongのサービスページで行われます。" },
      { q: "ExcelファイルがNumbersで崩れて見えます。", a: "Numbersは一部のExcel数式や書式を異なる方法で解釈する場合があります。可能であればMicrosoft Excelで開き、それでも問題があればKmongのメッセージで画面と一緒にご連絡ください。" },
      { q: "無料ツールはインストールが必要ですか？", a: "いいえ。上部の無料ツールメニューから、計算ツール19種（マージン率・時給換算・分割利息・割り勘・ランニングペース・D-Dayなど）をブラウザで無料で使えます。インストール不要で、入力内容はサーバーに送信されません。" },
      { q: "B2Bカスタム制作はどう進みますか？", a: "現在の業務フローと必要な項目を確認してからシート構成を設計します。範囲とスケジュールは購入前にKmongのメッセージでご相談ください。" },
      { q: "返金は可能ですか？", a: "デジタルファイル商品はKmongの返金規定に従います。ダウンロード前かどうか、ファイルに不具合があるかで基準が異なるため、Kmongの規定をご確認ください。" },
      { q: "言語を変えると何が変わりますか？", a: "商品名と説明が韓国語・英語・日本語に変わります。価格は言語に関係なくKmong販売価格（KRW）で表示されます。" }
    ]
  }
};

var LANG_META = {
  ko: { currency: "KRW", locale: "ko-KR", store_key: "kr" },
  en: { currency: "KRW", locale: "en-US", store_key: "kr" },
  ja: { currency: "KRW", locale: "ja-JP", store_key: "kr" }
};
var CATEGORIES = ["all", "excel", "pdf", "b2b"];
var COMPARE_KEY = "storefront_compare_v3";
var LANG_KEY = "storefront_lang_v3";
var THEME_KEY = "storefront_theme_v3";
var COMPARE_MAX = 4;

var state = {
  lang: "ko",
  category: "all",
  query: "",
  sort: "featured",
  compare: []
};

function t(key) { return I18N[state.lang][key] || key; }
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function priceOf(p) { return p.price.krw; }
function formatPrice(p) {
  var n = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 }).format(priceOf(p));
  return "\u20a9" + n + (p.fromPrice ? "~" : "");
}
function buyUrl(p) {
  var cfg = window.SITE_CONFIG || { stores: {}, productLinks: {} };
  var direct = (cfg.productLinks || {})[p.id] || "";
  if (direct) { return direct; }
  return (cfg.stores || {})[LANG_META[state.lang].store_key] || "";
}
function catLabel(cat) { return cat === "all" ? t("all") : t("cat_" + cat); }
function byId(id) {
  for (var i = 0; i < window.PRODUCTS.length; i++) {
    if (window.PRODUCTS[i].id === id) { return window.PRODUCTS[i]; }
  }
  return null;
}

/* ---------- persistence ---------- */
function loadCompare() {
  try {
    var raw = localStorage.getItem(COMPARE_KEY);
    var arr = raw ? JSON.parse(raw) : [];
    state.compare = arr.filter(function (id) { return !!byId(id); }).slice(0, COMPARE_MAX);
  } catch (e) { state.compare = []; }
}
function saveCompare() {
  try { localStorage.setItem(COMPARE_KEY, JSON.stringify(state.compare)); } catch (e) { /* storage unavailable */ }
}

/* ---------- toast ---------- */
var toastTimer = null;
function toast(msg) {
  var el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  if (toastTimer) { clearTimeout(toastTimer); }
  toastTimer = setTimeout(function () { el.hidden = true; }, 2400);
}

/* ---------- static text ---------- */
function applyStaticText() {
  document.documentElement.lang = state.lang;
  var nodes = document.querySelectorAll("[data-i18n]");
  for (var i = 0; i < nodes.length; i++) {
    var key = nodes[i].getAttribute("data-i18n");
    if (I18N[state.lang][key]) { nodes[i].textContent = I18N[state.lang][key]; }
  }
  document.getElementById("search_input").placeholder = t("search_ph");
  var btns = document.querySelectorAll(".lang_btn");
  for (var j = 0; j < btns.length; j++) {
    btns[j].classList.toggle("is_active", btns[j].getAttribute("data-lang") === state.lang);
    btns[j].setAttribute("aria-pressed", btns[j].getAttribute("data-lang") === state.lang ? "true" : "false");
  }
}

function renderStats() {
  var cats = {};
  window.PRODUCTS.forEach(function (p) { cats[p.category] = 1; });
  var stats = [
    { n: window.PRODUCTS.length, label: t("stat_products") },
    { n: Object.keys(cats).length, label: t("stat_categories") },
    { n: 3, label: t("stat_languages") },
    { n: 1, label: t("stat_markets") }
  ];
  document.getElementById("stat_row").innerHTML = stats.map(function (s) {
    return '<div class="stat"><strong>' + s.n + "</strong><span>" + esc(s.label) + "</span></div>";
  }).join("");
}

function renderFilters() {
  var counts = { all: window.PRODUCTS.length };
  window.PRODUCTS.forEach(function (p) { counts[p.category] = (counts[p.category] || 0) + 1; });
  document.getElementById("filter_row").innerHTML = CATEGORIES.map(function (cat) {
    var active = state.category === cat ? " is_active" : "";
    return '<button type="button" class="filter_btn' + active + '" data-cat="' + cat + '" aria-pressed="' +
      (state.category === cat) + '">' + esc(catLabel(cat)) +
      ' <span class="filter_count">' + (counts[cat] || 0) + "</span></button>";
  }).join("");
}

/* ---------- product grid ---------- */
function visibleProducts() {
  var q = state.query.trim().toLowerCase();
  var list = window.PRODUCTS.filter(function (p) {
    if (state.category !== "all" && p.category !== state.category) { return false; }
    if (!q) { return true; }
    var hay = [p.title.ko, p.title.en, p.title.ja, p.desc.ko, p.desc.en, p.desc.ja,
      p.category, p.format].concat(p.tags).join(" ").toLowerCase();
    return q.split(/\s+/).every(function (word) { return hay.indexOf(word) !== -1; });
  });
  if (state.sort === "price_asc") { list.sort(function (a, b) { return priceOf(a) - priceOf(b); }); }
  else if (state.sort === "price_desc") { list.sort(function (a, b) { return priceOf(b) - priceOf(a); }); }
  else if (state.sort === "name") {
    list.sort(function (a, b) { return a.title[state.lang].localeCompare(b.title[state.lang], LANG_META[state.lang].locale); });
  } else {
    list.sort(function (a, b) { return (b.featured - a.featured); });
  }
  return list;
}

function buyButtonHtml(p, small) {
  var url = buyUrl(p);
  var cls = "btn btn_primary" + (small ? " btn_small" : "");
  if (url) {
    return '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(t("buy")) + "</a>";
  }
  return '<button type="button" class="' + cls + ' is_disabled" disabled title="' + esc(t("buy_soon_note")) + '">' +
    esc(t("buy_soon")) + "</button>";
}

function cardHtml(p) {
  var inCompare = state.compare.indexOf(p.id) !== -1;
  var url = buyUrl(p);
  var points = p.points[state.lang].map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("");
  return '<article class="card cat_' + p.category + '">' +
    '<div class="card_visual" aria-hidden="true"><span class="card_format">' + esc(p.format) + "</span>" +
    (p.featured ? '<span class="card_badge">' + esc(t("featured")) + "</span>" : "") + "</div>" +
    '<div class="card_body">' +
    '<p class="card_cat">' + esc(catLabel(p.category)) + " · " + esc(t("market_name")) + "</p>" +
    "<h3>" + esc(p.title[state.lang]) + "</h3>" +
    '<p class="card_desc">' + esc(p.desc[state.lang]) + "</p>" +
    '<ul class="card_points">' + points + "</ul>" +
    '<div class="card_price_row"><strong class="card_price">' + esc(formatPrice(p)) + "</strong>" +
    '<span class="card_currency">' + LANG_META[state.lang].currency + "</span></div>" +
    (url ? "" : '<p class="card_note">' + esc(t("buy_soon_note")) + "</p>") +
    '<div class="card_actions">' + buyButtonHtml(p, false) +
    '<button type="button" class="btn btn_ghost compare_toggle' + (inCompare ? " is_active" : "") +
    '" data-compare="' + p.id + '" aria-pressed="' + inCompare + '">' +
    esc(inCompare ? t("in_compare") : t("add_compare")) + "</button>" +
    "</div></div></article>";
}

function renderProducts() {
  var list = visibleProducts();
  document.getElementById("product_grid").innerHTML = list.map(cardHtml).join("");
  document.getElementById("empty_state").hidden = list.length !== 0;
  document.getElementById("result_meta").textContent = t("result")(list.length);
}

/* ---------- checklist and FAQ ---------- */
function renderCheck() {
  document.getElementById("check_grid").innerHTML = t("check_items").map(function (item, i) {
    return '<div class="check_card"><span class="check_num">' + (i + 1) + "</span><h3>" +
      esc(item.t) + "</h3><p>" + esc(item.d) + "</p></div>";
  }).join("");
}
function renderFaq() {
  document.getElementById("faq_list").innerHTML = t("faq_items").map(function (item, i) {
    return '<div class="faq_item"><button type="button" class="faq_q" aria-expanded="false" data-faq="' + i + '">' +
      "<span>" + esc(item.q) + '</span><span class="faq_icon" aria-hidden="true">+</span></button>' +
      '<div class="faq_a" hidden><p>' + esc(item.a) + "</p></div></div>";
  }).join("");
}

/* ---------- compare tray and modal ---------- */
function renderCompare() {
  document.getElementById("compare_count").textContent = String(state.compare.length);
  var tray = document.getElementById("compare_tray");
  tray.hidden = state.compare.length === 0;
  document.getElementById("tray_items").innerHTML = state.compare.map(function (id) {
    var p = byId(id);
    return '<span class="tray_chip">' + esc(p.title[state.lang]) +
      '<button type="button" data-remove="' + id + '" aria-label="' + esc(t("remove")) + '">&times;</button></span>';
  }).join("");
}
function renderCompareModal() {
  var body = document.getElementById("compare_body");
  if (state.compare.length === 0) {
    body.innerHTML = '<p class="compare_empty">' + esc(t("compare_empty")) + "</p>";
    return;
  }
  var items = state.compare.map(byId);
  function row(label, cells) {
    return "<tr><th>" + esc(label) + "</th>" + cells.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>";
  }
  body.innerHTML = '<div class="compare_scroll"><table class="compare_table"><thead><tr><th></th>' +
    items.map(function (p) {
      return "<th>" + esc(p.title[state.lang]) +
        '<button type="button" class="remove_link" data-remove="' + p.id + '">' + esc(t("remove")) + "</button></th>";
    }).join("") + "</tr></thead><tbody>" +
    row(t("row_price"), items.map(function (p) { return "<strong>" + esc(formatPrice(p)) + "</strong>"; })) +
    row(t("row_category"), items.map(function (p) { return esc(catLabel(p.category)); })) +
    row(t("row_format"), items.map(function (p) { return esc(p.format); })) +
    row(t("row_points"), items.map(function (p) {
      return "<ul>" + p.points[state.lang].map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("") + "</ul>";
    })) +
    row(t("row_buy"), items.map(function (p) { return buyButtonHtml(p, true); })) +
    "</tbody></table></div>";
}
function openCompare() {
  renderCompareModal();
  document.getElementById("compare_modal").hidden = false;
  document.getElementById("compare_close_btn").focus();
}
function closeCompare() { document.getElementById("compare_modal").hidden = true; }

function toggleCompare(id) {
  var idx = state.compare.indexOf(id);
  if (idx !== -1) {
    state.compare.splice(idx, 1);
    toast(t("compare_removed"));
  } else {
    if (state.compare.length >= COMPARE_MAX) { toast(t("compare_full")); return; }
    state.compare.push(id);
    toast(t("compare_added"));
  }
  saveCompare();
  renderProducts();
  renderCompare();
  if (!document.getElementById("compare_modal").hidden) { renderCompareModal(); }
}

/* ---------- render all ---------- */
function renderAll() {
  applyStaticText();
  renderStats();
  renderFilters();
  renderProducts();
  renderCheck();
  renderFaq();
  renderCompare();
}

/* ---------- events ---------- */
function init() {
  try {
    var savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang && I18N[savedLang]) { state.lang = savedLang; }
    var savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "dark") { document.documentElement.setAttribute("data-theme", "dark"); }
  } catch (e) { /* storage unavailable */ }
  loadCompare();
  var profileLink = document.getElementById("profile_link");
  if (profileLink) {
    var profileUrl = ((window.SITE_CONFIG || {}).stores || {}).kr || "";
    if (profileUrl.indexOf("https://") === 0) { profileLink.href = profileUrl; profileLink.hidden = false; }
  }
  renderAll();

  document.querySelectorAll(".lang_btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.lang = btn.getAttribute("data-lang");
      try { localStorage.setItem(LANG_KEY, state.lang); } catch (e) { /* ignore */ }
      renderAll();
      if (!document.getElementById("compare_modal").hidden) { renderCompareModal(); }
    });
  });

  document.getElementById("filter_row").addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-cat]");
    if (!btn) { return; }
    state.category = btn.getAttribute("data-cat");
    renderFilters();
    renderProducts();
  });

  var searchInput = document.getElementById("search_input");
  searchInput.addEventListener("input", function () {
    state.query = searchInput.value;
    document.getElementById("search_clear").hidden = !searchInput.value;
    renderProducts();
  });
  document.getElementById("search_clear").addEventListener("click", function () {
    searchInput.value = "";
    state.query = "";
    document.getElementById("search_clear").hidden = true;
    renderProducts();
    searchInput.focus();
  });

  document.getElementById("sort_select").addEventListener("change", function (ev) {
    state.sort = ev.target.value;
    renderProducts();
  });

  document.getElementById("reset_btn").addEventListener("click", function () {
    state.category = "all";
    state.query = "";
    searchInput.value = "";
    document.getElementById("search_clear").hidden = true;
    renderFilters();
    renderProducts();
  });

  document.getElementById("product_grid").addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-compare]");
    if (btn) { toggleCompare(btn.getAttribute("data-compare")); }
  });

  document.getElementById("compare_open_btn").addEventListener("click", openCompare);
  document.getElementById("compare_view_btn").addEventListener("click", openCompare);
  document.getElementById("compare_close_btn").addEventListener("click", closeCompare);
  document.getElementById("compare_modal").addEventListener("click", function (ev) {
    if (ev.target === ev.currentTarget) { closeCompare(); }
    var rm = ev.target.closest("[data-remove]");
    if (rm) { toggleCompare(rm.getAttribute("data-remove")); }
  });
  document.getElementById("compare_tray").addEventListener("click", function (ev) {
    var rm = ev.target.closest("[data-remove]");
    if (rm) { toggleCompare(rm.getAttribute("data-remove")); }
  });
  document.getElementById("compare_clear_btn").addEventListener("click", function () {
    state.compare = [];
    saveCompare();
    renderProducts();
    renderCompare();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") { closeCompare(); }
  });

  document.getElementById("faq_list").addEventListener("click", function (ev) {
    var btn = ev.target.closest(".faq_q");
    if (!btn) { return; }
    var answer = btn.nextElementSibling;
    var open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    answer.hidden = open;
    btn.querySelector(".faq_icon").textContent = open ? "+" : "−";
  });

  document.getElementById("theme_btn").addEventListener("click", function () {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) { document.documentElement.removeAttribute("data-theme"); }
    else { document.documentElement.setAttribute("data-theme", "dark"); }
    try { localStorage.setItem(THEME_KEY, dark ? "light" : "dark"); } catch (e) { /* ignore */ }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
