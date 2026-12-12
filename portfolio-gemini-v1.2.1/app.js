(() => {
  const EMBEDDED_FALLBACK = {"projects":[{"id":"stock-toolkit","category":"data","sortStart":"2026-06","sortEnd":"9999-12","sortUpdated":"2026-07-28","pillKey":"projects.pills.data","icon":"ri-line-chart-line","image":"assets/images/project-stock-toolkit.png","chips":["Cloudflare Pages","Supabase","JavaScript","Postgres","OAuth"],"content":{"en":{"title":"T93.Lab Portfolio Analytics Workspace","summary":"Private Taiwan/US portfolio workspace for net worth, positions, DCA, risk, journals, and cloud-synced market data.","dates":"Jun 2026 - Present","status":"Active build","role":"Product owner & full-stack engineer","challenge":"Personal investment data was fragmented across devices, spreadsheets, market-data sources, and separate Taiwan/US workflows. The product needed a single private workspace without exposing credentials or portfolio data in the browser.","contribution":["Designed the product model for net worth, positions, lots, DCA, realized and unrealized P&L, transfers, and trading journals.","Built Google OAuth access control, cross-device cloud synchronization, admin approval, and local-to-cloud migration.","Implemented edge APIs for quotes, symbol search, position selling, and incrementally cached portfolio history."],"technical":["Native HTML/CSS/JavaScript frontend deployed on Cloudflare Pages with Pages Functions as the backend-for-frontend.","Supabase Auth, Postgres, PostgREST, row-level access patterns, and transactional RPC for position sales.","Market-data adapters for Nasdaq, Alpha Vantage, Finnhub, TWSE, TPEx, and USD/TWD exchange rates, with fallback logic and route tests."],"architecture":[{"label":"Experience","detail":"Responsive workspace, net-worth view, position manager, risk calculators, and journal."},{"label":"Identity & sync","detail":"Supabase Google OAuth, allowlist approval, cloud-sync layer, and localStorage migration."},{"label":"Edge services","detail":"Cloudflare Pages Functions validate sessions and orchestrate market, sell, and history APIs."},{"label":"Data & jobs","detail":"Supabase Postgres/RPC plus scheduled incremental history updates and provider fallbacks."}],"outcomes":["Unified Taiwan and US holdings, liabilities, cash flow, P&L, and asset curves in one cross-device workspace.","Supports both transaction lots and average-cost DCA while preserving a common sell and reporting workflow.","Keeps market-provider secrets and T93 collection-value integration on the server side."]},"zh":{"title":"T93.Lab 投資組合分析工作區","summary":"私人台美投資組合工作區，整合淨資產、持倉、定期定額、風險、投資日誌與雲端同步市場資料。","dates":"2026 年 6 月 - 目前","status":"持續開發","role":"產品負責人與全端工程師","challenge":"個人投資資料散落在不同裝置、試算表、市場資料來源及分開的台股與美股流程中。產品需要提供單一私有工作區，同時避免在瀏覽器暴露憑證或投資組合資料。","contribution":["設計淨資產、持倉、交易批次、定期定額、已實現與未實現損益、轉帳及交易日誌的產品模型。","建置 Google OAuth 存取控制、跨裝置雲端同步、管理員核准及本地資料遷移至雲端的流程。","實作報價、商品搜尋、持倉賣出與增量快取投資組合歷史的邊緣 API。"],"technical":["原生 HTML／CSS／JavaScript 前端部署於 Cloudflare Pages，並以 Pages Functions 作為前後端中介層。","使用 Supabase Auth、Postgres、PostgREST、資料列層級存取模式，以及處理持倉賣出的交易式 RPC。","整合 Nasdaq、Alpha Vantage、Finnhub、證交所、櫃買中心與美元兌新台幣匯率的市場資料介面，並提供備援邏輯與路由測試。"],"architecture":[{"label":"使用體驗","detail":"響應式工作區包含淨資產檢視、持倉管理、風險計算器與投資日誌。"},{"label":"身分與同步","detail":"Supabase Google OAuth、允許名單核准、雲端同步層與 localStorage 遷移。"},{"label":"邊緣服務","detail":"Cloudflare Pages Functions 驗證工作階段，並編排市場、賣出及歷史資料 API。"},{"label":"資料與排程","detail":"Supabase Postgres／RPC 搭配排程式增量歷史更新與資料供應商備援。"}],"outcomes":["在單一跨裝置工作區中整合台股與美股持倉、負債、現金流、損益及資產曲線。","同時支援逐筆交易批次與平均成本定期定額，並共用一致的賣出與報告流程。","將市場資料供應商密鑰與 T93 收藏價值整合保留在伺服器端。"]}}},{"id":"t93-lab","category":"web","sortStart":"2025-07","sortEnd":"9999-12","sortUpdated":"2026-07-27","pillKey":"projects.pills.web","icon":"ri-stack-line","image":"assets/images/project-t93-lab.png","chips":["Python","Jinja2","Notion API","Supabase","Cloudflare","GitHub Actions"],"links":[{"label":"Live site","url":"https://t93-lab.pages.dev/","icon":"ri-external-link-line"}],"content":{"en":{"title":"T93.Lab Collection & Market Platform","summary":"Notion-powered collectible vault with valuation analytics, private access, scheduled publishing, market lookup, and commerce prototypes.","dates":"Jul 2025 - Present","status":"Ongoing client product","role":"Product owner & full-stack engineer","challenge":"A private trading-card collection needed to work as a searchable collection, valuation dashboard, wishlist, and member-only market experience while keeping editorial data easy to maintain.","contribution":["Built the static-site generation pipeline from Notion data, including cached exchange rates and scheduled publishing.","Designed collection filters, valuation analytics, wishlists, market lookup, shopping, auction, cart, and grading-service prototypes.","Added Supabase Google identity, independent authorization, admin review, and protected aggregate market APIs."],"technical":["Python/Jinja2 build process converts Notion content into deployable static pages and reusable partials.","Cloudflare Pages and Functions protect private routes and expose server-side APIs without leaking service credentials.","Supabase Auth/Postgres provides identity and access boundaries; GitHub Actions rebuilds hourly and refreshes market data on a schedule."],"architecture":[{"label":"Content source","detail":"Notion databases hold collection metadata, research notes, prices, and wishlists."},{"label":"Build pipeline","detail":"Python fetches and normalizes records, caches exchange rates, and renders Jinja2 pages."},{"label":"Delivery","detail":"GitHub Actions publishes the generated site to Cloudflare Pages on schedule or demand."},{"label":"Private services","detail":"Cloudflare middleware/Functions and Supabase Auth/Postgres protect users, admin data, and aggregate APIs."}],"outcomes":["Created one product surface for collection browsing, value analysis, wishlists, and authenticated market demos.","Separated editorial collection data from transaction-oriented architecture so commerce features can evolve safely.","Connected aggregate T93 market value to the stock workspace through a server-only API."]},"zh":{"title":"T93.Lab 收藏與市場平台","summary":"以 Notion 驅動的收藏品管理庫，整合估值分析、私人存取、排程發布、市場查詢與商務原型。","dates":"2025 年 7 月 - 目前","status":"持續進行中的客戶產品","role":"產品負責人與全端工程師","challenge":"私人卡牌收藏需要同時成為可搜尋的收藏庫、估值儀表板、願望清單與會員限定市場體驗，並讓編輯資料維持容易管理。","contribution":["以 Notion 資料建置靜態網站產生管線，包含匯率快取與排程發布。","設計收藏篩選、估值分析、願望清單、市場查詢、購物、拍賣、購物車與鑑定服務原型。","加入 Supabase Google 身分驗證、獨立授權、管理員審核與受保護的市場彙總 API。"],"technical":["Python 與 Jinja2 建置流程將 Notion 內容轉換為可部署的靜態頁面及可重用局部模板。","Cloudflare Pages 與 Functions 保護私人路由，並提供伺服器端 API，避免洩漏服務憑證。","Supabase Auth 與 Postgres 提供身分及存取邊界；GitHub Actions 每小時重建並排程更新市場資料。"],"architecture":[{"label":"內容來源","detail":"Notion 資料庫保存收藏詮釋資料、研究筆記、價格與願望清單。"},{"label":"建置管線","detail":"Python 擷取並標準化紀錄、快取匯率，再渲染 Jinja2 頁面。"},{"label":"交付","detail":"GitHub Actions 依排程或需求將產生的網站發布至 Cloudflare Pages。"},{"label":"私人服務","detail":"Cloudflare 中介軟體與 Functions 搭配 Supabase Auth／Postgres，保護使用者、管理資料及彙總 API。"}],"outcomes":["建立單一產品介面，整合收藏瀏覽、價值分析、願望清單與身分驗證市場展示。","將編輯型收藏資料與交易導向架構分離，使商務功能能安全演進。","透過僅限伺服器存取的 API，將 T93 市場彙總價值連接至投資工作區。"]}}},{"id":"snkr-psa-automation","category":"data","sortStart":"2026-07","sortEnd":"9999-12","sortUpdated":"2026-08-16","pillKey":"projects.pills.data","icon":"ri-price-tag-3-line","image":"assets/images/project-snkr-psa.svg","imageFit":"cover","chips":["Python","Telegram Bot","SNKRDUNK APIs","Playwright","RapidFuzz","BeautifulSoup"],"content":{"en":{"title":"PSA / SNKRDUNK Card Price Automation","summary":"Multi-route card identification and live PSA10 pricing workflow with Telegram UX, verified mappings, caching, and resilient fallbacks.","dates":"Jul 2026 - Present","status":"Active automation","role":"Data automation & integration engineer","challenge":"PSA API quotas and browser security checks make certificate lookup unreliable, while code-only marketplace search can produce ambiguous card matches. The workflow needed safer identification routes without pretending blocked data sources were dependable.","contribution":["Designed a route hierarchy that prioritizes direct SNKRDUNK IDs, verified mappings, and exact series/card-code matches before falling back to PSA metadata or browser-assisted lookup.","Built a Telegram-first workflow that returns card identity, images, grading-condition prices, market context, and multilingual responses for daily collection use.","Added mapping and history caches, batch summaries, CSV/JSON outputs, diagnostics, and explicit low-confidence or security-check states instead of silently accepting weak matches."],"technical":["Python services use httpx/requests, BeautifulSoup, RapidFuzz, structured mappings, and SNKRDUNK product/condition endpoints for matching and live pricing.","Playwright is retained as a user-controlled browser fallback for public PSA certificate pages; the workflow detects Cloudflare/security pages and does not treat them as certificate data.","Telegram commands, route caches, batch processing, environment-based configuration, and deployment profiles turn the research script into a reusable operational tool."],"architecture":[{"label":"Input","detail":"Series/card code, SNKRDUNK URL/ID, PSA certificate number, or Telegram command enters the router."},{"label":"Resolve","detail":"Verified mappings and exact code matching resolve the canonical SNKRDUNK card; PSA metadata is a fallback rather than the default dependency."},{"label":"Price & enrich","detail":"SNKRDUNK endpoints return card metadata, thumbnails, condition prices, and current PSA10 market data."},{"label":"Deliver & cache","detail":"Telegram/CLI output, CSV/JSON summaries, route caches, and diagnostics provide a repeatable user workflow."}],"outcomes":["Reduced dependence on fragile PSA lookups by making series/card-code and verified mapping routes first-class inputs.","Separates canonical card mapping from live price retrieval so cached identity does not become stale market pricing.","Turns failures into explicit review states and diagnostics, improving trust when external sites rate-limit or challenge automated requests."]},"zh":{"title":"PSA / SNKRDUNK 卡牌價格自動化","summary":"多路徑卡牌識別與即時 PSA10 價格流程，整合 Telegram 體驗、已驗證對應、快取與韌性備援。","dates":"2026 年 7 月 - 目前","status":"持續開發的自動化工具","role":"資料自動化與系統整合工程師","challenge":"PSA API 配額與瀏覽器安全驗證使證書查詢不穩定，而只用卡號在市場搜尋也可能產生模糊配對。系統需要更安全的識別路徑，而不能假設受阻的資料來源永遠可靠。","contribution":["設計路由優先序，先使用 SNKRDUNK ID、已驗證對應與精確系列／卡號配對，再視需要退回 PSA metadata 或瀏覽器輔助查詢。","建立以 Telegram 為主要入口的工作流程，回傳卡片身分、圖片、不同鑑定條件價格、市場資訊與多語回覆，支援日常收藏使用。","加入對應與歷史快取、批次摘要、CSV／JSON 輸出、診斷工具，以及明確的低信心或安全驗證狀態，避免默默接受錯誤配對。"],"technical":["Python 服務使用 httpx／requests、BeautifulSoup、RapidFuzz、結構化 mapping 與 SNKRDUNK 商品／條件端點進行卡牌配對與即時價格取得。","保留 Playwright 作為使用者可控制的 PSA 公開證書頁瀏覽器備援；流程會辨識 Cloudflare／安全驗證頁，且不會把它當成證書資料。","Telegram 指令、路由快取、批次處理、環境變數設定與部署 profile，將研究腳本轉成可重複使用的作業工具。"],"architecture":[{"label":"輸入","detail":"系列／卡號、SNKRDUNK URL／ID、PSA 證書號碼或 Telegram 指令進入路由層。"},{"label":"識別","detail":"已驗證 mapping 與精確卡號比對解析 canonical SNKRDUNK 卡片；PSA metadata 作為備援而非主要依賴。"},{"label":"價格與補充","detail":"SNKRDUNK 端點回傳卡片 metadata、縮圖、不同條件價格與即時 PSA10 市場資料。"},{"label":"交付與快取","detail":"Telegram／CLI 回覆、CSV／JSON 摘要、路由快取與診斷資訊形成可重複的使用流程。"}],"outcomes":["將系列／卡號與已驗證 mapping 提升為主要輸入，降低對不穩定 PSA 查詢的依賴。","把 canonical 卡片對應與即時價格取得分離，避免身分快取變成過期的市場價格。","把外部網站限流或安全驗證轉成明確覆核狀態與診斷資訊，提高整體可信度。"]}}},{"id":"shipping-assistant","category":"web","sortStart":"2026-04","sortEnd":"2026-05","pillKey":"projects.pills.web","icon":"ri-qr-scan-2-line","image":"assets/images/project-shipping-assistant.png","chips":["FastAPI","SQLite","GS1 UDI","Excel","Docker","Integration Tests"],"content":{"en":{"title":"UDI Shipping Assistance System","summary":"Operational scanning workflow that imports shipment plans, validates GS1 UDI, flags exceptions, and exports auditable completion records.","dates":"Apr 2026 - May 2026","status":"Client operational system","role":"Solution architect & full-stack engineer","challenge":"Daily shipping teams needed a safer way to import shipment plans, scan medical-product UDI codes, catch over-scans or mismatches, and produce an auditable end-of-day result.","contribution":["Modeled the shipment workflow from plan import through order selection, scan validation, review, submission, and final export.","Built GS1 Element String, HRI, and Digital Link parsing with internal-product mapping and explicit exception states.","Added SQLite persistence, Excel export, database backup, runtime configuration, feature tiers, license handling, Docker packaging, and integration tests."],"technical":["FastAPI exposes a versioned operational API and serves a focused single-page scanning interface.","Browser session state keeps in-progress scans temporary; only confirmed orders are committed to SQLite.","Service modules separate plan import, UDI mapping, validation, submission, reporting, and launcher behavior."],"architecture":[{"label":"Input","detail":"CSV/XLSX shipment plan and scanned GS1 UDI strings enter the operator workspace."},{"label":"Validation","detail":"UDI parser and mapping data resolve GTIN/UDI-DI, part number, item, and expected quantity."},{"label":"Workflow API","detail":"FastAPI services manage previews, exception states, submissions, statistics, and session reset."},{"label":"Records","detail":"Confirmed results persist to SQLite; Excel summaries and a database backup are exported at close."}],"outcomes":["Turns scan exceptions into explicit operator decisions instead of silent shipping errors.","Provides auditable order history, daily statistics, Excel settlement, and backup artifacts.","Includes route-level unit and real HTTP integration coverage for the operational API."]},"zh":{"title":"UDI 出貨輔助系統","summary":"匯入出貨計畫、驗證 GS1 UDI、標示例外，並輸出可稽核完成紀錄的作業系統。","dates":"2026 年 4 月 - 2026 年 5 月","status":"客戶作業系統","role":"解決方案架構師與全端工程師","challenge":"每日出貨團隊需要更安全的方式匯入出貨計畫、掃描醫療產品 UDI、攔截超量掃描或不符項目，並產生可稽核的日終結果。","contribution":["建立從計畫匯入、訂單選擇、掃描驗證、覆核、送出到最終匯出的完整出貨流程模型。","建置 GS1 Element String、HRI 與 Digital Link 解析，整合內部產品對應及明確例外狀態。","加入 SQLite 持久化、Excel 匯出、資料庫備份、執行設定、功能分級、授權處理、Docker 封裝與整合測試。"],"technical":["FastAPI 提供版本化作業 API，並服務專注於掃描工作的單頁介面。","瀏覽器工作階段狀態暫存進行中的掃描，只有確認後的訂單才寫入 SQLite。","服務模組分離計畫匯入、UDI 對應、驗證、送出、報告與啟動器行為。"],"architecture":[{"label":"輸入","detail":"CSV／XLSX 出貨計畫與掃描的 GS1 UDI 字串進入操作員工作區。"},{"label":"驗證","detail":"UDI 解析器與對應資料解析 GTIN／UDI-DI、料號、品項與預期數量。"},{"label":"工作流程 API","detail":"FastAPI 服務管理預覽、例外狀態、送出、統計與工作階段重設。"},{"label":"紀錄","detail":"確認結果保存至 SQLite；結束作業時匯出 Excel 摘要與資料庫備份。"}],"outcomes":["將掃描例外轉換為明確的操作員決策，避免成為未被發現的出貨錯誤。","提供可稽核訂單歷程、每日統計、Excel 結算與備份檔案。","作業 API 具備路由層單元測試與真實 HTTP 整合測試。"]}}},{"id":"udi-decoder","category":"data","sortStart":"2026-03","sortEnd":"2026-04","pillKey":"projects.pills.data","icon":"ri-qr-scan-2-line","image":"assets/images/project-udi-decoder.webp","imageFit":"cover","chips":["Python","OpenCV","ZXing","pylibdmtx","GS1 UDI","Benchmarking"],"content":{"en":{"title":"Multi-box UDI Data Matrix Decoder","summary":"Benchmark-driven computer-vision POC for decoding dense carton images into GS1 business fields with safe PASS/REVIEW handling.","dates":"Mar 2026 - Apr 2026","status":"Client computer-vision POC","role":"Computer-vision & data engineer","challenge":"Dense shipping photos can contain many small Data Matrix codes with perspective, occlusion, and repeated cartons. Missing a code must lead to review rather than an unsafe automatic pass.","contribution":["Developed a multi-box detection and local-ROI search pipeline tuned for lower-band Data Matrix placement on cartons.","Combined multiple decoder engines, GS1 parsing, product mapping, density-aware rescue budgets, and annotated artifact export.","Created benchmark histories and PASS/REVIEW gates based on expected counts and decoded completeness."],"technical":["Candidate boxes are ranked toward complete carton hypotheses, then local regions are searched with scale and scene-density aware budgets.","Decoded content is normalized from GS1 element strings or Digital Links into business fields and mapped to internal products.","Every run can emit JSON, CSV, candidate data, attempt summaries, benchmark snapshots, and annotated review images."],"architecture":[{"label":"Image","detail":"Whole shipping image enters product-box proposal and ranking."},{"label":"ROI search","detail":"Per-box lower-band and rescue strategies generate Data Matrix candidates."},{"label":"Decode & parse","detail":"ZXing/pylibdmtx decode symbols; GS1 parsing extracts DI, dates, lot, and serial fields."},{"label":"Business output","detail":"Mapping enrichment, expected-count gate, JSON/CSV artifacts, and annotated review support PASS or REVIEW."}],"outcomes":["Passed the documented fixed five-image suite at 5/5, 5/5, 7/7, 8/8, and 12/12 decoded symbols.","Established a stronger dense-scene baseline with 47 decoded symbols on the recorded reference image.","Communicates POC limitations and routes incomplete recognition to review rather than claiming universal recall."]},"zh":{"title":"多箱 UDI Data Matrix 解碼器","summary":"以基準測試驅動的電腦視覺概念驗證，將高密度紙箱影像解碼為 GS1 業務欄位，並以 PASS／REVIEW 安全分流。","dates":"2026 年 3 月 - 2026 年 4 月","status":"客戶電腦視覺 POC","role":"電腦視覺與資料工程師","challenge":"高密度出貨照片可能包含大量尺寸很小、具有透視變形、遮擋及重複紙箱的 Data Matrix。若漏讀任何代碼，系統必須轉交人工覆核，而不能不安全地自動通過。","contribution":["開發多紙箱偵測與局部感興趣區域搜尋管線，針對紙箱下方區域的 Data Matrix 位置進行調校。","整合多種解碼引擎、GS1 解析、產品對應、依密度調整的補救預算與標註檔案匯出。","建立基準測試歷程，並依預期數量與解碼完整度設定 PASS／REVIEW 閘門。"],"technical":["候選紙箱依完整紙箱假設排序，再以縮放比例與場景密度感知的預算搜尋局部區域。","將 GS1 元素字串或 Digital Link 解碼內容標準化為業務欄位，並對應內部產品。","每次執行可輸出 JSON、CSV、候選資料、嘗試摘要、基準快照與供覆核使用的標註影像。"],"architecture":[{"label":"影像","detail":"完整出貨影像進入產品紙箱候選產生與排序流程。"},{"label":"區域搜尋","detail":"針對每個紙箱的下方區域與補救策略產生 Data Matrix 候選。"},{"label":"解碼與解析","detail":"ZXing 與 pylibdmtx 解碼符號；GS1 解析器擷取 DI、日期、批號與序號。"},{"label":"業務輸出","detail":"產品對應補充、預期數量閘門、JSON／CSV 檔案與標註覆核共同支援 PASS 或 REVIEW。"}],"outcomes":["在記錄的固定五張影像測試集中，分別達成 5／5、5／5、7／7、8／8 與 12／12 個符號解碼。","在記錄的參考影像上解碼 47 個符號，建立更強的高密度場景基準。","清楚傳達概念驗證限制，並將不完整辨識轉交覆核，而非宣稱能涵蓋所有情況。"]}}},{"id":"market-888","category":"web","sortStart":"2026-02","sortEnd":"2026-03","pillKey":"projects.pills.web","icon":"ri-store-2-line","image":"assets/images/project-888-market.png","chips":["Vue 3","Express","MySQL","JWT","PDFKit","Docker"],"content":{"en":{"title":"888 Card Market Platform","summary":"Full-stack vendor reservation and administration system with booth availability, rental inventory, and generated contracts.","dates":"Feb 2026 - Mar 2026","status":"Client full-stack system","role":"Solution architect & full-stack engineer","challenge":"A physical card market needed one system for brand presentation, vendor onboarding, booth availability, reservations, rental extras, contract generation, and staff administration.","contribution":["Designed the vendor journey from registration and login through date/booth selection, equipment rental, reservation, and contract creation.","Built role-protected admin operations for users, bookings, contracts, open dates, rental inventory, and CSV exchange.","Containerized the Vue client, Node API, and MySQL database with an optional Cloudflare tunnel for demonstrations."],"technical":["Vue 3/Vite single-page frontend with Pinia and route-based Home, Reserve, and Admin experiences.","Express/Sequelize API handles JWT auth, availability, reservations, staff roles, uploads, and management endpoints.","PDFKit generates Chinese reservation contracts; Docker volumes preserve contracts and MySQL data."],"architecture":[{"label":"Client","detail":"Vue SPA presents the brand site, vendor reservation flow, and role-aware administration."},{"label":"API","detail":"Express validates identity and coordinates booth, date, rental, reservation, and admin services."},{"label":"Domain data","detail":"Sequelize persists members, availability, reservations, and configuration in MySQL."},{"label":"Documents & delivery","detail":"PDFKit creates contracts in persistent storage; Docker Compose runs client, API, database, and optional tunnel."}],"outcomes":["Delivered an end-to-end demonstrator rather than a disconnected marketing page and admin mockup.","Automated reservation contracts and centralized the operational settings staff need to run open market dates.","Defined a clear extension path for payments, e-signature, audit logs, object storage, and commerce modules."]},"zh":{"title":"888 卡牌市集平台","summary":"全端攤商預約與管理系統，整合攤位可用性、租賃庫存與合約產生。","dates":"2026 年 2 月 - 2026 年 3 月","status":"客戶全端系統","role":"解決方案架構師與全端工程師","challenge":"實體卡牌市集需要一套系統，統一處理品牌展示、攤商加入、攤位可用性、預約、加租設備、合約產生與員工管理。","contribution":["設計從註冊登入、日期與攤位選擇、設備租借，到預約及合約建立的完整攤商流程。","建置角色權限保護的後台作業，管理使用者、預約、合約、開放日期、租賃庫存與 CSV 交換。","將 Vue 用戶端、Node API 與 MySQL 資料庫容器化，並提供選用的 Cloudflare Tunnel 進行展示。"],"technical":["以 Vue 3、Vite 與 Pinia 建立單頁前端，並透過路由區分首頁、預約與管理體驗。","Express 與 Sequelize API 處理 JWT 驗證、可用性、預約、員工角色、上傳及管理端點。","PDFKit 產生中文預約合約，Docker Volume 保存合約與 MySQL 資料。"],"architecture":[{"label":"用戶端","detail":"Vue 單頁應用呈現品牌網站、攤商預約流程與依角色顯示的管理介面。"},{"label":"API","detail":"Express 驗證身分，並協調攤位、日期、租賃、預約與後台服務。"},{"label":"領域資料","detail":"Sequelize 將會員、可用性、預約與設定資料保存至 MySQL。"},{"label":"文件與交付","detail":"PDFKit 將合約存入持久化儲存空間；Docker Compose 啟動用戶端、API、資料庫與選用通道。"}],"outcomes":["交付端到端展示系統，而非彼此分離的行銷頁面與後台模型。","自動產生預約合約，並集中管理營運市集開放日期所需的設定。","為金流、電子簽章、稽核紀錄、物件儲存與商務模組定義清楚的擴充路徑。"]}}},{"id":"production-copilot","category":"genai","sortStart":"2025-11","sortEnd":"2025-12","sortUpdated":"2025-12-29","pillKey":"projects.pills.genai","icon":"ri-robot-2-line","image":"assets/images/project-production-copilot-v2.png","chips":["FastAPI","Agentic RAG","Postgres","Neo4j","Chroma","Ollama","Chainlit","Docker"],"content":{"en":{"title":"Production Planning Copilot","summary":"Assistant that transforms product specs into optimized production plans with domain RAG and safety rails.","dates":"Nov 2025 - Dec 2025","status":"Client AI demonstrator","role":"GenAI architect & backend engineer","challenge":"Production planners need to query schedules, facts, constraints, and operating knowledge in natural language without letting an LLM invent production data.","contribution":["Designed an agentic orchestration layer that routes questions to relational, graph, or vector tools.","Built multilingual question/answer pivots, deterministic fallback behavior, seed data, and startup automation.","Containerized the complete demonstration stack with isolated API and Chainlit dependencies."],"technical":["Postgres stores operational facts and schedules; Neo4j represents semantic metadata and relationships.","Chroma retrieves planning documents while Ollama provides local embeddings and optional model serving.","FastAPI orchestrates Graph-to-SQL and Graph-to-Vector tools; Chainlit provides the conversational demo interface."],"architecture":[{"label":"Interface","detail":"Chainlit accepts multilingual planning questions and displays grounded responses."},{"label":"Orchestration","detail":"FastAPI agent classifies intent and routes work to graph, SQL, vector, or translation tools."},{"label":"Knowledge","detail":"Postgres facts, Neo4j semantics, Chroma documents, and seeded rules provide bounded context."},{"label":"Runtime","detail":"Docker Compose coordinates API, UI, databases, vector store, and local Ollama services."}],"outcomes":["Demonstrates how LLM interaction can be grounded in operational systems rather than free-form generation.","Keeps the demo functional with deterministic templates when external model credentials are unavailable.","Separates components and ports so a second stack can run without dependency or service collisions."]},"zh":{"title":"生產規劃 Copilot","summary":"以領域 RAG 與防護機制，將產品規格轉成最佳化生產計畫的助理。","dates":"2025 年 11 月 - 2025 年 12 月","status":"客戶 AI 展示系統","role":"生成式 AI 架構師與後端工程師","challenge":"生產規劃人員需要用自然語言查詢排程、事實、限制與作業知識，同時避免大型語言模型虛構生產資料。","contribution":["設計代理式編排層，依問題將工作路由至關聯式、圖譜或向量工具。","建置多語問答轉換、確定性備援行為、種子資料與啟動自動化。","將完整展示技術堆疊容器化，並隔離 API 與 Chainlit 相依套件。"],"technical":["Postgres 儲存營運事實與排程，Neo4j 表達語意詮釋資料與關係。","Chroma 檢索規劃文件，Ollama 提供本地嵌入與選用的模型服務。","FastAPI 編排 Graph-to-SQL 與 Graph-to-Vector 工具，Chainlit 提供對話式展示介面。"],"architecture":[{"label":"介面","detail":"Chainlit 接收多語規劃問題，並顯示具有依據的回覆。"},{"label":"編排","detail":"FastAPI 代理判斷意圖，並將工作路由至圖譜、SQL、向量或翻譯工具。"},{"label":"知識","detail":"Postgres 事實、Neo4j 語意、Chroma 文件與預設規則共同提供受限上下文。"},{"label":"執行環境","detail":"Docker Compose 協調 API、介面、資料庫、向量儲存與本地 Ollama 服務。"}],"outcomes":["展示如何將 LLM 互動建立在營運系統的事實上，而非自由生成。","當外部模型憑證不可用時，仍以確定性範本維持展示功能。","分離元件與連接埠，使第二套技術堆疊也能執行而不產生相依或服務衝突。"]}}},{"id":"ollama-docker","category":"genai","sortStart":"2024-04","sortEnd":"2025-03","pillKey":"projects.pills.genai","icon":"ri-server-line","image":"assets/images/project-ollama-docker-v2.webp","chips":["Ollama","2 × NVIDIA A40","Docker Compose","Python","REST API"],"links":[{"label":"Docker Compose reference (fork)","url":"https://github.com/adam951502/ollama-docker","icon":"ri-github-line"},{"label":"NetLLMBench · dual-A40 measurements","url":"https://mediatum.ub.tum.de/doc/1759791/kcf28g7qtggkzwspep8jmpn6z.netllmbench.pdf#page=4","icon":"ri-file-chart-line"}],"content":{"en":{"title":"On-Premises LLM Hosting with Ollama","summary":"Internal LLM hosting for sensitive R&D data with Ollama, Docker Compose, and two NVIDIA A40 GPUs.","dates":"Apr 2024 - Mar 2025","status":"Internal inference deployment","role":"Backend & DevOps engineer","challenge":"Defence R&D, civil security research (including HERAKLION’s municipal resilience and crisis management work), and automotive R&D needed a way to use local models with sensitive documents and engineering data. The hosting setup kept inference and model storage within the organisation’s infrastructure.","contribution":["Adapted an open-source Docker Compose setup for internal Ollama model serving.","Configured the GPU-backed runtime for an on-premises server with two NVIDIA A40 cards.","Documented model startup, persistent storage, and the internal API path so teams could reproduce and reuse the setup."],"technical":["Two NVIDIA A40 GPUs provide 48 GB of VRAM each, for 96 GB of total nominal GPU memory.","Docker Compose defines the runtime, service network, and persistent volumes. Python applications access models through the Ollama API.","In a published NetLLMBench test using Ollama and 2 × A40, Llama 3 70B (8-bit) generated about 7.5 tokens/s and Llama 3 8B (FP16) about 33 tokens/s. These figures refer to the external test setup."],"architecture":[{"label":"Internal applications","detail":"Engineering tools send prompts to the hosted model endpoint from within the organisation’s environment."},{"label":"Application integration","detail":"Python clients call the Ollama API to request model inference and receive responses."},{"label":"GPU model runtime","detail":"Containerised Ollama runs on a server equipped with two NVIDIA A40 GPUs."},{"label":"Persistent model storage","detail":"Docker volumes keep model files on the server across container restarts."}],"outcomes":["Enabled teams working with sensitive R&D data to run LLM inference on premises.","Provided documented model hosting for internal applications and local RAG prototypes."]},"zh":{"title":"Ollama 地端大型語言模型部署","summary":"在內部伺服器上以 Ollama、Docker Compose 與兩張 NVIDIA A40 提供大型語言模型推論，支援涉及敏感資料的研發工作。","dates":"2024 年 4 月 - 2025 年 3 月","status":"內部推論服務部署","role":"後端與 DevOps 工程師","challenge":"國防研發、民用安全研究（包含 HERAKLION 的地方韌性與危機管理），以及汽車研發都需要在使用敏感文件與工程資料時運行本地模型。部署將推論服務與模型儲存留在組織自己的基礎設施內。","contribution":["以開源 Docker Compose 設定為基礎，調整成供內部使用的 Ollama 模型服務。","為配有兩張 NVIDIA A40 的地端伺服器設定 GPU 推論環境。","記錄模型啟動、持久化儲存與內部 API 的使用方式，讓團隊能重建並重複使用這套部署。"],"technical":["兩張 NVIDIA A40 各有 48 GB 視訊記憶體，標稱合計 96 GB。","以 Docker Compose 管理執行環境、服務網路與持久化儲存。Python 應用程式透過 Ollama API 呼叫模型。","NetLLMBench 的公開研究使用雙 A40 與 Ollama 測試，Llama 3 70B（8 位元量化）約 7.5 token／秒，Llama 3 8B（FP16）約 33 token／秒。這些數字為該實驗環境的參考值。"],"architecture":[{"label":"內部應用程式","detail":"工程工具從組織內部環境將提示詞送至模型服務。"},{"label":"應用程式整合","detail":"Python 用戶端透過 Ollama API 送出推論請求並接收回覆。"},{"label":"GPU 模型執行環境","detail":"Ollama 容器運行於配有兩張 NVIDIA A40 的伺服器。"},{"label":"持久化模型儲存","detail":"Docker Volume 將模型檔案保留在伺服器上，容器重啟後仍可使用。"}],"outcomes":["讓處理敏感研發資料的團隊能在地端執行大型語言模型推論。","為內部應用與本地 RAG 原型提供有文件可循的模型部署環境。"]}}},{"id":"chatbot","category":"genai","sortStart":"2024-10","sortEnd":"2025-10","pillKey":"projects.pills.genai","icon":"ri-robot-2-line","image":"assets/images/project-automotive-rd-cover.webp","imageFit":"cover","chips":["RAG","GraphRAG","Chainlit","Ollama","Docker"],"content":{"en":{"title":"Automotive R&D Assistant Chatbot","summary":"Recommender system with retrieval, grounding, and policy-aware responses for automotive R&D.","dates":"Oct 2024 - Oct 2025","status":"Applied R&D demonstrator","role":"GenAI & knowledge engineer","challenge":"Automotive R&D users needed a private assistant that could retrieve engineering evidence, preserve internal knowledge boundaries, and provide useful answers without sending sensitive content to a public model service.","contribution":["Designed local-first RAG and GraphRAG retrieval over domain documents and structured knowledge.","Built the Chainlit conversational experience, retrieval pipeline, prompt controls, and Docker runtime.","Connected LLM, graph, vector, and document services behind a modular Python application."],"technical":["Ollama provides local model execution; vector retrieval and graph relationships contribute evidence.","Python orchestration combines query understanding, retrieval, context assembly, and response generation.","Chainlit delivers the chat UI while Docker keeps the full environment reproducible on-premises."],"architecture":[{"label":"Conversation","detail":"Chainlit captures engineering questions and displays sources and answers."},{"label":"Retrieval","detail":"RAG and GraphRAG search documents, metadata, and knowledge relationships."},{"label":"Generation","detail":"A local Ollama model receives bounded evidence and domain prompt instructions."},{"label":"Deployment","detail":"Docker services keep data, application, and model execution inside the controlled environment."}],"outcomes":["Demonstrated private, grounded GenAI assistance for engineering work rather than a generic chatbot.","Combined document retrieval and graph relationships to improve traceability and context.","Created an on-premises-friendly architecture aligned with sensitive R&D constraints."]},"zh":{"title":"汽車研發助理聊天機器人","summary":"為汽車研發打造具檢索、溯源與政策約束的推薦助理。","dates":"2024 年 10 月 - 2025 年 10 月","status":"應用研發展示原型","role":"生成式 AI 與知識工程師","challenge":"汽車研發人員需要一套私有助理，既能檢索工程證據、維持內部知識邊界，又不必將敏感內容傳送至公有模型服務。","contribution":["針對領域文件與結構化知識，設計以本地運作為優先的 RAG 與 GraphRAG 檢索流程。","建置 Chainlit 對話體驗、檢索管線、提示詞控制與 Docker 執行環境。","以模組化 Python 應用程式串接大型語言模型、圖譜、向量與文件服務。"],"technical":["Ollama 負責本地模型推論，並由向量檢索與圖譜關係共同提供證據。","Python 編排層整合查詢理解、檢索、上下文組裝與回覆生成。","Chainlit 提供聊天介面，Docker 則確保完整環境可在內部部署並重現。"],"architecture":[{"label":"對話","detail":"Chainlit 接收工程問題，並呈現來源與回答。"},{"label":"檢索","detail":"RAG 與 GraphRAG 搜尋文件、詮釋資料及知識關係。"},{"label":"生成","detail":"本地 Ollama 模型只接收受限證據與領域提示詞指令。"},{"label":"部署","detail":"Docker 服務讓資料、應用程式與模型推論都留在受控環境內。"}],"outcomes":["展示適用於工程工作的私有且具依據之生成式 AI 助理，而非一般聊天機器人。","結合文件檢索與圖譜關係，提升可追溯性與上下文品質。","建立符合敏感研發限制、適合內部部署的系統架構。"]}}},{"id":"heraklion","category":"data","sortStart":"2022-03","sortEnd":"2025-10","pillKey":"projects.pills.data","icon":"ri-database-2-line","image":"assets/images/project-heraklion-4-3.jpg","imageFit":"cover","chips":["Python","Knowledge Graph","SPARQL","ETL","CI/CD"],"links":[{"label":"Project site","url":"https://www.heraklion-projekt.de/","icon":"ri-external-link-line"},{"label":"Video","url":"https://www.youtube.com/watch?v=2JG96MAhk3w","icon":"ri-youtube-line"}],"content":{"en":{"title":"HERAKLION","summary":"A resilience data space for municipal crisis preparedness and response, integrating heterogeneous data and a knowledge graph.","dates":"Mar 2022 - Oct 2025","status":"Research data space","role":"Backend, data & knowledge engineer","challenge":"Crisis and resilience stakeholders needed to exchange heterogeneous data with shared meaning, provenance, and reusable analytics across organizational boundaries.","contribution":["Developed Python data-provider and metadata-extraction components for the resilience data space.","Modeled semantic concepts with ontologies and knowledge graphs, then queried them through SPARQL workflows.","Contributed requirements, API delivery, CI/CD, documentation, and agile coordination across the project."],"technical":["Python ETL and APIs normalize source data and publish interoperable metadata.","Ontology and graph layers provide shared semantics and queryable relationships.","Containerized services and CI/CD support repeatable integration across project partners."],"architecture":[{"label":"Providers","detail":"Partner systems publish domain data and descriptive metadata."},{"label":"Interoperability","detail":"Python pipelines normalize payloads and align them to shared semantic models."},{"label":"Data space","detail":"Connector and governance services exchange data while retaining provenance and control."},{"label":"Knowledge & apps","detail":"Ontologies, graphs, SPARQL analytics, and resilience applications consume the integrated data."}],"outcomes":["Delivered reusable data and semantic components in a multi-partner research setting.","Connected backend engineering with ontology, graph, requirements, and delivery responsibilities.","Supported data-driven resilience analysis while preserving the architecture of a distributed data space."]},"zh":{"title":"HERAKLION","summary":"用於地方政府危機整備與應變的韌性資料空間，整合不同來源的資料與知識圖譜。","dates":"2022 年 3 月 - 2025 年 10 月","status":"研究資料空間","role":"後端、資料與知識工程師","challenge":"危機管理與韌性領域的利害關係人需要跨組織交換異質資料，同時維持共同語意、資料來源與可重用分析能力。","contribution":["為韌性資料空間開發 Python 資料提供者與詮釋資料擷取元件。","以本體與知識圖譜建模語意概念，並透過 SPARQL 工作流程查詢。","參與需求分析、API 交付、CI/CD、文件撰寫與跨團隊敏捷協作。"],"technical":["Python ETL 與 API 將來源資料標準化，並發布可互通的詮釋資料。","本體與圖譜層提供共同語意與可查詢的關係。","容器化服務與 CI/CD 支援專案夥伴之間可重複的系統整合。"],"architecture":[{"label":"資料提供者","detail":"合作夥伴系統發布領域資料與描述性詮釋資料。"},{"label":"互通層","detail":"Python 管線標準化資料內容，並對齊共同語意模型。"},{"label":"資料空間","detail":"連接器與治理服務交換資料，同時保留來源與控制權。"},{"label":"知識與應用","detail":"本體、圖譜、SPARQL 分析與韌性應用程式使用整合後的資料。"}],"outcomes":["在多夥伴研究環境中交付可重用的資料與語意元件。","將後端工程與本體、圖譜、需求及交付責任整合。","在維持分散式資料空間架構的同時，支援資料驅動的韌性分析。"]}}},{"id":"ecommerce","category":"web","sortStart":"2023-05","sortEnd":"2024-05","pillKey":"projects.pills.web","icon":"ri-global-line","image":"assets/images/project-aurore-website.webp","chips":["E-commerce","Payments","Analytics","SEO","Growth"],"content":{"en":{"title":"E-commerce Platform","summary":"Shop build, payments, and marketing analytics for Aurore Collection.","dates":"May 2023 - May 2024","status":"Founder-led product","role":"Co-founder, product owner & web builder","challenge":"A new jewelry brand needed a credible online storefront and an operating model that connected discovery, checkout, fulfillment, analytics, and marketing experiments.","contribution":["Owned the product from business model and site structure through launch, payments, content, and fulfillment.","Implemented analytics and conversion tracking to support marketing decisions.","Coordinated a lean remote team, vendors, and ongoing product operations."],"technical":["Responsive storefront and structured product content supported search, browsing, and checkout.","Payment, fulfillment, and analytics services formed the operational commerce stack.","Campaign and conversion signals fed iterative content and growth decisions."],"architecture":[{"label":"Acquisition","detail":"Social, campaign, and search traffic lands on product and collection content."},{"label":"Storefront","detail":"Responsive catalog, product detail, cart, and checkout guide purchase decisions."},{"label":"Commerce services","detail":"Payments, order handling, fulfillment, and customer communication support operations."},{"label":"Learning loop","detail":"Analytics and conversion tracking inform marketing and product iteration."}],"outcomes":["Launched a complete commerce experience rather than only a brand site.","Demonstrated product ownership across design, implementation, operations, marketing, and team coordination.","Used evidence from analytics to guide growth experiments and conversion work."]},"zh":{"title":"Aurore 電商平台","summary":"為 Aurore Collection 建立商店、金流與成長分析。","dates":"2023 年 5 月 - 2024 年 5 月","status":"創辦人主導產品","role":"共同創辦人、產品負責人與網站開發者","challenge":"新創珠寶品牌需要可信賴的線上商店，以及串連品牌探索、結帳、履約、分析與行銷實驗的營運模式。","contribution":["從商業模式、網站架構到上線、金流、內容與履約，全程負責產品。","實作分析與轉換追蹤，支援行銷決策。","協調精實遠端團隊、供應商與日常產品營運。"],"technical":["響應式商店與結構化商品內容支援搜尋、瀏覽與結帳流程。","金流、履約與分析服務構成電商營運技術堆疊。","活動與轉換訊號回饋至內容迭代與成長決策。"],"architecture":[{"label":"流量獲取","detail":"社群、廣告活動與搜尋流量導向商品及系列內容。"},{"label":"商店前台","detail":"響應式目錄、商品詳情、購物車與結帳流程協助購買決策。"},{"label":"商務服務","detail":"金流、訂單處理、履約與顧客溝通支援日常營運。"},{"label":"學習迴圈","detail":"分析與轉換追蹤結果用於行銷及產品迭代。"}],"outcomes":["推出完整電商體驗，而不只是品牌形象網站。","展現橫跨設計、實作、營運、行銷與團隊協調的產品負責能力。","以分析證據引導成長實驗與轉換優化。"]}}},{"id":"union","category":"web","sortStart":"2023-02","sortEnd":"2023-03","pillKey":"projects.pills.web","icon":"ri-global-line","image":"assets/images/project-union-website.png","architectureImage":"assets/projects/website-union.png","chips":["HTML","CSS","JavaScript","AWS Amplify","GitHub"],"links":[{"label":"Live site","url":"https://www.zhflu.org/","icon":"ri-external-link-line"}],"content":{"en":{"title":"ZHFLU-Union Website","summary":"Union information site with clear navigation and member resources.","dates":"Feb 2023 - Mar 2023","status":"Public information site","role":"Frontend & deployment engineer","challenge":"A labor union needed an accessible public information hub that members could navigate easily and maintain through a simple deployment workflow.","contribution":["Designed and built the responsive information architecture, content pages, and interaction patterns.","Connected GitHub source control to AWS Amplify deployment and the production domain.","Structured member resources so important information could be found without a complex CMS."],"technical":["Static HTML/CSS/JavaScript keeps the public site fast, portable, and inexpensive to operate.","GitHub provides versioned content and code; AWS Amplify builds and deploys each approved update.","Domain routing exposes the published site to members and the public."],"architecture":[{"label":"Source","detail":"Website code and content are versioned in GitHub."},{"label":"Build","detail":"AWS Amplify detects changes and produces the static deployment."},{"label":"Hosting","detail":"Amplify serves the generated assets through managed web infrastructure."},{"label":"Domain","detail":"DNS connects the public zhflu.org address to the hosted site."}],"outcomes":["Delivered a responsive public resource for union information and member content.","Established a straightforward source-to-production deployment path.","Kept operations simple by choosing static delivery for a content-focused requirement."]},"zh":{"title":"中華職工總工會網站","summary":"為工會打造清晰導覽與會員資源的資訊網站。","dates":"2023 年 2 月 - 2023 年 3 月","status":"公開資訊網站","role":"前端與部署工程師","challenge":"工會需要易於瀏覽的公共資訊中心，讓會員能快速找到內容，並透過簡單部署流程維護網站。","contribution":["設計並建立響應式資訊架構、內容頁面與互動模式。","將 GitHub 原始碼控制串接 AWS Amplify 部署與正式網域。","整理會員資源，讓重要資訊不需複雜 CMS 也能容易被找到。"],"technical":["靜態 HTML／CSS／JavaScript 讓公開網站維持快速、可攜且低營運成本。","GitHub 提供版本化內容與程式碼；AWS Amplify 建置並部署每次核准的更新。","網域路由將已發布網站提供給會員與一般大眾。"],"architecture":[{"label":"原始碼","detail":"網站程式碼與內容在 GitHub 中進行版本控制。"},{"label":"建置","detail":"AWS Amplify 偵測變更並產生靜態部署。"},{"label":"託管","detail":"Amplify 透過受管理的網站基礎設施提供產生後的檔案。"},{"label":"網域","detail":"DNS 將公開的 zhflu.org 網址連接至託管網站。"}],"outcomes":["交付響應式公共資源，提供工會資訊與會員內容。","建立清楚直接的原始碼至正式環境部署路徑。","針對內容導向需求選擇靜態交付，維持簡單營運。"]}}},{"id":"xor","category":"data","sortStart":"2022-04","sortEnd":"2022-04","pillKey":"projects.pills.data","icon":"ri-database-2-line","image":"assets/images/project-xor-neural-network-cover.webp","imageFit":"cover","chips":["Python","NumPy","Neural Networks","Visualization"],"links":[{"label":"GitHub","url":"https://github.com/adam951502/Neural-Networks-for-XOR-Logic-Prediction","icon":"ri-github-line"}],"content":{"en":{"title":"NNs for XOR-Logic Prediction","summary":"Small neural net demo for logical gates with lightweight visualization.","dates":"Apr 2022","status":"Learning demonstrator","role":"Machine-learning engineer","challenge":"XOR is not linearly separable, so it is a compact way to demonstrate why a single perceptron fails and how hidden layers learn nonlinear decision boundaries.","contribution":["Implemented and compared simple neural-network structures for logic prediction.","Visualized training behavior and predictions in a small reproducible demonstration.","Documented the experiment as a public learning repository."],"technical":["NumPy represents inputs, weights, activations, loss, and parameter updates.","A hidden layer introduces nonlinear features required to separate XOR classes.","Plots and predictions make training behavior inspectable rather than presenting only final accuracy."],"architecture":[{"label":"Inputs","detail":"Binary pairs and expected XOR labels form the training set."},{"label":"Model","detail":"A multilayer perceptron applies weighted transforms and nonlinear activations."},{"label":"Learning","detail":"Loss gradients update network parameters over repeated epochs."},{"label":"Evidence","detail":"Predictions and visualizations show whether the learned boundary solves XOR."}],"outcomes":["Demonstrates the practical difference between linear and nonlinear models.","Provides a concise public artifact for core neural-network understanding.","Shows the ability to explain model behavior with visual evidence."]},"zh":{"title":"XOR 邏輯預測神經網路","summary":"以輕量視覺化展示邏輯閘的神經網路示範。","dates":"2022 年 4 月","status":"學習展示","role":"機器學習工程師","challenge":"XOR 無法線性分離，因此很適合簡潔展示單層感知器為何失效，以及隱藏層如何學習非線性決策邊界。","contribution":["實作並比較用於邏輯預測的簡易神經網路結構。","在小型且可重現的展示中，視覺化訓練行為與預測結果。","將實驗記錄為公開的學習儲存庫。"],"technical":["NumPy 表達輸入、權重、激活函數、損失與參數更新。","隱藏層引入分離 XOR 類別所需的非線性特徵。","圖表與預測讓訓練行為可被檢視，而非只呈現最終準確率。"],"architecture":[{"label":"輸入","detail":"二元數值組合與預期 XOR 標籤構成訓練資料集。"},{"label":"模型","detail":"多層感知器套用加權轉換與非線性激活函數。"},{"label":"學習","detail":"損失梯度在多個訓練週期中更新網路參數。"},{"label":"證據","detail":"預測與視覺化呈現學得的邊界是否能解決 XOR。"}],"outcomes":["展示線性與非線性模型在實務上的差異。","提供簡潔的公開成果，呈現對神經網路核心概念的理解。","展現以視覺證據說明模型行為的能力。"]}}},{"id":"sustrace","category":"data","sortStart":"2021-10","sortEnd":"2022-02","pillKey":"projects.pills.data","icon":"ri-database-2-line","image":"assets/images/project-sustrace.png","imageFit":"cover","chips":["Python","LCA","Ontology","Knowledge Graph","Visualization"],"content":{"en":{"title":"ADAM-SusTrace","summary":"Data pipeline and visualization for sustainability scoring across additive manufacturing processes.","dates":"Oct 2021 - Feb 2022","status":"Sustainability data prototype","role":"Data & knowledge engineer","challenge":"Additive-manufacturing sustainability data spans materials, process steps, energy, and lifecycle impacts, making consistent traceability and comparison difficult.","contribution":["Modeled manufacturing and lifecycle concepts as an ontology and knowledge graph.","Built Python data-processing steps for lifecycle and sustainability indicators.","Created a traceable prototype that connects source data, semantic context, and visual analysis."],"technical":["Process and material records are cleaned and aligned to lifecycle-assessment concepts.","Ontology and graph structures preserve relationships and provenance across manufacturing stages.","Python analytics derive indicators that can be presented in dashboards or reports."],"architecture":[{"label":"Sources","detail":"Material, machine, energy, and process records provide lifecycle evidence."},{"label":"Data pipeline","detail":"Python validates, transforms, and aligns heterogeneous records."},{"label":"Semantic layer","detail":"Ontology and knowledge graph connect products, steps, resources, and impacts."},{"label":"Analysis","detail":"Queries and visualizations expose traceability and sustainability indicators."}],"outcomes":["Established a graph-first foundation for digital traceability in additive manufacturing.","Connected lifecycle assessment with practical data engineering and semantic modeling.","Prepared reusable patterns later applied in larger research and data-space projects."]},"zh":{"title":"ADAM-SusTrace","summary":"為積層製程的永續評分建立資料管線與視覺化。","dates":"2021 年 10 月 - 2022 年 2 月","status":"永續資料原型","role":"資料與知識工程師","challenge":"積層製造的永續資料橫跨材料、製程步驟、能源與生命週期衝擊，使一致的可追溯性與比較變得困難。","contribution":["將製造與生命週期概念建模為本體及知識圖譜。","建立 Python 資料處理步驟，計算生命週期與永續指標。","打造可追溯原型，連結來源資料、語意脈絡與視覺分析。"],"technical":["清理製程與材料紀錄，並對齊生命週期評估概念。","本體與圖譜結構保存跨製造階段的關係與資料來源。","Python 分析產生可呈現在儀表板或報告中的指標。"],"architecture":[{"label":"資料來源","detail":"材料、機台、能源與製程紀錄提供生命週期證據。"},{"label":"資料管線","detail":"Python 驗證、轉換並對齊異質紀錄。"},{"label":"語意層","detail":"本體與知識圖譜連結產品、步驟、資源與衝擊。"},{"label":"分析","detail":"查詢與視覺化呈現可追溯性及永續指標。"}],"outcomes":["為積層製造的數位可追溯性建立以圖譜為核心的基礎。","將生命週期評估與實務資料工程及語意建模連結。","建立可重用模式，並於後續更大型的研究與資料空間專案中延伸應用。"]}}},{"id":"impact","category":"mechanics","sortStart":"2021-03","sortEnd":"2021-09","pillKey":"projects.pills.mechanics","icon":"ri-tools-line","image":"assets/images/project-impact.webp","chips":["LS-DYNA","HyperMesh","FEM","Python","ASTM D7136"],"content":{"en":{"title":"Composite Impact Modeling","summary":"Delamination modeling and visualization for high-speed helicopter components.","dates":"Mar 2021 - Sep 2021","status":"Research simulation","role":"Mechanical simulation engineer","challenge":"Composite helicopter components can sustain internal delamination after impact even when surface damage is limited; simulation needs to reproduce the loading and failure behavior credibly.","contribution":["Prepared composite geometry, mesh, material definitions, contacts, and impact boundary conditions.","Ran LS-DYNA impact analyses aligned with ASTM D7136 test principles.","Used Python to post-process force, energy, displacement, and delamination results."],"technical":["HyperMesh builds and checks the layered finite-element model.","LS-DYNA solves the transient impact response with composite failure and contact behavior.","Python extracts and compares key histories and spatial damage indicators."],"architecture":[{"label":"Model","detail":"Composite layup, geometry, mesh, materials, contacts, and impactor define the simulation."},{"label":"Solve","detail":"LS-DYNA calculates transient stress, deformation, energy, and damage evolution."},{"label":"Post-process","detail":"Python parses solver outputs into comparable engineering indicators."},{"label":"Validate","detail":"Results are reviewed against test setup, physical expectations, and delamination patterns."}],"outcomes":["Produced an interpretable impact and delamination model for composite structures.","Combined CAE setup, explicit dynamics, standards awareness, and scripted analysis.","Turned large solver outputs into evidence suitable for engineering decisions."]},"zh":{"title":"複合材料衝擊建模","summary":"高速直升機部件的分層模擬與視覺化。","dates":"2021 年 3 月 - 2021 年 9 月","status":"研究模擬","role":"機械模擬工程師","challenge":"複合材料直升機部件受到衝擊後，即使表面損傷有限，內部仍可能產生分層；模擬必須可信地重現載入與失效行為。","contribution":["準備複合材料幾何、網格、材料定義、接觸與衝擊邊界條件。","依循 ASTM D7136 試驗原則執行 LS-DYNA 衝擊分析。","以 Python 後處理力、能量、位移與分層結果。"],"technical":["HyperMesh 建立並檢查分層有限元素模型。","LS-DYNA 以複合材料失效與接觸行為求解暫態衝擊響應。","Python 擷取並比較關鍵歷程與空間損傷指標。"],"architecture":[{"label":"模型","detail":"複合材料疊層、幾何、網格、材料、接觸與衝擊器共同定義模擬。"},{"label":"求解","detail":"LS-DYNA 計算暫態應力、變形、能量與損傷演化。"},{"label":"後處理","detail":"Python 將求解器輸出解析為可比較的工程指標。"},{"label":"驗證","detail":"依據試驗配置、物理預期與分層模式檢視結果。"}],"outcomes":["建立可解讀的複合材料衝擊與分層模型。","整合 CAE 建模、顯式動力學、標準規範與程式化分析能力。","將大量求解器輸出轉換為可支援工程決策的證據。"]}}},{"id":"hybrid-joint","category":"mechanics","sortStart":"2020-05","sortEnd":"2021-01","pillKey":"projects.pills.mechanics","icon":"ri-tools-line","image":"assets/images/project-master-thesis.png","imageFit":"cover","chips":["LS-DYNA","HyperMesh","Cohesive Zone","Python"],"content":{"en":{"title":"Hybrid Joint Modeling","summary":"Failure modeling for hybrid lap joints under tensile loading in LS-DYNA.","dates":"May 2020 - Jan 2021","status":"Master's thesis","role":"Mechanical simulation researcher","challenge":"Single-lap aluminum–CFRP hybrid joints fail through interacting adhesive, interface, and structural mechanisms that are difficult to observe directly in tests.","contribution":["Built and calibrated finite-element models for the hybrid lap-joint specimens.","Applied cohesive-zone behavior to represent adhesive initiation and progressive failure.","Automated result extraction and compared simulated force/displacement and failure patterns with experiments."],"technical":["HyperMesh defines joint geometry, mesh, contacts, and material/adhesive regions.","LS-DYNA solves tensile loading and progressive interface damage.","Python post-processing aligns simulation outputs with experimental curves and failure observations."],"architecture":[{"label":"Experiment","detail":"Specimen geometry, materials, boundary conditions, and tensile measurements define the reference."},{"label":"FE model","detail":"Metal, CFRP, adhesive, mesh, contacts, and cohesive parameters represent the joint."},{"label":"Simulation","detail":"LS-DYNA calculates load transfer and progressive damage under tensile loading."},{"label":"Comparison","detail":"Python aligns curves and failure modes to evaluate model credibility."}],"outcomes":["Completed a thesis-level simulation and validation workflow with excellent academic evaluation.","Demonstrated understanding of composite/metal joining, nonlinear failure, and model calibration.","Built reusable Python analysis steps around commercial CAE outputs."]},"zh":{"title":"複合接頭建模","summary":"在 LS-DYNA 進行拉伸載荷下的複合膠接件失效建模。","dates":"2020 年 5 月 - 2021 年 1 月","status":"碩士論文","role":"機械模擬研究員","challenge":"鋁合金與碳纖維複合材料單搭接接頭的失效，涉及膠層、介面與結構機制的交互作用，難以直接從實驗中完整觀察。","contribution":["建立並校準複合材料搭接試件的有限元素模型。","採用內聚區模型描述黏著層起始與漸進式失效。","自動化結果擷取，並比較模擬與實驗的力位移曲線及失效模式。"],"technical":["HyperMesh 定義接頭幾何、網格、接觸與材料及膠層區域。","LS-DYNA 求解拉伸載荷與漸進式介面損傷。","Python 後處理將模擬輸出與實驗曲線及失效觀察結果對齊。"],"architecture":[{"label":"實驗","detail":"試件幾何、材料、邊界條件與拉伸量測構成參考基準。"},{"label":"有限元素模型","detail":"金屬、碳纖維複合材料、膠層、網格、接觸與內聚參數共同描述接頭。"},{"label":"模擬","detail":"LS-DYNA 計算拉伸載荷下的傳力與漸進式損傷。"},{"label":"比較","detail":"Python 對齊曲線與失效模式，以評估模型可信度。"}],"outcomes":["完成論文等級的模擬與驗證流程，並獲得優異學術評價。","展現對複合材料與金屬接合、非線性失效及模型校準的理解。","圍繞商用 CAE 輸出建立可重用的 Python 分析步驟。"]}}},{"id":"sustainability","category":"data","sortStart":"2019-10","sortEnd":"2020-02","pillKey":"projects.pills.data","icon":"ri-database-2-line","image":"assets/images/project-AHP-Tree.jpg","imageFit":"cover","chips":["Python","AHP","WSM","TOPSIS","Excel"],"links":[{"label":"GitHub","url":"https://github.com/adam951502/AHP-Operations-Research","icon":"ri-github-line"}],"content":{"en":{"title":"Sustainability Assessment","summary":"AHP model to rank sustainability criteria across materials and processes.","dates":"Oct 2019 - Feb 2020","status":"Decision-analysis project","role":"Data analyst","challenge":"Sustainability choices combine environmental, economic, and social criteria with different units and stakeholder priorities, so a transparent ranking method was required.","contribution":["Structured the decision hierarchy and pairwise-comparison inputs for Analytic Hierarchy Process weighting.","Implemented AHP consistency checks and alternative rankings with weighted-sum and TOPSIS methods.","Built Python/Excel data flows and visualizations to make assumptions and sensitivity visible."],"technical":["Excel inputs capture criteria, alternatives, and stakeholder judgments.","Python/NumPy calculates normalized matrices, priority vectors, and consistency ratios.","WSM and TOPSIS compare alternatives and provide cross-method validation."],"architecture":[{"label":"Decision model","detail":"Goal, criteria, subcriteria, alternatives, and pairwise judgments define the hierarchy."},{"label":"Weighting","detail":"AHP derives criteria priorities and checks judgment consistency."},{"label":"Ranking","detail":"WSM and TOPSIS score alternatives under the selected weights."},{"label":"Review","detail":"Tables and plots expose ranking, sensitivity, and disagreements between methods."}],"outcomes":["Produced an auditable sustainability decision model instead of an opaque single score.","Demonstrated operations research, data preparation, numerical implementation, and stakeholder framing.","Published the implementation as a reusable public repository."]},"zh":{"title":"永續性評估","summary":"以 AHP 評估材料與製程的永續性優先順序。","dates":"2019 年 10 月 - 2020 年 2 月","status":"決策分析專案","role":"資料分析師","challenge":"永續決策同時包含單位不同的環境、經濟與社會準則，以及各異的利害關係人優先順序，因此需要透明的排序方法。","contribution":["建立決策階層與成對比較輸入，用於層級分析法的權重計算。","實作 AHP 一致性檢查，並以加權總和法與 TOPSIS 進行替代方案排序。","建立 Python 與 Excel 資料流程及視覺化，使假設與敏感度清楚可見。"],"technical":["Excel 輸入記錄準則、替代方案與利害關係人判斷。","Python 與 NumPy 計算正規化矩陣、優先向量及一致性比率。","WSM 與 TOPSIS 比較替代方案，並提供跨方法驗證。"],"architecture":[{"label":"決策模型","detail":"目標、準則、次準則、替代方案與成對判斷共同定義階層。"},{"label":"權重計算","detail":"AHP 推導準則優先順序，並檢查判斷的一致性。"},{"label":"排序","detail":"WSM 與 TOPSIS 依選定權重計算替代方案分數。"},{"label":"檢視","detail":"表格與圖表呈現排序、敏感度及不同方法之間的差異。"}],"outcomes":["建立可稽核的永續決策模型，而非不透明的單一分數。","展現作業研究、資料準備、數值實作與利害關係人問題框架能力。","將實作發布為可重用的公開儲存庫。"]}}},{"id":"cyclic","category":"mechanics","sortStart":"2019-10","sortEnd":"2020-02","pillKey":"projects.pills.mechanics","icon":"ri-tools-line","image":"assets/images/project-master-project.webp","chips":["Python","Motor Control","Fatigue","LPBF","Data Analysis"],"content":{"en":{"title":"Cyclic Stress Loading Test","summary":"Test rig and analysis for small-scale material fatigue under cyclic stress.","dates":"Oct 2019 - Feb 2020","status":"Experimental engineering","role":"Test & automation engineer","challenge":"Small additively manufactured specimens needed controlled cyclic loading and repeatable data capture to investigate fatigue behavior.","contribution":["Designed the loading concept and integrated motor control, fixtures, sensing, and specimen handling.","Implemented Python control and data-acquisition logic for repeatable cycles.","Processed the resulting load/cycle data and documented experimental limitations."],"technical":["Command logic controls the actuator and repeated loading profile.","Sensors record mechanical response while safety and stop conditions protect the setup.","Python turns raw samples into fatigue plots and comparison data."],"architecture":[{"label":"Test definition","detail":"Specimen, load amplitude, cycle profile, and stop conditions define the experiment."},{"label":"Control","detail":"Python commands the motor/actuator and coordinates acquisition."},{"label":"Measurement","detail":"Sensors record the mechanical response over repeated cycles."},{"label":"Analysis","detail":"Processed histories expose fatigue behavior and differences between specimens."}],"outcomes":["Built a complete experiment from mechanical concept through control and analysis.","Combined hardware, software, and materials understanding in one project.","Created repeatable data rather than relying on manual observations alone."]},"zh":{"title":"循環應力載入試驗","summary":"小型材料疲勞的循環載入試驗架設與分析。","dates":"2019 年 10 月 - 2020 年 2 月","status":"實驗工程","role":"試驗與自動化工程師","challenge":"小型積層製造試件需要受控的循環載入與可重複的資料擷取，才能研究其疲勞行為。","contribution":["設計載入概念，並整合馬達控制、夾治具、感測器與試件操作。","以 Python 實作控制與資料擷取邏輯，確保循環試驗可重複執行。","處理載荷與循環次數資料，並記錄實驗限制。"],"technical":["指令邏輯控制致動器與重複載入曲線。","感測器記錄機械響應，安全與停止條件則保護試驗設備。","Python 將原始取樣資料轉換為疲勞曲線與比較資料。"],"architecture":[{"label":"試驗定義","detail":"以試件、載荷振幅、循環曲線與停止條件定義實驗。"},{"label":"控制","detail":"Python 控制馬達或致動器，並協調資料擷取。"},{"label":"量測","detail":"感測器記錄多次循環下的機械響應。"},{"label":"分析","detail":"處理後的歷程資料呈現疲勞行為與試件間差異。"}],"outcomes":["完成從機械概念、控制到分析的整套實驗。","在同一專案中整合硬體、軟體與材料知識。","建立可重複的資料流程，不再只依賴人工觀察。"]}}},{"id":"energy","category":"data","sortStart":"2019-04","sortEnd":"2019-07","pillKey":"projects.pills.data","icon":"ri-database-2-line","image":"assets/images/project-energy.png","imageFit":"cover","chips":["Python","Pandas","Time Series","Energy Markets"],"links":[{"label":"GitHub","url":"https://github.com/adam951502/Renewable-Energy-Market-Value-Analysis","icon":"ri-github-line"}],"content":{"en":{"title":"Energy Market Analysis","summary":"Market value evaluation for wind and solar across electricity markets.","dates":"Apr 2019 - Jul 2019","status":"Energy analytics","role":"Data analyst","challenge":"Wind and solar generation have different market value because production profiles interact with time-varying electricity prices, not just annual energy totals.","contribution":["Prepared generation and electricity-price time series for consistent market-value comparison.","Implemented capture-price and value-factor calculations for wind and solar scenarios.","Created plots and documentation that explain the relationship between timing and revenue."],"technical":["Pandas aligns hourly or interval generation with market-price data.","Python calculates weighted capture prices, value factors, and scenario comparisons.","Visualizations communicate temporal patterns and differences between technologies."],"architecture":[{"label":"Inputs","detail":"Renewable generation profiles and electricity market prices provide aligned time series."},{"label":"Preparation","detail":"Python cleans timestamps, gaps, units, and comparable periods."},{"label":"Valuation","detail":"Capture price and value-factor calculations quantify market value."},{"label":"Interpretation","detail":"Plots and scenarios explain why technology value differs by timing and market."}],"outcomes":["Translated energy-market theory into a reproducible analytical workflow.","Demonstrated time-series preparation, quantitative modeling, and clear visualization.","Published the analysis as a public Python repository."]},"zh":{"title":"能源市場分析","summary":"分析風能與太陽能在各電力市場的價值。","dates":"2019 年 4 月 - 2019 年 7 月","status":"能源分析","role":"資料分析師","challenge":"風能與太陽能的市場價值不只取決於年度發電量，也受到發電曲線與隨時間變動之電價互動的影響。","contribution":["整理發電與電價時間序列，建立一致的市場價值比較基礎。","實作風能與太陽能情境的捕獲價格與價值因子計算。","製作圖表與文件，說明發電時間與收益之間的關係。"],"technical":["Pandas 將每小時或各時段的發電量與市場電價對齊。","Python 計算加權捕獲價格、價值因子與不同情境的比較結果。","視覺化呈現時間模式與不同發電技術之間的差異。"],"architecture":[{"label":"輸入","detail":"再生能源發電曲線與電力市場價格構成對齊後的時間序列。"},{"label":"資料準備","detail":"Python 清理時間戳記、缺值、單位與可比較期間。"},{"label":"價值評估","detail":"透過捕獲價格與價值因子量化市場價值。"},{"label":"結果解讀","detail":"圖表與情境分析說明不同技術為何會因時間與市場而產生價值差異。"}],"outcomes":["將能源市場理論轉換為可重現的分析流程。","展現時間序列整理、量化建模與清楚視覺化能力。","以公開 Python 儲存庫發布分析成果。"]}}},{"id":"solar","category":"data","sortStart":"2019-04","sortEnd":"2019-07","pillKey":"projects.pills.data","icon":"ri-database-2-line","image":"assets/images/project-pv.png","imageFit":"cover","chips":["PV","I-V Curves","Python","Laboratory","LaTeX"],"content":{"en":{"title":"Solar Cells Comparison","summary":"Lab study comparing PV cell performance with structured reporting.","dates":"Apr 2019 - Jul 2019","status":"Laboratory analysis","role":"Renewable-energy analyst","challenge":"Photovoltaic cells and module configurations respond differently to irradiance, mismatch, and bypass behavior, requiring controlled measurement and comparable analysis.","contribution":["Planned and performed photovoltaic I-V measurement comparisons.","Analyzed cell/module behavior and bypass-diode effects with Python.","Produced a structured technical report with figures and experimental interpretation."],"technical":["The laboratory setup captures voltage/current pairs under controlled conditions.","Python calculates key PV indicators and overlays comparable I-V curves.","LaTeX integrates methods, results, plots, and discussion into a reproducible report."],"architecture":[{"label":"Experiment","detail":"PV device, illumination, load sweep, sensors, and bypass configuration define each run."},{"label":"Acquisition","detail":"Voltage/current samples record the device response across the operating range."},{"label":"Analysis","detail":"Python derives characteristic points and compares I-V curve behavior."},{"label":"Report","detail":"LaTeX combines method, evidence, limitations, and engineering conclusions."}],"outcomes":["Connected renewable-energy theory with controlled physical measurement.","Created comparable visual evidence for cell, module, and bypass behavior.","Demonstrated laboratory practice, scripting, and technical communication."]},"zh":{"title":"太陽能電池比較","summary":"比較太陽能電池效能的實驗與報告。","dates":"2019 年 4 月 - 2019 年 7 月","status":"實驗室分析","role":"再生能源分析師","challenge":"光電池與模組配置對照度、不匹配及旁路行為的反應不同，因此需要受控量測與可比較分析。","contribution":["規劃並執行太陽光電 I-V 量測比較。","使用 Python 分析電池與模組行為及旁路二極體效應。","製作包含圖表與實驗解讀的結構化技術報告。"],"technical":["實驗設備在受控條件下擷取電壓與電流資料點。","Python 計算關鍵光電指標，並疊加可比較的 I-V 曲線。","LaTeX 將方法、結果、圖表與討論整合成可重現報告。"],"architecture":[{"label":"實驗","detail":"光電元件、光源、負載掃描、感測器與旁路配置定義每次測試。"},{"label":"資料擷取","detail":"電壓與電流取樣記錄元件在完整操作範圍內的響應。"},{"label":"分析","detail":"Python 推導特徵點，並比較 I-V 曲線行為。"},{"label":"報告","detail":"LaTeX 整合方法、證據、限制與工程結論。"}],"outcomes":["將再生能源理論與受控實體量測連結。","為電池、模組與旁路行為建立可比較的視覺證據。","展現實驗室操作、程式分析與技術溝通能力。"]}}},{"id":"spectro","category":"data","sortStart":"2018-02","sortEnd":"2018-09","pillKey":"projects.pills.data","icon":"ri-database-2-line","image":"assets/images/project-ntust.jpg","imageFit":"cover","chips":["MATLAB","Spectroscopy","Signal Processing","Arduino"],"content":{"en":{"title":"Spectroscopic Data Processing","summary":"Signal processing pipeline for microalbumin test spectra in MATLAB.","dates":"Feb 2018 - Sep 2018","status":"Biomedical signal research","role":"Research assistant & data analyst","challenge":"Microalbumin spectroscopy signals contained baseline drift and measurement noise that obscured concentration-related patterns.","contribution":["Prepared and inspected spectral datasets from the laboratory measurement workflow.","Implemented baseline correction and polynomial fitting in MATLAB.","Supported measurement integration and repeatability with Arduino-connected experimental hardware."],"technical":["Spectrometer and experimental electronics generate raw intensity/wavelength records.","MATLAB performs preprocessing, baseline estimation, correction, fitting, and visualization.","Processed spectra are compared across samples to expose usable analytical patterns."],"architecture":[{"label":"Measurement","detail":"Sample, light source, spectrometer, and Arduino-linked controls produce raw spectra."},{"label":"Preprocessing","detail":"MATLAB imports, aligns, filters, and inspects the signal."},{"label":"Correction","detail":"Polynomial baseline modeling separates drift from the analytical spectrum."},{"label":"Interpretation","detail":"Corrected curves and fitted features support concentration comparison."}],"outcomes":["Converted noisy laboratory spectra into interpretable analytical data.","Built an early bridge between physical experiments, embedded controls, and data processing.","Demonstrated signal-quality judgment rather than treating preprocessing as a black box."]},"zh":{"title":"光譜資料處理","summary":"尿液微白蛋白光譜的訊號處理流程（MATLAB）。","dates":"2018 年 2 月 - 2018 年 9 月","status":"生醫訊號研究","role":"研究助理與資料分析師","challenge":"尿液微白蛋白光譜訊號包含基線漂移與量測雜訊，掩蓋了與濃度相關的模式。","contribution":["整理並檢查實驗室量測流程產生的光譜資料集。","在 MATLAB 中實作基線校正與多項式擬合。","透過 Arduino 連接的實驗硬體，支援量測整合與重複性。"],"technical":["光譜儀與實驗電子設備產生原始光強度與波長紀錄。","MATLAB 執行前處理、基線估計、校正、擬合與視覺化。","跨樣本比較處理後的光譜，以呈現可用的分析模式。"],"architecture":[{"label":"量測","detail":"樣本、光源、光譜儀與 Arduino 連接控制共同產生原始光譜。"},{"label":"前處理","detail":"MATLAB 匯入、對齊、濾波並檢查訊號。"},{"label":"校正","detail":"以多項式基線模型將漂移與分析光譜分離。"},{"label":"解讀","detail":"校正曲線與擬合特徵支援濃度比較。"}],"outcomes":["將含雜訊的實驗室光譜轉換為可解讀的分析資料。","建立實體實驗、嵌入式控制與資料處理之間的早期橋梁。","展現對訊號品質的判斷，而非將前處理視為黑箱。"]}}},{"id":"injection","category":"mechanics","sortStart":"2015-09","sortEnd":"2016-01","pillKey":"projects.pills.mechanics","icon":"ri-tools-line","image":"assets/images/project-injection.png","chips":["SolidWorks","Moldex3D","CNC","Injection Molding"],"content":{"en":{"title":"Injection Molding Manufacturing","summary":"Process follow-up and testing for switchboard parts manufacturing.","dates":"Sep 2015 - Jan 2016","status":"Manufacturing project","role":"Mechanical design & manufacturing engineer","challenge":"An injection-molded component required coordinated product geometry, mold design, process simulation, machining, molding, and quality follow-up.","contribution":["Created product and tooling geometry in SolidWorks.","Used Moldex3D to review fill behavior and process risks before manufacturing.","Supported CNC/tooling work, molding trials, inspection, and corrective iteration."],"technical":["CAD defines the part, mold, and manufacturing interfaces.","Moldex3D simulates filling and highlights likely process or design issues.","CNC tooling, injection trials, and inspection close the loop with physical evidence."],"architecture":[{"label":"Design","detail":"Requirements become part geometry and mold/tooling concepts."},{"label":"Simulation","detail":"Mold-flow analysis evaluates filling, pressure, cooling, and defect risk."},{"label":"Manufacture","detail":"CNC and tooling preparation enable injection-molding trials."},{"label":"Quality loop","detail":"Inspection and test results drive revisions to design or process settings."}],"outcomes":["Worked across the complete design-to-manufacturing lifecycle.","Used simulation to inform physical process decisions before and during trials.","Developed practical experience coordinating CAD, tooling, production, and quality."]},"zh":{"title":"射出成型製造","summary":"跟進配電盤零件的射出成型流程與測試。","dates":"2015 年 9 月 - 2016 年 1 月","status":"製造專案","role":"機械設計與製造工程師","challenge":"射出成型零件需要協調產品幾何、模具設計、製程模擬、加工、成型與品質追蹤。","contribution":["使用 SolidWorks 建立產品與模具幾何。","在製造前使用 Moldex3D 檢視充填行為與製程風險。","支援 CNC 與模具作業、射出試模、檢驗及修正迭代。"],"technical":["CAD 定義零件、模具與製造介面。","Moldex3D 模擬充填，並指出潛在製程或設計問題。","CNC 模具加工、射出試模與檢驗以實體證據完成閉環驗證。"],"architecture":[{"label":"設計","detail":"將需求轉換為零件幾何與模具概念。"},{"label":"模擬","detail":"模流分析評估充填、壓力、冷卻與缺陷風險。"},{"label":"製造","detail":"CNC 與模具準備支援射出成型試模。"},{"label":"品質迴圈","detail":"檢驗與測試結果回饋至設計或製程參數修正。"}],"outcomes":["參與完整的設計至製造生命週期。","在試模前與試模期間，以模擬支援實際製程決策。","累積協調 CAD、模具、量產與品質工作的實務經驗。"]}}},{"id":"flight","category":"mechanics","sortStart":"2015-03","sortEnd":"2015-06","pillKey":"projects.pills.mechanics","icon":"ri-tools-line","image":"assets/images/project-quadcopter.jpg","chips":["Arduino","C++","PID","IMU","Motor Control"],"content":{"en":{"title":"Automatic Flight Control","summary":"Quadcopter flight control design and testing with sensor feedback.","dates":"Mar 2015 - Jun 2015","status":"Embedded control project","role":"Control & embedded engineer","challenge":"A quadcopter must estimate attitude and continuously correct four motor outputs fast enough to remain stable despite sensor noise and disturbances.","contribution":["Integrated the frame, motors, ESCs, sensors, power system, and microcontroller.","Implemented sensor reading, attitude estimation, PID control, and motor mixing in embedded code.","Tuned and tested the controller iteratively with safety-conscious ground and flight checks."],"technical":["IMU measurements are filtered into roll, pitch, and yaw estimates.","PID loops compare desired and measured attitude and calculate corrective control signals.","Motor mixing converts control outputs into four ESC commands for the airframe."],"architecture":[{"label":"Sensing","detail":"IMU measurements capture angular rate and acceleration."},{"label":"Estimation","detail":"Embedded filtering produces a stable attitude estimate."},{"label":"Control","detail":"PID loops calculate roll, pitch, yaw, and throttle corrections."},{"label":"Actuation","detail":"Motor mixing and ESC signals adjust four propellers; motion feeds back to the sensors."}],"outcomes":["Built an end-to-end real-time feedback system across hardware and software.","Developed practical understanding of noisy sensors, controller tuning, and actuator limits.","Established an early foundation for later automation, data, and systems engineering work."]},"zh":{"title":"自動飛行控制","summary":"四軸飛行器的控制設計與感測回饋測試。","dates":"2015 年 3 月 - 2015 年 6 月","status":"嵌入式控制專案","role":"控制與嵌入式工程師","challenge":"四軸飛行器必須估測姿態，並持續快速修正四顆馬達輸出，才能在感測雜訊與外部擾動下保持穩定。","contribution":["整合機架、馬達、電子變速器、感測器、電源系統與微控制器。","在嵌入式程式中實作感測讀取、姿態估測、PID 控制與馬達混控。","透過重視安全的地面與飛行檢查，反覆調校並測試控制器。"],"technical":["將 IMU 量測值濾波為滾轉、俯仰與偏航姿態估計。","PID 迴路比較目標與量測姿態，計算修正控制訊號。","馬達混控將控制輸出轉換為四組電子變速器指令。"],"architecture":[{"label":"感測","detail":"IMU 量測角速度與加速度。"},{"label":"估測","detail":"嵌入式濾波產生穩定的姿態估計。"},{"label":"控制","detail":"PID 迴路計算滾轉、俯仰、偏航與油門修正量。"},{"label":"致動","detail":"馬達混控與電子變速器訊號調整四個螺旋槳，運動結果再回饋至感測器。"}],"outcomes":["完成橫跨硬體與軟體的端到端即時回授系統。","累積處理感測雜訊、控制器調校與致動器限制的實務經驗。","奠定後續自動化、資料與系統工程工作的早期基礎。"]}}}],"experience":[{"id":"freelance-taiwan","datesKey":"experience.freelanceTaiwan.dates","titleKey":"experience.freelanceTaiwan.title","pillKey":"experience.pills.freelance","pillIcon":"ri-code-s-slash-line","descKey":"experience.freelanceTaiwan.desc","listKey":"experience.freelanceTaiwan.list","open":false,"inlineOpen":false},{"id":"fraunhofer-2021","datesKey":"experience.fraunhofer2021.dates","titleKey":"experience.fraunhofer2021.title","pillKey":"experience.pills.fulltime","pillIcon":"ri-brain-line","descKey":"experience.fraunhofer2021.desc","listKey":"experience.fraunhofer2021.list","open":false,"inlineOpen":false},{"id":"aurore","datesKey":"experience.aurore.dates","titleKey":"experience.aurore.title","pillKey":"experience.pills.founder","pillIcon":"ri-store-2-line","descKey":"experience.aurore.desc","listKey":"experience.aurore.list","open":false,"inlineOpen":false},{"id":"fraunhofer-2021spring","datesKey":"experience.fraunhofer2021spring.dates","titleKey":"experience.fraunhofer2021spring.title","pillKey":"experience.pills.research","pillIcon":"ri-flask-line","descKey":"experience.fraunhofer2021spring.desc","listKey":"experience.fraunhofer2021spring.list","open":false,"inlineOpen":false},{"id":"fraunhofer-2020","datesKey":"experience.fraunhofer2020.dates","titleKey":"experience.fraunhofer2020.title","pillKey":"experience.pills.research","pillIcon":"ri-flask-line","descKey":"experience.fraunhofer2020.desc","listKey":"experience.fraunhofer2020.list","open":false,"inlineOpen":false},{"id":"cytena","datesKey":"experience.cytena.dates","titleKey":"experience.cytena.title","pillKey":"experience.pills.internship","pillIcon":"ri-flask-line","descKey":"experience.cytena.desc","listKey":"experience.cytena.list","open":false,"inlineOpen":false},{"id":"inatech","datesKey":"experience.inatech.dates","titleKey":"experience.inatech.title","pillKey":"experience.pills.research","pillIcon":"ri-flask-line","descKey":"experience.inatech.desc","listKey":"experience.inatech.list","open":false,"inlineOpen":false},{"id":"taiwan-tech","datesKey":"experience.taiwanTech.dates","titleKey":"experience.taiwanTech.title","pillKey":"experience.pills.research","pillIcon":"ri-flask-line","descKey":"experience.taiwanTech.desc","listKey":"experience.taiwanTech.list","open":false,"inlineOpen":false},{"id":"tutor","datesKey":"experience.tutor.dates","titleKey":"experience.tutor.title","pillKey":"experience.pills.teaching","pillIcon":"ri-team-line","descKey":"experience.tutor.desc","listKey":"experience.tutor.list","open":false,"inlineOpen":false},{"id":"cgu-2015","datesKey":"experience.cgu2015.dates","titleKey":"experience.cgu2015.title","pillKey":"experience.pills.research","pillIcon":"ri-flask-line","descKey":"experience.cgu2015.desc","listKey":"experience.cgu2015.list","open":false,"inlineOpen":false},{"id":"yiming","datesKey":"experience.yiming.dates","titleKey":"experience.yiming.title","pillKey":"experience.pills.internship","pillIcon":"ri-tools-line","descKey":"experience.yiming.desc","listKey":"experience.yiming.list","open":false,"inlineOpen":false}],"i18n":{"en":{"page.title":"Adam Tang | Applied AI Systems Engineer","brand.name":"Adam Tang","brand.role":"Applied AI Systems Engineer","nav.intro":"Intro","nav.focus":"Focus","nav.education":"Education","nav.licenses":"Licenses","nav.experience":"Experience","nav.projects":"Projects","nav.skills":"Skills","nav.contact":"Contact","nav.menu":"Menu","actions.resume":"Resume","actions.talk":"Let's talk","theme.light":"Light","theme.dark":"Dark","language.name.en":"EN","language.name.zh":"繁中","common.seeTactics":"See tactics","common.keyWork":"Key work","hero.tagline":"Applied AI Systems Engineer","hero.title":"Adam Tang","hero.lede":"I build AI copilots, retrieval systems, and Python backends for manufacturing and engineering teams.","hero.projects":"View AI case studies","hero.book":"Book a call","hero.download":"Download résumé","hero.downloadEu":"EU CV","hero.proof.one":"RAG & AI agents","hero.proof.two":"Knowledge graphs","hero.proof.three":"Python & FastAPI","hero.location.label":"Location","hero.location.value":"Taipei, Taiwan","hero.focus.label":"Focus","hero.focus.value":"Applied AI, backend systems, and data engineering","hero.contact.label":"Contact","hero.contact.value":"yushengtang1993@gmail.com","hero.phone.label":"Phone","hero.phone.value":"+886927878287","hero.portrait.caption":"Independent engineer in Taipei, previously at Fraunhofer EMI.","hero.availability.label":"Availability","hero.availability.value":"Full-time and consulting in Taiwan or remotely from Taiwan","hero.clients.label":"Best fit","hero.clients.value":"Applied AI, AI solutions, and smart manufacturing","hero.languages.label":"Working style","hero.languages.value":"Hands-on, multilingual, and outcome-oriented","hero.aside.title":"Experience across research & industry","hero.aside.body":"Organizations and research ecosystems from my professional journey.","hero.stats.years.value":"8+ yrs","hero.stats.years.label":"building software, data, and algorithmic systems across research and industry","hero.stats.genai.value":"GenAI","hero.stats.genai.label":"LLMs, RAG, Agents, LangChain, LangGraph","hero.stats.engineering.value":"Engineering","hero.stats.engineering.label":"Python, FastAPI, Flask, Docker, CI/CD","hero.stats.leadership.value":"Leadership","hero.stats.leadership.label":"Product ownership, agile delivery, mentoring","focus.eyebrow":"What I do","focus.title":"High-impact focus areas","focus.lede":"From architecture to delivery, I keep teams aligned on outcomes, safety, and speed.","focus.projectManagement.pill":"Project Management","focus.projectManagement.title":"Agile delivery and requirements","focus.projectManagement.body":"Scrum, Kanban, and clear scope control.","focus.projectManagement.list":"<li>Agile management and requirements refinement</li><li>Scrum and Kanban workflows with stakeholder updates</li><li>Risk tracking and proactive issue resolution</li>","focus.sustainability.pill":"Sustainability","focus.sustainability.title":"Resilience & renewable systems","focus.sustainability.body":"Energy, sustainable materials, and resilience engineering.","focus.sustainability.list":"<li>Renewable energy and lifecycle analysis</li><li>Sustainable material assessment</li><li>Resilience engineering approaches</li>","focus.webdev.pill":"Web development","focus.webdev.title":"Full-stack product build","focus.webdev.body":"Frontend, backend, data, and deployment.","focus.webdev.list":"<li>APIs, servers, Dockerized services</li><li>Databases and RESTful interfaces</li><li>Data space integrations</li>","focus.knowledge.pill":"Knowledge Engineering","focus.knowledge.title":"Semantic technologies","focus.knowledge.body":"Ontology and graph-first data products.","focus.knowledge.list":"<li>Ontology design and knowledge graphs</li><li>Graph databases and SPARQL pipelines</li><li>Semantic modeling for search and insight</li>","education.eyebrow":"Education","education.title":"Academic foundation","education.lede":"A chronological path from mechanical engineering to sustainable systems; expand each milestone for details.","education.timelineLabel":"Education timeline from 2012 to 2021","education.freiburg.dates":"Oct 2018 - Feb 2021 | Freiburg, Germany","education.freiburg.title":"MSc Sustainable Systems Engineering - University of Freiburg","education.freiburg.degree":"MSc","education.freiburg.thesis":"Master Thesis: 1.0 (German grade), equiv. 100/100, 4.0/4.0.","education.freiburg.grade":"Overall Grade: 1.7 (German grade), equiv. 91/100, 3.6/4.0.","education.freiburg.note":"Focused on sustainable systems, materials, and data-driven analysis.","education.ntust.dates":"Feb 2018 - Aug 2018 | Taipei, Taiwan","education.ntust.title":"MSc Graduate Institute of Automation and Control - NTUST","education.ntust.degree":"MSc","education.ntust.detail":"Completed all required courses; received admission to Freiburg to continue thesis and degree.","education.ntust.note":"Strengthened control systems, automation, and applied research skills; accepted to continue MSc thesis in Freiburg.","education.cgu.dates":"Sep 2012 - Jun 2016 | New Taipei City, Taiwan","education.cgu.title":"BSc Mechanical Engineering - Chang Gung University","education.cgu.degree":"BSc","education.cgu.detail":"Overall grade: 1.3 (German grade), equiv. 3.8/4.0. Dean's List: Feb 2014, Sep 2014, Feb 2015.","education.cgu.note":"Foundation in mechanics, materials, and engineering workflows.","licenses.eyebrow":"Credentials","licenses.title":"Licenses & Certifications","licenses.lede":"A compact, filterable view of verified credentials.","licenses.filtersLabel":"License category filters","licenses.filter.all":"All","licenses.filter.genai":"GenAI","licenses.filter.data":"Data Science","licenses.filter.management":"Management","licenses.carouselLabel":"Certification carousel","licenses.previous":"Previous certification","licenses.next":"Next certification","licenses.expandAll":"View all certifications","licenses.collapseAll":"Return to carousel","licenses.dotsLabel":"Certification carousel positions","licenses.dotLabel":"Go to certification position","licenses.pills.genai":"GenAI","licenses.pills.management":"Management","licenses.pills.data":"Data Science","licenses.viewCredential":"View credential","licenses.viewCertificate":"View certificate","licenses.viewBadge":"View badge","experience.eyebrow":"Experience","experience.title":"Recent impact","experience.lede":"A timeline of roles, client work, and products; open any entry for the systems, ownership, and outcomes behind it.","experience.pills.fulltime":"Full-time","experience.pills.founder":"Founder","experience.pills.research":"Research","experience.pills.internship":"Internship","experience.pills.teaching":"Teaching","experience.fraunhofer2021.dates":"Oct 2021 - Oct 2025 | Freiburg","experience.fraunhofer2021.title":"Backend Developer & Data Scientist — Fraunhofer EMI","experience.fraunhofer2021.desc":"Building GenAI assistants, knowledge graphs, and data pipelines for material life-cycle analysis and production planning.","experience.fraunhofer2021.list":"<li>Built RDF/OWL ontologies and knowledge graphs for additive manufacturing LCA</li><li>Ran SPARQL pipelines in GraphDB with Python ETL for downstream analytics</li><li>Delivered RESTful Flask services in Docker with CI/CD and API integrations</li><li>Supervised a master student, led agile requirements, and Jira-based delivery</li>","experience.aurore.dates":"Mar 2023 - Jul 2024 | Taipei","experience.aurore.title":"Co-founder & CEO — Aurore Collection","experience.aurore.desc":"Managed an e-commerce company end-to-end: management, site build, marketing, and business model.","experience.aurore.list":"<li>Launched the site, payments, fulfillment, and analytics stack</li><li>Drove growth via marketing experiments and conversion tracking</li><li>Led a lean remote team and vendor partners</li>","experience.fraunhofer2021spring.dates":"Apr 2021 - Sep 2021 | Freiburg","experience.fraunhofer2021spring.title":"Research Assistant (Mechanical) — Fraunhofer EMI","experience.fraunhofer2021spring.desc":"Impact and delamination modeling for CFRP configurations with end-to-end simulation workflow.","experience.fraunhofer2021spring.list":"<li>Built LS-DYNA models, meshing, and parameter tuning</li><li>Analyzed results and visualized insights in Python</li><li>Created geometry in Autodesk Inventor and HyperMesh</li>","experience.fraunhofer2020.dates":"May 2020 - Dec 2020 | Freiburg","experience.fraunhofer2020.title":"Research Assistant (Mechanical) — Fraunhofer EMI","experience.fraunhofer2020.desc":"Failure modeling for hybrid lap joints under tensile loading.","experience.fraunhofer2020.list":"<li>Designed and meshed components for LS-DYNA studies</li><li>Converted simulation outputs and automated calculations in Python</li><li>Visualized fracture mechanics results for reporting</li>","experience.cytena.dates":"May 2020 - Dec 2020 | Taipei","experience.cytena.title":"Research Assistant (Internship) — cytena Bioprocess Solutions","experience.cytena.desc":"Supported bioprocess hardware assembly and electronics for microbioreactors.","experience.cytena.list":"<li>Tuned and assembled microbioreactors and docking stations</li><li>Soldered microcontrollers and components on control boards</li>","experience.inatech.dates":"Dec 2019 - Mar 2020 | Freiburg","experience.inatech.title":"Student Research Assistant — Inatech, SSE","experience.inatech.desc":"Simulation and experimental support for torsion and fatigue studies.","experience.inatech.list":"<li>Built LS-DYNA models for torsion tests and analyzed results in Python</li><li>Ran cyclic stress tests, automating stepper motor control in Python</li><li>Assembled experimental setups and soldered components</li>","experience.taiwanTech.dates":"Feb 2018 - Aug 2018 | Taipei","experience.taiwanTech.title":"Student Research Assistant - Taiwan Tech","experience.taiwanTech.desc":"Spectrum data processing for microalbumin urine tests.","experience.taiwanTech.list":"<li>Built baseline correction and signal-processing routines in MATLAB</li><li>Analyzed raw spectroscopic datasets and reported findings</li>","experience.tutor.dates":"Sep 2012 - Sep 2018 | Taipei","experience.tutor.title":"Tutor — Freelance","experience.tutor.desc":"Tutored math, physics, and chemistry while supporting students’ applications.","experience.tutor.list":"<li>Taught STEM subjects and edited curricula for junior high and high school</li><li>Guided admission documents, oral exams, and personal statements</li><li>Supported special education needs and group learning programs</li>","experience.cgu2015.dates":"Oct 2015 - Jan 2016 | Taoyuan","experience.cgu2015.title":"Student Research Assistant - CGU","experience.cgu2015.desc":"Supported lab operations and PDMS sensor fabrication research.","experience.cgu2015.list":"<li>Handled documentation and equipment maintenance</li><li>Learned PDMS capacitive pressure sensor manufacturing steps</li>","experience.yiming.dates":"Jul 2015 - Aug 2015 | New Taipei City","experience.yiming.title":"Mechanical Engineer Intern - Yiming Corporation","experience.yiming.desc":"Shop-floor support for switchboard parts manufacturing.","experience.yiming.list":"<li>Coordinated client requests across drilling, stamping, plating, and welding steps</li><li>Performed repeat testing and revisions before supervisor review</li>","projects.eyebrow":"Selected projects","projects.title":"Shipping AI, data & engineering products","projects.lede":"Start with industrial copilots and AI integrations, then explore the rest of my work. Open any project for my role, architecture, and outcomes.","projects.filtersLabel":"Project category filters","projects.filter.all":"All","projects.filter.genai":"GenAI","projects.filter.data":"Data","projects.filter.web":"Website","projects.filter.mechanics":"Mechanics","projects.pills.genai":"GenAI","projects.pills.data":"Data","projects.pills.web":"Web","projects.pills.mechanics":"Mechanics","projects.toggle.more":"More","projects.toggle.less":"Less","projects.toggle.open":"Open case study","projects.toggle.close":"Close case study","projects.detail.role":"Role & ownership","projects.detail.status":"Status","projects.detail.challenge":"Problem to solve","projects.detail.contribution":"What I built","projects.detail.technical":"Technical implementation","projects.detail.architecture":"Architecture path","projects.detail.outcomes":"Outcome & evidence","projects.detail.links":"Project links","projects.detail.architectureImage":"Technical architecture diagram","projects.imageAlt":"Representative project view","projects.stock.title":"T93.Lab Portfolio Analytics Workspace","projects.stock.desc":"Private Taiwan/US portfolio workspace for net worth, positions, DCA, risk, journals, and cloud-synced market data.","projects.stock.dates":"Jun 2026 - Present","projects.t93.title":"T93.Lab Collection & Market Platform","projects.t93.desc":"Notion-powered collectible vault with valuation analytics, private access, scheduled publishing, market lookup, and commerce prototypes.","projects.t93.dates":"Jul 2025 - Present","projects.shipping.title":"UDI Shipping Assistance System","projects.shipping.desc":"Operational scanning workflow that imports shipment plans, validates GS1 UDI, flags exceptions, and exports auditable completion records.","projects.shipping.dates":"Apr 2026 - May 2026","projects.udi.title":"Multi-box UDI Data Matrix Decoder","projects.udi.desc":"Benchmark-driven computer-vision POC for decoding dense carton images into GS1 business fields with safe PASS/REVIEW handling.","projects.udi.dates":"Mar 2026 - Apr 2026","projects.market888.title":"888 Card Market Platform","projects.market888.desc":"Full-stack vendor reservation and administration system with booth availability, rental inventory, and generated contracts.","projects.market888.dates":"Feb 2026 - Mar 2026","projects.ollamaDocker.title":"On-Premises LLM Hosting with Ollama","projects.ollamaDocker.desc":"Internal LLM hosting for sensitive R&D data with Ollama, Docker Compose, and two NVIDIA A40 GPUs.","projects.ollamaDocker.dates":"Apr 2024 - Mar 2025","projects.production.title":"Production Planning Copilot","projects.production.desc":"Assistant that transforms product specs into optimized production plans with domain RAG and safety rails.","projects.production.dates":"Nov 2025 - Dec 2025","projects.chatbot.title":"Automotive R&D Assistant Chatbot","projects.chatbot.desc":"Recommender system with retrieval, grounding, and policy-aware responses for automotive R&D.","projects.chatbot.dates":"Oct 2024 - Oct 2025","projects.heraklion.title":"HERAKLION","projects.heraklion.desc":"A resilience data space for municipal crisis preparedness and response, integrating heterogeneous data and a knowledge graph.","projects.heraklion.dates":"Mar 2022 - Oct 2025","projects.sustrace.title":"ADAM-SusTrace","projects.sustrace.desc":"Data pipeline and visualization for sustainability scoring across additive manufacturing processes.","projects.sustrace.dates":"Oct 2021 - Feb 2022","projects.ecommerce.title":"E-commerce Platform","projects.ecommerce.desc":"Shop build, payments, and marketing analytics for Aurore Collection.","projects.ecommerce.dates":"May 2023 - May 2024","projects.impact.title":"Composite Impact Modeling","projects.impact.desc":"Delamination modeling and visualization for high-speed helicopter components.","projects.impact.dates":"Mar 2021 - Sep 2021","projects.union.title":"ZHFLU-Union Website","projects.union.desc":"Union information site with clear navigation and member resources.","projects.union.dates":"Feb 2023 - Mar 2023","projects.xor.title":"NNs for XOR-Logic Prediction","projects.xor.desc":"Small neural net demo for logical gates with lightweight visualization.","projects.xor.dates":"Apr 2022","projects.hybridJoint.title":"Hybrid Joint Modeling","projects.hybridJoint.desc":"Failure modeling for hybrid lap joints under tensile loading in LS-DYNA.","projects.hybridJoint.dates":"May 2020 - Jan 2021","projects.sustainability.title":"Sustainability Assessment","projects.sustainability.desc":"AHP model to rank sustainability criteria across materials and processes.","projects.sustainability.dates":"Oct 2019 - Feb 2020","projects.cyclicTest.title":"Cyclic Stress Loading Test","projects.cyclicTest.desc":"Test rig and analysis for small-scale material fatigue under cyclic stress.","projects.cyclicTest.dates":"Oct 2019 - Feb 2020","projects.energy.title":"Energy Market Analysis","projects.energy.desc":"Market value evaluation for wind and solar across electricity markets.","projects.energy.dates":"Apr 2019 - Jul 2019","projects.solar.title":"Solar Cells Comparison","projects.solar.desc":"Lab study comparing PV cell performance with structured reporting.","projects.solar.dates":"Apr 2019 - Jul 2019","projects.spectro.title":"Spectroscopic Data Processing","projects.spectro.desc":"Signal processing pipeline for microalbumin test spectra in MATLAB.","projects.spectro.dates":"Feb 2018 - Sep 2018","projects.injection.title":"Injection Molding Manufacturing","projects.injection.desc":"Process follow-up and testing for switchboard parts manufacturing.","projects.injection.dates":"Sep 2015 - Jan 2016","projects.flight.title":"Automatic Flight Control","projects.flight.desc":"Quadcopter flight control design and testing with sensor feedback.","projects.flight.dates":"Mar 2015 - Jun 2015","skills.eyebrow":"Skills","skills.title":"Skills at a glance","skills.lede":"Four capability areas, from AI systems to product delivery and engineering foundations. Expand any row for the full toolkit.","skills.root.eyebrow":"Core profile","skills.root.title":"AI & Data Product Builder","skills.root.note":"I connect product framing, semantic data, software engineering, and reliable delivery.","skills.root.signal.systems":"Systems thinking","skills.root.signal.delivery":"Hands-on delivery","skills.root.signal.depth":"Cross-domain depth","skills.path.label":"How I move work from idea to impact","skills.path.frame.title":"Frame","skills.path.frame.note":"Requirements & evidence","skills.path.architect.title":"Architect","skills.path.architect.note":"Data, models & interfaces","skills.path.build.title":"Build","skills.path.build.note":"Services & experiences","skills.path.ship.title":"Ship","skills.path.ship.note":"Tests, CI/CD & operations","skills.branch.hint":"Select a branch to explore the applied skills.","skills.ai.kicker":"Applied intelligence","skills.ai.label":"AI & Knowledge Systems","skills.ai.note":"Agentic RAG, graph/vector retrieval, local models, and grounded AI systems.","skills.ai.count":"16 capabilities","skills.data.kicker":"Semantic data","skills.data.label":"Data & Knowledge","skills.data.note":"Traceable, queryable data products and knowledge systems.","skills.data.count":"9 capabilities","skills.frameworks.kicker":"Software systems","skills.frameworks.label":"Software & Data Engineering","skills.frameworks.note":"APIs, full-stack apps, CV/GS1 workflows, market data, and deployable cloud runtimes.","skills.frameworks.count":"26 capabilities","skills.languages.kicker":"Product execution","skills.languages.label":"Product & Delivery","skills.languages.note":"Client discovery, solution architecture, ownership, and repeatable delivery.","skills.languages.count":"11 capabilities","skills.mechanical.kicker":"Engineering foundation","skills.mechanical.label":"Mechanical & Systems","skills.mechanical.note":"Physical modeling, simulation, control, and experimentation.","skills.mechanical.count":"9 capabilities","skills.expand":"View toolkit","skills.cluster.orchestration":"Orchestration","skills.cluster.grounding":"Grounding","skills.cluster.experience":"Experience & quality","skills.cluster.semantic":"Semantic modeling","skills.cluster.pipeline":"Data pipelines & analytics","skills.cluster.application":"Application layer","skills.cluster.runtime":"Runtime & reliability","skills.cluster.lead":"Frame & lead","skills.cluster.delivery":"Version & deliver","skills.cluster.modeling":"Modeling & simulation","skills.cluster.physical":"Physical systems","skills.item.agentic":"Agentic workflows","skills.item.ownership":"Product ownership","skills.item.requirements":"Requirements","skills.item.agile":"Agile / Scrum","skills.item.risk":"Risk tracking","skills.item.control":"Control systems","skills.item.experimentation":"Experimentation","skills.item.signal":"Signal processing","skills.preview.agents":"Agents","skills.preview.evaluation":"Evaluation","skills.preview.graphs":"Knowledge Graphs","skills.preview.ontology":"Ontology","skills.preview.simulation":"Simulation","bookmark.jump":"Jump to","contact.eyebrow":"Let's collaborate","contact.title":"Let’s talk about applied AI","contact.lede":"I’m open to full-time and consulting work in Taiwan and with teams hiring remotely from Taiwan.","contact.email":"Email Adam","contact.phone":"Call Adam","contact.linkedin":"Connect on LinkedIn","contact.location":"Taipei, Taiwan","contact.remote":"Remote from Taiwan","contact.languages":"Mandarin / English / German","footer.tagline":"Applied AI, data & software","footer.version":"Version","footer.navLabel":"Footer navigation","footer.profilesLabel":"Professional profiles","footer.intro":"Intro","footer.projects":"Projects","footer.skills":"Skills","footer.experience":"Experience","footer.contact":"Contact","footer.resumeUs":"US resume","footer.resumeEu":"EU CV","footer.copyright":"© 2026 Adam Tang.","footer.madeBy":"Made by Adam Tang | <a href=\"https://github.com/adam951502\">@adam951502</a>","footer.rights":"All rights reserved.","experience.span.label":"Career span","experience.span.roles":"roles","experience.pills.freelance":"Freelance / Independent","experience.freelanceTaiwan.dates":"Nov 2025 - Present | Taipei, Taiwan","experience.freelanceTaiwan.title":"Independent AI & Software Engineer — Freelance / Project-based","experience.freelanceTaiwan.desc":"Taiwan-based freelance and independent engineering practice delivering client-requested AI/software systems while building products and R&D tools across GenAI, computer vision, full-stack platforms, and data automation.","experience.freelanceTaiwan.list":"<li>Client-requested systems: Production Planning Copilot; 888 Card Market Platform; Multi-box UDI Data Matrix Decoder; UDI Shipping Assistance System; and the ongoing T93.Lab Collection & Market Platform.</li><li>Independent products & R&D: T93.Lab Portfolio Analytics Workspace and PSA / SNKRDUNK card-price automation with Telegram workflows.</li><li>Owned solution architecture through delivery across agentic RAG, Python/FastAPI services, Vue/Node full-stack apps, OpenCV/GS1 workflows, Supabase/Postgres, Cloudflare/Docker, market-data APIs, and automated testing.</li><li>Turned ambiguous operational needs into testable workflows with authentication, auditability, fallbacks, caching, and CI/CD rather than one-off prototypes.</li>","projects.snkr.title":"PSA / SNKRDUNK Card Price Automation","projects.snkr.desc":"Multi-route card identification and live PSA10 pricing workflow with Telegram UX, verified mappings, caching, and resilient fallbacks.","projects.snkr.dates":"Jul 2026 - Present","skills.item.solutionArchitecture":"Solution architecture","skills.item.clientDelivery":"Client delivery","trust.years.title":"5+ years","trust.years.body":"at Fraunhofer EMI across applied research and engineering roles","trust.fraunhofer.title":"Fraunhofer EMI","trust.fraunhofer.body":"applied research in Europe's Fraunhofer network","trust.freelance.title":"Freelance AI & Software Engineer","trust.freelance.body":"client systems + independent products","trust.global.title":"Taiwan / Europe","trust.global.body":"cross-cultural, global engineering experience","trust.available.title":"Available to collaborate","trust.available.body":"projects, product builds & tech advising","journey.eyebrow":"My journey","journey.title":"From engineering fundamentals to applied AI products.","journey.body":"A quick map first. Open the sections below only when you want the details.","journey.step1.title":"Mechanical Engineering","journey.step1.body":"systems, controls & numerical thinking","journey.step2.title":"Sustainable Systems","journey.step2.body":"research, modeling & data analysis","journey.step3.title":"Fraunhofer EMI","journey.step3.body":"applied software, data & AI engineering","journey.step4.title":"Graphs → RAG → Agents","journey.step4.body":"knowledge systems evolved into GenAI workflows","journey.step5.title":"Taiwan · Build & Advise","journey.step5.body":"freelance delivery, products & applied R&D"},"zh":{"page.title":"Adam Tang｜應用 AI 系統工程師","brand.name":"Adam Tang","brand.role":"應用 AI 系統工程師","nav.intro":"介紹","nav.focus":"專注領域","nav.education":"學歷","nav.licenses":"證照","nav.experience":"經驗","nav.projects":"專案","nav.skills":"技能","nav.contact":"聯絡","nav.menu":"選單","actions.resume":"履歷","actions.talk":"聯絡我","theme.light":"亮色","theme.dark":"暗色","language.name.en":"EN","language.name.zh":"繁中","common.seeTactics":"查看策略","common.keyWork":"主要工作","hero.tagline":"應用 AI 系統工程師","hero.title":"Adam Tang","hero.lede":"我為製造與工程團隊開發 AI 助理、資訊檢索系統與 Python 後端服務。","hero.projects":"查看 AI 專案案例","hero.book":"預約通話","hero.download":"下載履歷","hero.downloadEu":"歐式履歷","hero.proof.one":"RAG 與 AI 智慧代理","hero.proof.two":"知識圖譜","hero.proof.three":"Python 與 FastAPI","hero.location.label":"所在地","hero.location.value":"台北，台灣","hero.focus.label":"專長","hero.focus.value":"應用 AI、後端系統與資料工程","hero.contact.label":"聯絡","hero.contact.value":"yushengtang1993@gmail.com","hero.phone.label":"電話","hero.phone.value":"+886927878287","hero.portrait.caption":"現於台北獨立接案，曾任職於德國 Fraunhofer EMI。","hero.availability.label":"合作形式","hero.availability.value":"接受台灣或可從台灣遠端工作的全職與顧問機會","hero.clients.label":"適合的題目","hero.clients.value":"應用 AI、AI 解決方案與智慧製造","hero.languages.label":"合作風格","hero.languages.value":"親手落地、多語溝通、以成果為導向","hero.aside.title":"跨研究與產業經歷","hero.aside.body":"來自職涯、研究與產品實作歷程中的機構與產業生態系。","hero.stats.years.value":"8+ 年","hero.stats.years.label":"在研究與產業領域開發軟體、資料與演算法系統","hero.stats.genai.value":"生成式 AI","hero.stats.genai.label":"LLM、RAG、智能體、LangChain、LangGraph","hero.stats.engineering.value":"工程","hero.stats.engineering.label":"Python、FastAPI、Flask、Docker、CI/CD","hero.stats.leadership.value":"領導","hero.stats.leadership.label":"產品負責、敏捷交付、輔導","focus.eyebrow":"我擅長的事","focus.title":"高影響力的專注方向","focus.lede":"從架構到落地，確保團隊在成果、安全與速度上保持一致。","focus.projectManagement.pill":"專案管理","focus.projectManagement.title":"敏捷交付與需求控管","focus.projectManagement.body":"Scrum、Kanban 與清晰的範疇管理。","focus.projectManagement.list":"<li>敏捷管理與需求精煉</li><li>Scrum/Kanban 流程與利害關係人更新</li><li>風險追蹤與主動化解問題</li>","focus.sustainability.pill":"永續","focus.sustainability.title":"韌性與再生系統","focus.sustainability.body":"能源、永續材料與韌性工程。","focus.sustainability.list":"<li>再生能源與生命週期分析</li><li>永續材料評估</li><li>韌性工程方法</li>","focus.webdev.pill":"網站開發","focus.webdev.title":"全端產品打造","focus.webdev.body":"前端、後端、資料與部署。","focus.webdev.list":"<li>API、伺服器、Docker 化服務</li><li>資料庫與 REST 介面</li><li>資料空間整合</li>","focus.knowledge.pill":"知識工程","focus.knowledge.title":"語意科技","focus.knowledge.body":"本體與圖形優先的資料產品。","focus.knowledge.list":"<li>本體設計與知識圖譜</li><li>圖形資料庫與 SPARQL 流程</li><li>語意建模，強化搜尋與洞見</li>","education.eyebrow":"學歷","education.title":"學術基礎","education.lede":"從機械工程走向永續系統的學習歷程；點擊各階段可展開完整細節。","education.timelineLabel":"2012 年至 2021 年學歷時間軸","education.freiburg.dates":"2018 年 10 月 - 2021 年 2 月 | 弗萊堡, 德國","education.freiburg.title":"永續系統工程碩士 - 弗萊堡大學","education.freiburg.degree":"碩士","education.freiburg.thesis":"碩論成績：1.0（德國制），等同 100/100，GPA 4.0。","education.freiburg.grade":"總成績：1.7（德國制），等同 91/100，GPA 3.6。","education.freiburg.note":"專注永續系統、材料與資料驅動分析。","education.ntust.dates":"2018 年 2 月 - 2018 年 8 月 | 台北, 台灣","education.ntust.title":"自動化與控制研究所碩士班 - 國立臺灣科技大學","education.ntust.degree":"碩士","education.ntust.detail":"完成所有必修，取得弗萊堡錄取以繼續論文與學位。","education.ntust.note":"強化控制系統、自動化與應用研究；獲准赴德完成碩論。","education.cgu.dates":"2012 年 9 月 - 2016 年 6 月 | 新北, 台灣","education.cgu.title":"機械工程學士 - 長庚大學","education.cgu.degree":"學士","education.cgu.detail":"總成績 1.3（德國制），等同 GPA 3.8/4.0。校長獎：2014/02、2014/09、2015/02。","education.cgu.note":"打好力學、材料與工程流程基礎。","licenses.eyebrow":"專業證照","licenses.title":"證照與認證","licenses.lede":"以精簡、可篩選的方式查看已驗證證照與認證。","licenses.filtersLabel":"證照類別篩選","licenses.filter.all":"全部","licenses.filter.genai":"生成式 AI","licenses.filter.data":"資料科學","licenses.filter.management":"管理","licenses.carouselLabel":"證照輪播","licenses.previous":"上一張證照","licenses.next":"下一張證照","licenses.expandAll":"展開所有證照","licenses.collapseAll":"返回輪播模式","licenses.dotsLabel":"證照輪播位置","licenses.dotLabel":"前往證照位置","licenses.pills.genai":"生成式 AI","licenses.pills.management":"管理","licenses.pills.data":"資料科學","licenses.viewCredential":"查看憑證","licenses.viewCertificate":"查看證書","licenses.viewBadge":"查看徽章","experience.eyebrow":"經驗","experience.title":"近期影響","experience.lede":"以時間軸呈現職涯、客戶專案與產品；展開任一經歷即可查看系統、負責範圍與成果。","experience.pills.fulltime":"全職","experience.pills.founder":"創辦人","experience.pills.research":"研究","experience.pills.internship":"實習","experience.pills.teaching":"教學","experience.fraunhofer2021.dates":"2021 年 10 月 - 2025 年 10 月 | 弗萊堡","experience.fraunhofer2021.title":"後端工程師與資料科學家 — Fraunhofer EMI","experience.fraunhofer2021.desc":"打造生成式 AI 助手、知識圖譜與資料管線，用於材料生命週期分析與生產規劃。","experience.fraunhofer2021.list":"<li>建立 RDF/OWL 本體與知識圖譜，聚焦積層製造 LCA</li><li>在 GraphDB 執行 SPARQL 流程並以 Python ETL 支援分析</li><li>交付具 CI/CD 的 Flask REST 服務並串接 API</li><li>指導碩士生、主導敏捷需求與 Jira 交付</li>","experience.aurore.dates":"2023 年 3 月 - 2024 年 7 月 | 台北","experience.aurore.title":"共同創辦人暨執行長 — Aurore Collection","experience.aurore.desc":"從管理、網站、行銷到商業模式，全程經營電商公司。","experience.aurore.list":"<li>啟動網站、金流、物流與分析堆疊</li><li>以行銷實驗與轉換追蹤推動成長</li><li>領導精實遠端團隊與供應商</li>","experience.fraunhofer2021spring.dates":"2021 年 4 月 - 2021 年 9 月 | 弗萊堡","experience.fraunhofer2021spring.title":"機械領域研究助理 — Fraunhofer EMI","experience.fraunhofer2021spring.desc":"為 CFRP 配置進行衝擊與分層建模，串接端到端模擬流程。","experience.fraunhofer2021spring.list":"<li>建立 LS-DYNA 模型、網格與參數調校</li><li>以 Python 分析結果並視覺化</li><li>在 Inventor 與 HyperMesh 建立幾何</li>","experience.fraunhofer2020.dates":"2020 年 5 月 - 2020 年 12 月 | 弗萊堡","experience.fraunhofer2020.title":"機械領域研究助理 — Fraunhofer EMI","experience.fraunhofer2020.desc":"拉伸條件下的複合膠接件失效建模。","experience.fraunhofer2020.list":"<li>設計並網格化 LS-DYNA 研究件</li><li>轉換模擬輸出並在 Python 自動化計算</li><li>視覺化斷裂力學結果供報告</li>","experience.cytena.dates":"2020 年 5 月 - 2020 年 12 月 | 台北","experience.cytena.title":"研究助理（實習） — cytena Bioprocess Solutions","experience.cytena.desc":"支援微生物反應器硬體組裝與電子元件。","experience.cytena.list":"<li>調校並組裝微生物反應器與停泊座</li><li>焊接控制板上的微控制器與元件</li>","experience.inatech.dates":"2019 年 12 月 - 2020 年 3 月 | 弗萊堡","experience.inatech.title":"學生研究助理 — Inatech, SSE","experience.inatech.desc":"扭轉與疲勞研究的模擬與實驗支援。","experience.inatech.list":"<li>建立 LS-DYNA 扭轉模型並以 Python 分析</li><li>執行循環應力測試並自動化步進馬達控制</li><li>組裝實驗設備並焊接元件</li>","experience.taiwanTech.dates":"2018 年 2 月 - 2018 年 8 月 | 台北","experience.taiwanTech.title":"學生研究助理 - 台科大","experience.taiwanTech.desc":"尿液微量白蛋白檢測的光譜資料處理。","experience.taiwanTech.list":"<li>建立基線校正與 MATLAB 訊號處理流程</li><li>分析原始光譜資料並撰寫報告</li>","experience.tutor.dates":"2012 年 9 月 - 2018 年 9 月 | 台北","experience.tutor.title":"家教 — 自由接案","experience.tutor.desc":"教授數理化並協助學生申請。","experience.tutor.list":"<li>教授 STEM 科目並調整國高中教材</li><li>指導備審、口試與自傳</li><li>支援特教需求與團體課程</li>","experience.cgu2015.dates":"2015 年 10 月 - 2016 年 1 月 | 桃園","experience.cgu2015.title":"學生研究助理 - 長庚大學","experience.cgu2015.desc":"支援實驗室營運與 PDMS 感測器製程研究。","experience.cgu2015.list":"<li>處理文件與設備維護</li><li>學習 PDMS 電容式壓力感測器製程</li>","experience.yiming.dates":"2015 年 7 月 - 2015 年 8 月 | 新北","experience.yiming.title":"機械工程實習生 - 益明企業","experience.yiming.desc":"在產線支援配電盤零件製造。","experience.yiming.list":"<li>協調客戶需求，串聯鑽孔、沖壓、電鍍與焊接</li><li>在主管審核前完成重複測試與修正</li>","projects.eyebrow":"精選專案","projects.title":"交付 AI、資料與工程產品","projects.lede":"先看工業 AI 助理與系統整合案例，再探索其他專案。展開案例可查看我的分工、架構與成果。","projects.filtersLabel":"專案類別篩選","projects.filter.all":"全部","projects.filter.genai":"生成式 AI","projects.filter.data":"資料","projects.filter.web":"網站","projects.filter.mechanics":"機械","projects.pills.genai":"生成式 AI","projects.pills.data":"資料","projects.pills.web":"網站","projects.pills.mechanics":"機械","projects.toggle.more":"更多","projects.toggle.less":"收合","projects.toggle.open":"展開案例","projects.toggle.close":"收合案例","projects.detail.role":"角色與負責範圍","projects.detail.status":"專案狀態","projects.detail.challenge":"要解決的問題","projects.detail.contribution":"我完成的工作","projects.detail.technical":"技術實作","projects.detail.architecture":"系統架構流程","projects.detail.outcomes":"成果與證據","projects.detail.links":"專案連結","projects.detail.architectureImage":"技術架構圖","projects.imageAlt":"專案代表畫面","projects.stock.title":"T93.Lab 投資組合分析工作區","projects.stock.desc":"私人台美投資組合工作區，整合淨資產、持倉、定期定額、風險、投資日誌與雲端同步市場資料。","projects.stock.dates":"2026 年 6 月 - 目前","projects.t93.title":"T93.Lab 收藏與市場平台","projects.t93.desc":"以 Notion 驅動的收藏品管理庫，整合估值分析、私人存取、排程發布、市場查詢與商務原型。","projects.t93.dates":"2025 年 7 月 - 目前","projects.shipping.title":"UDI 出貨輔助系統","projects.shipping.desc":"匯入出貨計畫、驗證 GS1 UDI、標示例外，並輸出可稽核完成紀錄的作業系統。","projects.shipping.dates":"2026 年 4 月 - 2026 年 5 月","projects.udi.title":"多箱 UDI Data Matrix 解碼器","projects.udi.desc":"以基準測試驅動的電腦視覺概念驗證，將高密度紙箱影像解碼為 GS1 業務欄位，並以 PASS／REVIEW 安全分流。","projects.udi.dates":"2026 年 3 月 - 2026 年 4 月","projects.market888.title":"888 卡牌市集平台","projects.market888.desc":"全端攤商預約與管理系統，整合攤位可用性、租賃庫存與合約產生。","projects.market888.dates":"2026 年 2 月 - 2026 年 3 月","projects.ollamaDocker.title":"Ollama 地端大型語言模型部署","projects.ollamaDocker.desc":"在內部伺服器上以 Ollama、Docker Compose 與兩張 NVIDIA A40 提供大型語言模型推論，支援涉及敏感資料的研發工作。","projects.ollamaDocker.dates":"2024 年 4 月 - 2025 年 3 月","projects.production.title":"生產規劃 Copilot","projects.production.desc":"以領域 RAG 與防護機制，將產品規格轉成最佳化生產計畫的助理。","projects.production.dates":"2025 年 11 月 - 2025 年 12 月","projects.chatbot.title":"汽車研發助理聊天機器人","projects.chatbot.desc":"為汽車研發打造具檢索、溯源與政策約束的推薦助理。","projects.chatbot.dates":"2024 年 10 月 - 2025 年 10 月","projects.heraklion.title":"HERAKLION","projects.heraklion.desc":"用於地方政府危機整備與應變的韌性資料空間，整合不同來源的資料與知識圖譜。","projects.heraklion.dates":"2022 年 3 月 - 2025 年 10 月","projects.sustrace.title":"ADAM-SusTrace","projects.sustrace.desc":"為積層製程的永續評分建立資料管線與視覺化。","projects.sustrace.dates":"2021 年 10 月 - 2022 年 2 月","projects.ecommerce.title":"Aurore 電商平台","projects.ecommerce.desc":"為 Aurore Collection 建立商店、金流與成長分析。","projects.ecommerce.dates":"2023 年 5 月 - 2024 年 5 月","projects.impact.title":"複合材料衝擊建模","projects.impact.desc":"高速直升機部件的分層模擬與視覺化。","projects.impact.dates":"2021 年 3 月 - 2021 年 9 月","projects.union.title":"中華職工總工會網站","projects.union.desc":"為工會打造清晰導覽與會員資源的資訊網站。","projects.union.dates":"2023 年 2 月 - 2023 年 3 月","projects.xor.title":"XOR 邏輯預測神經網路","projects.xor.desc":"以輕量視覺化展示邏輯閘的神經網路示範。","projects.xor.dates":"2022 年 4 月","projects.hybridJoint.title":"複合接頭建模","projects.hybridJoint.desc":"在 LS-DYNA 進行拉伸載荷下的複合膠接件失效建模。","projects.hybridJoint.dates":"2020 年 5 月 - 2021 年 1 月","projects.sustainability.title":"永續性評估","projects.sustainability.desc":"以 AHP 評估材料與製程的永續性優先順序。","projects.sustainability.dates":"2019 年 10 月 - 2020 年 2 月","projects.cyclicTest.title":"循環應力載入試驗","projects.cyclicTest.desc":"小型材料疲勞的循環載入試驗架設與分析。","projects.cyclicTest.dates":"2019 年 10 月 - 2020 年 2 月","projects.energy.title":"能源市場分析","projects.energy.desc":"分析風能與太陽能在各電力市場的價值。","projects.energy.dates":"2019 年 4 月 - 2019 年 7 月","projects.solar.title":"太陽能電池比較","projects.solar.desc":"比較太陽能電池效能的實驗與報告。","projects.solar.dates":"2019 年 4 月 - 2019 年 7 月","projects.spectro.title":"光譜資料處理","projects.spectro.desc":"尿液微白蛋白光譜的訊號處理流程（MATLAB）。","projects.spectro.dates":"2018 年 2 月 - 2018 年 9 月","projects.injection.title":"射出成型製造","projects.injection.desc":"跟進配電盤零件的射出成型流程與測試。","projects.injection.dates":"2015 年 9 月 - 2016 年 1 月","projects.flight.title":"自動飛行控制","projects.flight.desc":"四軸飛行器的控制設計與感測回饋測試。","projects.flight.dates":"2015 年 3 月 - 2015 年 6 月","skills.eyebrow":"技能","skills.title":"技能一覽","skills.lede":"用四個能力領域快速了解我從 AI 系統、產品交付到工程基礎的實作範圍；展開即可查看完整工具組。","skills.root.eyebrow":"核心定位","skills.root.title":"AI 與資料產品建構者","skills.root.note":"串連產品定義、語意資料、軟體工程與可靠交付。","skills.root.signal.systems":"系統思維","skills.root.signal.delivery":"親手實作與交付","skills.root.signal.depth":"跨領域深度","skills.path.label":"如何將構想推進至實際成果","skills.path.frame.title":"定義","skills.path.frame.note":"需求與證據","skills.path.architect.title":"架構","skills.path.architect.note":"資料、模型與介面","skills.path.build.title":"建置","skills.path.build.note":"服務與使用體驗","skills.path.ship.title":"交付","skills.path.ship.note":"測試、CI/CD 與維運","skills.branch.hint":"選擇一個分支，查看實際應用能力。","skills.ai.kicker":"應用智慧","skills.ai.label":"AI 與知識系統","skills.ai.note":"Agentic RAG、圖譜／向量檢索、本地模型與具依據的 AI 系統。","skills.ai.count":"16 項能力","skills.data.kicker":"語意資料","skills.data.label":"資料與知識","skills.data.note":"可追溯、可查詢的資料產品與知識系統。","skills.data.count":"9 項能力","skills.frameworks.kicker":"軟體系統","skills.frameworks.label":"軟體與資料工程","skills.frameworks.note":"API、全端應用、CV／GS1 流程、市場資料與可部署雲端執行環境。","skills.frameworks.count":"26 項能力","skills.languages.kicker":"產品執行","skills.languages.label":"產品與交付","skills.languages.note":"從客戶需求探索、方案架構與產品負責，到可重複的交付流程。","skills.languages.count":"11 項能力","skills.mechanical.kicker":"工程基礎","skills.mechanical.label":"機械與系統","skills.mechanical.note":"物理建模、模擬、控制與實驗。","skills.mechanical.count":"9 項能力","skills.expand":"查看工具","skills.cluster.orchestration":"模型編排","skills.cluster.grounding":"依據與檢索","skills.cluster.experience":"體驗與品質","skills.cluster.semantic":"語意建模","skills.cluster.pipeline":"資料管線與分析","skills.cluster.application":"應用層","skills.cluster.runtime":"執行環境與可靠性","skills.cluster.lead":"定義與帶領","skills.cluster.delivery":"版本與交付","skills.cluster.modeling":"建模與模擬","skills.cluster.physical":"實體系統","skills.item.agentic":"代理式工作流程","skills.item.ownership":"產品負責","skills.item.requirements":"需求分析","skills.item.agile":"敏捷／Scrum","skills.item.risk":"風險追蹤","skills.item.control":"控制系統","skills.item.experimentation":"實驗設計","skills.item.signal":"訊號處理","skills.preview.agents":"代理","skills.preview.evaluation":"評估","skills.preview.graphs":"知識圖譜","skills.preview.ontology":"本體","skills.preview.simulation":"模擬","bookmark.jump":"快速跳轉","contact.eyebrow":"一起合作","contact.title":"一起聊聊應用 AI","contact.lede":"我對台灣的全職與顧問機會，以及可從台灣遠端工作的團隊合作有興趣。","contact.email":"寫信給 Adam","contact.phone":"致電給 Adam","contact.linkedin":"LinkedIn 上連結","contact.location":"台灣台北","contact.remote":"可從台灣遠端工作","contact.languages":"中文／英文／德文","footer.tagline":"應用 AI、資料與軟體工程","footer.version":"版本","footer.navLabel":"頁尾導覽","footer.profilesLabel":"專業平台連結","footer.intro":"介紹","footer.projects":"專案","footer.skills":"技能","footer.experience":"經驗","footer.contact":"聯絡","footer.resumeUs":"美式履歷","footer.resumeEu":"歐式履歷","footer.copyright":"© 2026 Adam Tang。","footer.madeBy":"由 Adam Tang 製作｜<a href=\"https://github.com/adam951502\">@adam951502</a>","footer.rights":"版權所有。","experience.span.label":"職涯跨度","experience.span.roles":"段經歷","experience.pills.freelance":"自由接案 / 獨立開發","experience.freelanceTaiwan.dates":"2025 年 11 月 - 目前 | 台北，台灣","experience.freelanceTaiwan.title":"獨立 AI 與軟體工程師 — 自由接案 / 專案制","experience.freelanceTaiwan.desc":"以台灣為基地進行自由接案與獨立工程實作，交付客戶需求的 AI／軟體系統，同時打造涵蓋生成式 AI、電腦視覺、全端平台與資料自動化的產品與研發工具。","experience.freelanceTaiwan.list":"<li>客戶需求專案：生產規劃 Copilot、888 卡牌市集平台、多箱 UDI Data Matrix 解碼器、UDI 出貨輔助系統，以及持續進行中的 T93.Lab 收藏與市場平台。</li><li>獨立產品與研發：T93.Lab 投資組合分析工作區，以及整合 Telegram 工作流程的 PSA／SNKRDUNK 卡牌價格自動化。</li><li>從方案架構一路負責到交付，涵蓋 Agentic RAG、Python／FastAPI 服務、Vue／Node 全端應用、OpenCV／GS1 工作流程、Supabase／Postgres、Cloudflare／Docker、市場資料 API 與自動化測試。</li><li>將模糊的營運需求轉成可測試的工作流程，納入身分驗證、可稽核性、備援、快取與 CI/CD，而非只做一次性的展示原型。</li>","projects.snkr.title":"PSA / SNKRDUNK 卡牌價格自動化","projects.snkr.desc":"多路徑卡牌識別與即時 PSA10 價格流程，整合 Telegram 體驗、已驗證對應、快取與韌性備援。","projects.snkr.dates":"2026 年 7 月 - 目前","skills.item.solutionArchitecture":"方案架構","skills.item.clientDelivery":"客戶交付","trust.years.title":"5+ 年","trust.years.body":"於 Fraunhofer EMI 從事應用研究與工程工作","trust.fraunhofer.title":"Fraunhofer EMI","trust.fraunhofer.body":"歐洲 Fraunhofer 應用研究體系經歷","trust.freelance.title":"自由接案 AI 與軟體工程師","trust.freelance.body":"客戶系統 + 獨立產品開發","trust.global.title":"台灣 / 歐洲","trust.global.body":"跨文化、全球工程合作經驗","trust.available.title":"開放合作","trust.available.body":"專案、產品開發與技術顧問","journey.eyebrow":"我的旅程","journey.title":"從工程基礎，一路走到應用 AI 產品。","journey.body":"先快速看懂我的路徑；想深入時，再展開下方細節。","journey.step1.title":"機械工程","journey.step1.body":"系統、控制與數值思維","journey.step2.title":"永續系統","journey.step2.body":"研究、建模與資料分析","journey.step3.title":"Fraunhofer EMI","journey.step3.body":"應用軟體、資料與 AI 工程","journey.step4.title":"Graph → RAG → Agents","journey.step4.body":"從知識系統演進到 GenAI workflow","journey.step5.title":"台灣 · 開發與顧問","journey.step5.body":"自由接案、產品開發與應用研發"}}};

  const FEATURED_IDS = ['stock-toolkit', 'production-copilot', 'chatbot'];

  const TOPOLOGY_PRESETS = {
    rag: {
      projectId: 'production-copilot',
      nodes: [
        ['Query', 'Intent'],
        ['GraphDB', 'Ontology'],
        ['Vector', 'Chroma'],
        ['Grounded', 'Answer']
      ],
      stack: 'LangGraph · Neo4j · Ollama · FastAPI',
      en: {
        cta: 'Inspect Copilot Case',
        desc: 'Hybrid graph + vector retrieval grounded in manufacturing rules with local on-prem LLM inference.'
      },
      zh: {
        cta: '查看 Copilot 案例',
        desc: '結合知識圖譜與向量檢索，並以地端 Ollama 模型提供具依據的製造規劃問答。'
      }
    },
    cv: {
      projectId: 'udi-decoder',
      nodes: [
        ['Carton', 'Image'],
        ['Box ROI', 'OpenCV'],
        ['ZXing', 'GS1 Parse'],
        ['PASS /', 'REVIEW']
      ],
      stack: 'Python · OpenCV · ZXing · GS1 UDI',
      en: {
        cta: 'Inspect Vision POC',
        desc: 'Multi-box Data Matrix decoding pipeline with density-aware rescue budgets and safe PASS/REVIEW gates.'
      },
      zh: {
        cta: '查看視覺解碼案例',
        desc: '高密度紙箱多條碼定位與 GS1 UDI 解析管線，具備完整度驗證與安全覆核分流機制。'
      }
    },
    cloud: {
      projectId: 'stock-toolkit',
      nodes: [
        ['Client', 'Workspace'],
        ['CF Edge', 'Functions'],
        ['Supabase', 'Postgres'],
        ['Market', 'Sync API']
      ],
      stack: 'Cloudflare Pages · Supabase · OAuth · RPC',
      en: {
        cta: 'Inspect Analytics App',
        desc: 'Private Taiwan/US portfolio analytics workspace with OAuth, transactional RPC, and edge market adapters.'
      },
      zh: {
        cta: '查看投資分析工作區',
        desc: '整合台美股持倉、交易式 RPC 與邊緣市場報價 API 的跨裝置私有雲端分析平台。'
      }
    }
  };

  const SKILL_DOMAINS = [
    {
      key: 'ai',
      icon: 'ri-robot-2-line',
      clusters: [
        {
          labelKey: 'skills.cluster.orchestration',
          items: [
            { name: 'LangChain', img: 'assets/images/skill-icons/langchain.svg', query: 'RAG' },
            { name: 'LangGraph', img: 'assets/images/skill-icons/langgraph.svg', query: 'RAG' },
            { name: 'LlamaIndex', img: 'assets/images/skill-icons/llamaindex.png', query: 'RAG' },
            { nameKey: 'skills.item.agentic', icon: 'ri-route-line', query: 'Agentic' }
          ]
        },
        {
          labelKey: 'skills.cluster.semantic',
          items: [
            { name: 'SPARQL', icon: 'ri-article-line', query: 'SPARQL' },
            { name: 'GraphDB', icon: 'ri-node-tree', query: 'Graph' },
            { name: 'Neo4j', icon: 'ri-share-forward-line', query: 'Neo4j' },
            { nameKey: 'skills.preview.ontology', icon: 'ri-brain-line', query: 'Ontology' },
            { nameKey: 'skills.preview.graphs', icon: 'ri-share-box-line', query: 'Knowledge Graph' }
          ]
        },
        {
          labelKey: 'skills.cluster.experience',
          items: [
            { name: 'Ollama', icon: 'ri-cpu-line', query: 'Ollama' },
            { name: 'Chainlit', icon: 'ri-chat-3-line', query: 'Chainlit' },
            { name: 'RAG / GraphRAG', icon: 'ri-search-eye-line', query: 'RAG' },
            { name: 'Chroma', icon: 'ri-database-2-line', query: 'Chroma' }
          ]
        }
      ]
    },
    {
      key: 'frameworks',
      icon: 'ri-code-box-line',
      clusters: [
        {
          labelKey: 'skills.cluster.pipeline',
          items: [
            { name: 'Python', img: 'assets/images/skill-icons/python.svg', query: 'Python' },
            { name: 'Postgres / SQL', icon: 'ri-database-2-line', query: 'Postgres' },
            { name: 'Pandas', img: 'assets/images/skill-icons/pandas.svg', query: 'Pandas' },
            { name: 'OpenCV', icon: 'ri-camera-lens-line', query: 'OpenCV' },
            { name: 'GS1 UDI', icon: 'ri-qr-scan-2-line', query: 'GS1' }
          ]
        },
        {
          labelKey: 'skills.cluster.application',
          items: [
            { name: 'FastAPI', img: 'assets/images/skill-icons/fastapi.svg', query: 'FastAPI' },
            { name: 'Flask', img: 'assets/images/skill-icons/flask.svg', query: 'Flask' },
            { name: 'Vue 3', icon: 'ri-vuejs-line', query: 'Vue' },
            { name: 'Node.js / Express', icon: 'ri-server-line', query: 'Express' },
            { name: 'Telegram Bot', icon: 'ri-telegram-2-line', query: 'Telegram' }
          ]
        },
        {
          labelKey: 'skills.cluster.runtime',
          items: [
            { name: 'Docker', img: 'assets/images/icon-docker.svg', query: 'Docker' },
            { name: 'Cloudflare', icon: 'ri-cloud-line', query: 'Cloudflare' },
            { name: 'Supabase', icon: 'ri-database-line', query: 'Supabase' },
            { name: 'Playwright', icon: 'ri-window-line', query: 'Playwright' }
          ]
        }
      ]
    },
    {
      key: 'languages',
      icon: 'ri-compass-3-line',
      clusters: [
        {
          labelKey: 'skills.cluster.lead',
          items: [
            { nameKey: 'skills.item.ownership', icon: 'ri-user-star-line', query: '' },
            { nameKey: 'skills.item.requirements', icon: 'ri-file-list-3-line', query: '' },
            { nameKey: 'skills.item.agile', icon: 'ri-loop-left-line', query: '' },
            { nameKey: 'skills.item.solutionArchitecture', icon: 'ri-building-4-line', query: '' }
          ]
        },
        {
          labelKey: 'skills.cluster.delivery',
          items: [
            { name: 'Git / GitLab', icon: 'ri-git-branch-line', query: 'Git' },
            { name: 'GitHub Actions', img: 'assets/images/skill-github-action.svg', query: 'GitHub' },
            { name: 'CI/CD', icon: 'ri-tools-line', query: 'CI/CD' },
            { name: 'Jira / Notion', icon: 'ri-task-line', query: 'Notion' }
          ]
        }
      ]
    },
    {
      key: 'mechanical',
      icon: 'ri-tools-line',
      clusters: [
        {
          labelKey: 'skills.cluster.modeling',
          items: [
            { name: 'LS-DYNA', img: 'assets/images/skill-icons/ls-dyna.png', query: 'LS-DYNA' },
            { name: 'FEM', icon: 'ri-box-3-line', query: 'FEM' },
            { name: 'Moldex3D', icon: 'ri-shape-2-line', query: 'Moldex3D' },
            { name: 'SolidWorks', icon: 'ri-compasses-2-line', query: 'SolidWorks' }
          ]
        },
        {
          labelKey: 'skills.cluster.physical',
          items: [
            { name: 'Arduino', icon: 'ri-cpu-line', query: 'Arduino' },
            { name: 'MATLAB', icon: 'ri-pulse-line', query: 'MATLAB' },
            { nameKey: 'skills.item.control', icon: 'ri-focus-3-line', query: 'Control' },
            { nameKey: 'skills.item.experimentation', icon: 'ri-flask-line', query: 'Fatigue' }
          ]
        }
      ]
    }
  ];

  const EDU_MILESTONES = [
    {
      key: 'cgu',
      period: '2012 – 2016',
      logo: 'assets/images/cgu.png',
      alt: 'Chang Gung University',
      extras: ['education.cgu.detail'],
      isLatest: false
    },
    {
      key: 'ntust',
      period: '2018',
      logo: 'assets/images/NTUST_logo.png',
      alt: 'NTUST',
      extras: ['education.ntust.detail'],
      isLatest: false
    },
    {
      key: 'freiburg',
      period: '2018 – 2021',
      logo: 'assets/images/uni.png',
      alt: 'University of Freiburg',
      extras: ['education.freiburg.thesis', 'education.freiburg.grade'],
      isLatest: true
    }
  ];

  const state = {
    lang: localStorage.getItem('lang') || (navigator.language && navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'),
    theme: localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    filter: 'all',
    search: '',
    viewMode: 'grid',
    activeTopo: 'rag',
    activeJourneyStep: 4,
    expFilter: 'all',
    showAllExpItems: false,
    allExpExpanded: false,
    openExpIds: new Set(['freelance-taiwan']),
    openEduKeys: new Set(['freiburg']),
    activeEduIndex: 2,
    projects: [],
    experience: [],
    i18n: { en: {}, zh: {} },
    filteredProjects: [],
    activeProjectIndex: -1
  };

  function t(key, fallback = '') {
    const dict = state.i18n[state.lang] || state.i18n.en || {};
    return dict[key] !== undefined ? dict[key] : (state.i18n.en[key] !== undefined ? state.i18n.en[key] : fallback);
  }

  function resolveAssetSrc(relPath) {
    if (!relPath) return '';
    if (relPath.startsWith('http') || relPath.startsWith('../')) return relPath;
    return '../' + relPath.replace(/^\.\//, '');
  }

  /* Split "2025 年 11 月 - 目前 | 台北，台灣" into clean compact non-wrapping date + location */
  function parseDateAndLocation(raw) {
    const parts = String(raw || '').split('|').map(s => s.trim());
    const dateRaw = parts[0] || '';
    const location = parts[1] || '';

    // Format Chinese date cleanly: "2025 年 11 月 - 目前" -> "2025.11 – 目前"
    let compactDate = dateRaw;
    if (/年/.test(dateRaw)) {
      compactDate = dateRaw
        .replace(/(\d{4})\s*年\s*(\d{1,2})\s*月/g, (_, y, m) => `${y}.${m.padStart(2, '0')}`)
        .replace(/\s*-\s*/g, ' – ');
    } else {
      compactDate = dateRaw.replace(/\s*-\s*/g, ' – ');
    }
    return { compactDate, location, dateRaw };
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    const icon = document.getElementById('theme-icon');
    const metaTheme = document.getElementById('meta-theme-color');
    if (icon) icon.className = theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#15110f' : '#f5efe8');
  }

  function applyTranslations() {
    const isChinese = state.lang === 'zh';
    document.documentElement.lang = isChinese ? 'zh-Hant' : 'en';
    document.getElementById('lang-toggle').setAttribute('aria-checked', String(isChinese));
    const langLabel = document.getElementById('lang-label');
    langLabel.lang = document.documentElement.lang;
    langLabel.textContent = isChinese ? '中' : 'EN';
    document.getElementById('backToTop').setAttribute('aria-label', isChinese ? '回到頂端' : 'Back to top');
    document.getElementById('affiliation-pause').textContent = isChinese ? '暫停輪播' : 'Pause scrolling';

    const searchInput = document.getElementById('project-search');
    if (searchInput) {
      searchInput.placeholder = state.lang === 'zh'
        ? '搜尋 Python、RAG、Docker、FastAPI...'
        : 'Search Python, RAG, Docker, FastAPI...';
    }

    const expAllBtn = document.getElementById('exp-filter-all');
    const expIndBtn = document.getElementById('exp-filter-industry');
    const expResBtn = document.getElementById('exp-filter-research');
    if (expAllBtn) expAllBtn.textContent = state.lang === 'zh' ? '全部軌跡 (11)' : 'All Tracks (11)';
    if (expIndBtn) expIndBtn.textContent = state.lang === 'zh' ? '產業與創業' : 'Industry & Founder';
    if (expResBtn) expResBtn.textContent = state.lang === 'zh' ? '研究與實習' : 'Research & Academic';

    const toggleAllLbl = document.getElementById('toggle-all-exp-label');
    if (toggleAllLbl) {
      toggleAllLbl.textContent = state.allExpExpanded
        ? (state.lang === 'zh' ? '全部收合' : 'Collapse All')
        : (state.lang === 'zh' ? '全部展開' : 'Expand All');
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val && typeof val === 'string') {
        el.textContent = val;
      }
    });
  }

  /* Interactive Topology Console */
  function renderTopology(modeKey) {
    state.activeTopo = modeKey;
    const preset = TOPOLOGY_PRESETS[modeKey] || TOPOLOGY_PRESETS.rag;
    document.querySelectorAll('.topo-tab').forEach(btn => {
      const active = btn.getAttribute('data-topo') === modeKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    preset.nodes.forEach((pair, idx) => {
      const titleEl = document.getElementById(`svg-n${idx + 1}`);
      const subEl = document.getElementById(`svg-s${idx + 1}`);
      if (titleEl) titleEl.textContent = pair[0];
      if (subEl) subEl.textContent = pair[1];
    });

    document.getElementById('topo-stack').textContent = preset.stack;
    const copy = preset[state.lang] || preset.en;
    document.getElementById('topo-cta-text').textContent = copy.cta;
    document.getElementById('topo-desc').textContent = copy.desc;
  }

  /* Interactive 5-Stage Career Journey */
  function renderJourney() {
    const nodesContainer = document.getElementById('journey-nodes');
    const detailPanel = document.getElementById('journey-detail-panel');
    const fillBar = document.getElementById('journey-progress-fill');
    if (!nodesContainer || !detailPanel) return;

    const steps = [1, 2, 3, 4, 5].map(num => ({
      num,
      title: t(`journey.step${num}.title`),
      body: t(`journey.step${num}.body`)
    }));

    nodesContainer.innerHTML = steps.map((s, idx) => `
      <button type="button" class="journey-node-btn ${idx === state.activeJourneyStep ? 'active' : ''}"
        data-journey-idx="${idx}" role="tab" aria-selected="${idx === state.activeJourneyStep}">
        <span class="j-step-badge">STAGE 0${s.num}</span>
        <strong>${s.title}</strong>
        <span class="j-sub">${s.body}</span>
      </button>
    `).join('');

    const current = steps[state.activeJourneyStep] || steps[0];
    if (fillBar) {
      fillBar.style.width = `${((state.activeJourneyStep + 1) / steps.length) * 100}%`;
    }

    const jumpHint = state.lang === 'zh' ? '探索相關專案' : 'Explore matching work';
    const stageCategories = ['mechanics', 'data', 'data', 'genai', 'all'];
    const targetCat = stageCategories[state.activeJourneyStep] || 'all';

    detailPanel.innerHTML = `
      <div>
        <span class="mono-tag">STAGE 0${current.num} / 05</span>
        <h3>${current.title}</h3>
        <p>${current.body}</p>
      </div>
      <button type="button" class="secondary-btn compact-btn" id="journey-filter-jump" data-target-cat="${targetCat}">
        <i class="ri-filter-3-line"></i>
        <span>${jumpHint}</span>
      </button>
    `;

    nodesContainer.querySelectorAll('.journey-node-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeJourneyStep = Number(btn.getAttribute('data-journey-idx'));
        renderJourney();
      });
    });

    const jumpBtn = document.getElementById('journey-filter-jump');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        jumpToProjects(jumpBtn.getAttribute('data-target-cat'), '');
      });
    }
  }

  function createProjectCard(project, isFeatured = false) {
    const content = (project.content && (project.content[state.lang] || project.content.en)) || {};
    const catLabel = t(project.pillKey, project.category.toUpperCase());
    const imgSrc = resolveAssetSrc(project.image);
    const chips = (project.chips || []).slice(0, isFeatured ? 5 : 4);
    const viewText = state.lang === 'zh' ? '開啟架構案例' : 'Open case study';

    const card = document.createElement('article');
    card.className = 'project-card spotlight-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', content.title || project.id);

    card.innerHTML = `
      <div class="project-thumb">
        <img src="${imgSrc}" alt="${content.title || project.id}" loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.hidden=false;">
        <div class="thumb-fallback" hidden>
          <i class="${project.icon || 'ri-code-box-line'}"></i>
          <span>${catLabel}</span>
        </div>
        <span class="project-cat-tag">
          <i class="${project.icon || 'ri-folder-line'}"></i>
          ${catLabel}
        </span>
      </div>
      <div class="project-body">
        <span class="project-dates">${content.dates || ''}</span>
        <h3 class="project-title">${content.title || project.id}</h3>
        <p class="project-summary">${content.summary || ''}</p>
        <div class="chip-row">
          ${chips.map(c => `<span class="tech-chip">${c}</span>`).join('')}
        </div>
        <div class="card-footer-cta">
          <span>${viewText}</span>
          <i class="ri-arrow-right-up-line"></i>
        </div>
      </div>
    `;

    const openHandler = () => openProjectDrawerById(project.id);
    card.addEventListener('click', openHandler);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openHandler();
      }
    });
    return card;
  }

  function renderFeaturedProjects() {
    const container = document.getElementById('featured-projects-grid');
    if (!container) return;
    container.innerHTML = '';
    const featured = FEATURED_IDS
      .map(id => state.projects.find(p => p.id === id))
      .filter(Boolean);
    const list = featured.length ? featured : state.projects.slice(0, 3);
    list.forEach(p => container.appendChild(createProjectCard(p, true)));
  }

  function updateCategoryCounts() {
    const counts = { all: state.projects.length, genai: 0, data: 0, web: 0, mechanics: 0 };
    state.projects.forEach(p => {
      if (counts[p.category] !== undefined) counts[p.category]++;
    });
    Object.keys(counts).forEach(cat => {
      const el = document.getElementById('count-' + cat);
      if (el) el.textContent = counts[cat];
    });
  }

  function renderProjectsGrid() {
    const grid = document.getElementById('projects-grid');
    const emptyEl = document.getElementById('projects-empty');
    if (!grid) return;

    grid.classList.toggle('compact-view', state.viewMode === 'compact');

    const q = state.search.trim().toLowerCase();
    state.filteredProjects = state.projects.filter(p => {
      const matchCat = state.filter === 'all' || p.category === state.filter;
      if (!matchCat) return false;
      if (!q) return true;
      const en = (p.content && p.content.en) || {};
      const zh = (p.content && p.content.zh) || {};
      const haystack = [
        p.id,
        p.category,
        ...(p.chips || []),
        en.title, en.summary, en.role, en.challenge,
        zh.title, zh.summary, zh.role, zh.challenge
      ].filter(Boolean).join(' ').toLowerCase();
      return haystack.includes(q);
    });

    grid.innerHTML = '';
    if (!state.filteredProjects.length) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    state.filteredProjects.forEach(p => grid.appendChild(createProjectCard(p, false)));
    bindSpotlightCards();
  }

  function jumpToProjects(category = 'all', searchKeyword = '') {
    state.filter = category;
    state.search = searchKeyword;
    const searchInput = document.getElementById('project-search');
    const clearBtn = document.getElementById('clear-search');
    if (searchInput) searchInput.value = searchKeyword;
    if (clearBtn) clearBtn.hidden = !searchKeyword;

    document.querySelectorAll('#project-filters .filter-pill').forEach(b => {
      const active = b.getAttribute('data-filter') === category;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderProjectsGrid();
    const target = document.getElementById('projects');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }

  /* ==========================================================================
     EXPERIENCE CENTER-SPINE NODE ROADMAP
     ========================================================================== */
  function matchesExpFilter(item) {
    if (state.expFilter === 'all') return true;
    const pill = item.pillKey || '';
    if (state.expFilter === 'industry') {
      return pill.includes('freelance') || pill.includes('fulltime') || pill.includes('founder');
    }
    if (state.expFilter === 'research') {
      return pill.includes('research') || pill.includes('internship') || pill.includes('teaching');
    }
    return true;
  }

  function renderExperience() {
    const list = document.getElementById('experience-list');
    const spanBadge = document.getElementById('experience-span-badge');
    const moreWrap = document.getElementById('exp-more-wrap');
    const moreLabel = document.getElementById('toggle-more-exp-label');
    if (!list) return;

    const totalFiltered = state.experience.filter(matchesExpFilter);
    if (spanBadge) {
      const ongoing = state.lang === 'zh' ? '目前' : 'Present';
      const rolesWord = state.lang === 'zh' ? '段經歷' : 'roles';
      spanBadge.textContent = `2012 – ${ongoing} · ${totalFiltered.length} ${rolesWord}`;
    }

    const limit = (state.expFilter === 'all' && !state.showAllExpItems) ? 5 : totalFiltered.length;
    const visibleItems = totalFiltered.slice(0, limit);

    if (moreWrap && moreLabel) {
      if (state.expFilter !== 'all' || totalFiltered.length <= 5) {
        moreWrap.hidden = true;
      } else {
        moreWrap.hidden = false;
        moreLabel.textContent = state.showAllExpItems
          ? (state.lang === 'zh' ? '收合為精選 5 段經歷' : 'Show Recent 5 Roles')
          : (state.lang === 'zh' ? `展開完整職涯軌跡（共 ${totalFiltered.length} 段）` : `Show Full Career Track (${totalFiltered.length})`);
      }
    }

    list.innerHTML = '';
    visibleItems.forEach((item, idx) => {
      const isLatest = item.id === 'freelance-taiwan' && idx === 0;
      const sideClass = idx % 2 === 0 ? 'side-left' : 'side-right';
      const isOpen = state.allExpExpanded || state.openExpIds.has(item.id);
      const numStr = String(idx + 1).padStart(2, '0');
      const { compactDate, location } = parseDateAndLocation(t(item.datesKey));

      const rawList = t(item.listKey, '');
      let bulletHtml = '';
      if (Array.isArray(rawList)) {
        bulletHtml = `<ul class="exp-bullets">${rawList.map(b => `<li>${b}</li>`).join('')}</ul>`;
      } else if (typeof rawList === 'string' && rawList.trim()) {
        bulletHtml = `<ul class="exp-bullets">${rawList}</ul>`;
      }

      const row = document.createElement('div');
      row.className = `exp-node-row ${sideClass} ${isLatest ? 'is-latest' : ''} ${isOpen ? 'is-open' : ''}`;

      row.innerHTML = `
        <div class="exp-node-marker" aria-hidden="true">
          <span class="exp-node-dot"></span>
          <span class="exp-spine-pill">${compactDate}</span>
        </div>
        <div class="exp-card-slot">
          <span class="exp-connector-arm" aria-hidden="true"></span>
          <article class="exp-card spotlight-card">
            <button type="button" class="exp-card-trigger" aria-expanded="${isOpen}">
              <div class="exp-card-top">
                <div class="exp-meta-left">
                  <span class="exp-index-num">${numStr}</span>
                  <span class="exp-mobile-date">${compactDate}</span>
                  ${location ? `<span class="exp-loc-pill"><i class="ri-map-pin-2-line"></i> ${location}</span>` : ''}
                </div>
                <div class="exp-meta-right">
                  <span class="exp-icon-square" aria-hidden="true"><i class="${item.pillIcon || 'ri-briefcase-line'}"></i></span>
                  <span class="role-pill">${t(item.pillKey)}</span>
                </div>
              </div>
              <div class="exp-card-title-row">
                <h3 class="exp-card-title">${t(item.titleKey)}</h3>
                <span class="plus-toggle-btn" aria-hidden="true"><i class="ri-add-line"></i></span>
              </div>
            </button>
            <div class="collapsible-body">
              <div class="collapsible-inner">
                <div class="exp-details-content">
                  <p class="exp-desc">${t(item.descKey)}</p>
                  ${bulletHtml}
                </div>
              </div>
            </div>
          </article>
        </div>
      `;

      const trigger = row.querySelector('.exp-card-trigger');
      trigger.addEventListener('click', () => {
        const nowOpen = row.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(nowOpen));
        if (nowOpen) {
          state.openExpIds.add(item.id);
        } else {
          state.openExpIds.delete(item.id);
          state.allExpExpanded = false;
          applyTranslations();
        }
      });

      list.appendChild(row);
    });

    bindSpotlightCards();
    updateExpSpineProgress();
  }

  function updateExpSpineProgress() {
    const wrap = document.getElementById('exp-spine-wrap');
    const fill = document.getElementById('exp-spine-fill');
    if (!wrap || !fill) return;
    const rect = wrap.getBoundingClientRect();
    const viewH = window.innerHeight;
    const start = viewH * 0.65;
    const progress = (start - rect.top) / Math.max(1, rect.height);
    const clamped = Math.max(0.06, Math.min(1, progress));
    fill.style.transform = `scaleY(${clamped.toFixed(3)})`;
  }

  /* ==========================================================================
     EDUCATION HORIZONTAL 3-NODE ROADMAP
     ========================================================================== */
  function updateEduTrackBeam(index) {
    state.activeEduIndex = index;
    const beam = document.getElementById('edu-track-beam');
    if (beam) {
      // 3 nodes: 0 -> 0.12, 1 -> 0.5, 2 -> 1.0
      const scales = [0.15, 0.52, 1];
      beam.style.transform = `scaleX(${scales[index] ?? 1})`;
    }
    document.querySelectorAll('.edu-step').forEach((step, idx) => {
      step.classList.toggle('is-active', idx === index);
    });
  }

  function renderEducation() {
    const grid = document.getElementById('education-grid');
    if (!grid) return;

    grid.innerHTML = '';
    EDU_MILESTONES.forEach((m, idx) => {
      const isOpen = state.openEduKeys.has(m.key);
      const { compactDate, location } = parseDateAndLocation(t(`education.${m.key}.dates`));

      const li = document.createElement('li');
      li.className = `edu-step ${m.isLatest ? 'is-latest' : ''} ${idx === state.activeEduIndex ? 'is-active' : ''}`;

      const extrasHtml = m.extras
        .map(k => t(k))
        .filter(Boolean)
        .map(text => `<p class="edu-detail-highlight">${text}</p>`)
        .join('');

      li.innerHTML = `
        <div class="edu-marker">
          <span class="edu-dot" aria-hidden="true"></span>
          <span class="edu-period-pill">${m.period}</span>
        </div>
        <article class="edu-node-card spotlight-card ${isOpen ? 'is-open' : ''}">
          <button type="button" class="edu-card-trigger" aria-expanded="${isOpen}">
            <div class="edu-card-top">
              <div class="school-logo-box">
                <img src="${resolveAssetSrc(m.logo)}" alt="${m.alt}" loading="lazy" onerror="this.style.display='none'">
              </div>
              <span class="degree-pill">${t(`education.${m.key}.degree`)}</span>
            </div>
            <div>
              <div class="edu-meta-line">
                <span class="edu-date-sub">${compactDate}</span>
                ${location ? `<span class="exp-loc-pill"><i class="ri-map-pin-2-line"></i> ${location}</span>` : ''}
              </div>
              <div class="edu-card-bottom">
                <h3 class="edu-title">${t(`education.${m.key}.title`)}</h3>
                <span class="plus-toggle-btn" aria-hidden="true"><i class="ri-add-line"></i></span>
              </div>
            </div>
          </button>
          <div class="collapsible-body">
            <div class="collapsible-inner">
              <div class="edu-details-content">
                ${extrasHtml}
                <p class="edu-detail-note">${t(`education.${m.key}.note`)}</p>
              </div>
            </div>
          </div>
        </article>
      `;

      const card = li.querySelector('.edu-node-card');
      const trigger = li.querySelector('.edu-card-trigger');

      li.addEventListener('mouseenter', () => updateEduTrackBeam(idx));
      trigger.addEventListener('click', () => {
        const nowOpen = card.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(nowOpen));
        if (nowOpen) state.openEduKeys.add(m.key);
        else state.openEduKeys.delete(m.key);
        updateEduTrackBeam(idx);
      });

      grid.appendChild(li);
    });

    updateEduTrackBeam(state.activeEduIndex);
    bindSpotlightCards();
  }

  function renderSkillsMatrix() {
    const matrix = document.getElementById('skills-matrix');
    if (!matrix) return;

    matrix.innerHTML = SKILL_DOMAINS.map(domain => {
      const clustersHtml = domain.clusters.map(cluster => `
        <div class="skill-cluster-block">
          <p class="cluster-label">${t(cluster.labelKey)}</p>
          <div class="interactive-chips">
            ${cluster.items.map(item => {
              const label = item.nameKey ? t(item.nameKey) : item.name;
              const visual = item.img
                ? `<img src="${resolveAssetSrc(item.img)}" alt="" loading="lazy" onerror="this.style.display='none'">`
                : `<i class="${item.icon || 'ri-checkbox-blank-circle-line'}"></i>`;
              return `<button type="button" class="skill-chip-btn" data-skill-query="${item.query || ''}" title="Filter projects by ${label}">
                ${visual}
                <span>${label}</span>
              </button>`;
            }).join('')}
          </div>
        </div>
      `).join('');

      return `
        <article class="graphic-card skill-domain-card spotlight-card">
          <div class="skill-domain-head">
            <div class="skill-domain-title-wrap">
              <div class="skill-domain-icon"><i class="${domain.icon}"></i></div>
              <div>
                <span class="eyebrow" style="margin:0">${t('skills.' + domain.key + '.kicker')}</span>
                <h3>${t('skills.' + domain.key + '.label')}</h3>
              </div>
            </div>
            <span class="version-tag mono">${t('skills.' + domain.key + '.count')}</span>
          </div>
          <p class="skill-domain-note">${t('skills.' + domain.key + '.note')}</p>
          ${clustersHtml}
        </article>
      `;
    }).join('');

    matrix.querySelectorAll('.skill-chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = btn.getAttribute('data-skill-query');
        jumpToProjects('all', q);
      });
    });
  }

  function openProjectDrawerById(id) {
    const list = state.filteredProjects.length ? state.filteredProjects : state.projects;
    let idx = list.findIndex(p => p.id === id);
    if (idx === -1) {
      state.filteredProjects = [...state.projects];
      idx = state.filteredProjects.findIndex(p => p.id === id);
    }
    if (idx === -1) return;
    state.activeProjectIndex = idx;
    renderDrawerContent(state.filteredProjects[idx]);
    const backdrop = document.getElementById('project-drawer-backdrop');
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectDrawer() {
    const backdrop = document.getElementById('project-drawer-backdrop');
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function renderDrawerContent(project) {
    const content = (project.content && (project.content[state.lang] || project.content.en)) || {};
    const catEl = document.getElementById('drawer-category');
    const bodyEl = document.getElementById('drawer-body');
    catEl.innerHTML = `<i class="${project.icon || 'ri-folder-line'}"></i> ${t(project.pillKey, project.category)}`;

    const imgSrc = resolveAssetSrc(project.image);
    const listSection = (titleKey, icon, items) => {
      if (!Array.isArray(items) || !items.length) return '';
      return `
        <div class="drawer-section">
          <h3><i class="${icon}"></i> ${t(titleKey)}</h3>
          <ul class="drawer-list">${items.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>
      `;
    };

    const archSection = Array.isArray(content.architecture) && content.architecture.length ? `
      <div class="drawer-section">
        <h3><i class="ri-node-tree"></i> ${t('projects.detail.architecture', 'Architecture path')}</h3>
        <div class="arch-grid">
          ${content.architecture.map((a, idx) => `
            <div class="arch-box">
              <strong><span class="arch-step-pill">0${idx + 1}</span> ${a.label}</strong>
              <span>${a.detail}</span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    const linksSection = Array.isArray(project.links) && project.links.length ? `
      <div class="drawer-section">
        <h3><i class="ri-external-link-line"></i> ${t('projects.detail.links', 'Project links')}</h3>
        <div class="drawer-links-row">
          ${project.links.map(l => `
            <a href="${l.url}" target="_blank" rel="noopener" class="secondary-btn compact-btn">
              <i class="${l.icon || 'ri-link'}"></i>
              <span>${(l.label && (l.label[state.lang] || l.label.en)) || l.label || 'Open Link'}</span>
            </a>
          `).join('')}
        </div>
      </div>
    ` : '';

    bodyEl.innerHTML = `
      ${imgSrc ? `<img src="${imgSrc}" alt="${content.title || ''}" class="drawer-hero-img" onerror="this.style.display='none'">` : ''}
      <div class="drawer-header">
        <span class="project-dates">${content.dates || ''}</span>
        <h2 id="drawer-title">${content.title || project.id}</h2>
        <p class="section-lede">${content.summary || ''}</p>
      </div>

      <div class="drawer-meta-grid">
        <div class="drawer-meta-item">
          <small>${t('projects.detail.role', 'Role')}</small>
          <strong>${content.role || 'Engineer'}</strong>
        </div>
        <div class="drawer-meta-item">
          <small>${t('projects.detail.status', 'Status')}</small>
          <strong>${content.status || 'Completed'}</strong>
        </div>
      </div>

      <div class="chip-row">
        ${(project.chips || []).map(c => `<span class="tech-chip">${c}</span>`).join('')}
      </div>

      ${content.challenge ? `
        <div class="drawer-section">
          <h3><i class="ri-focus-2-line"></i> ${t('projects.detail.challenge', 'Problem to solve')}</h3>
          <p>${content.challenge}</p>
        </div>
      ` : ''}

      ${listSection('projects.detail.contribution', 'ri-hammer-line', content.contribution)}
      ${listSection('projects.detail.technical', 'ri-cpu-line', content.technical)}
      ${archSection}
      ${listSection('projects.detail.outcomes', 'ri-checkbox-circle-line', content.outcomes)}
      ${linksSection}
    `;
    bodyEl.scrollTop = 0;
  }

  /* Desktop Nav Sliding Indicator */
  function updateNavIndicator() {
    const nav = document.getElementById('desktop-nav');
    const indicator = document.getElementById('desktop-nav-indicator');
    const activeLink = nav && nav.querySelector('.nav-link.active');
    if (!nav || !indicator || !activeLink) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (linkRect.width === 0) return;
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform = `translateX(${linkRect.left - navRect.left - 4}px)`;
  }

  /* Cursor Spotlight & Subtle 3D Tilt */
  function bindSpotlightCards() {
    document.querySelectorAll('.spotlight-card').forEach(card => {
      if (card.dataset.spotlightBound === 'true') return;
      card.dataset.spotlightBound = 'true';
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        if (card.classList.contains('tilt-card') && window.innerWidth >= 960) {
          const rx = ((y / rect.height) - 0.5) * -4;
          const ry = ((x / rect.width) - 0.5) * 4;
          card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        }
      });
      card.addEventListener('pointerleave', () => {
        if (card.classList.contains('tilt-card')) {
          card.style.transform = '';
        }
      });
    });
  }

  /* Scroll Reveal & Animated Counters */
  function setupRevealAndCounters() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const revealEls = document.querySelectorAll('.reveal-up');
    const viewportHeight = window.innerHeight;
    const offscreen = [...revealEls].filter(element => element.getBoundingClientRect().top >= viewportHeight);
    offscreen.forEach(element => { element.dataset.revealPending = ''; });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        entry.target.querySelectorAll('[data-count-target]').forEach(el => {
          if (el.dataset.counted === 'true') return;
          el.dataset.counted = 'true';
          const target = Number(el.getAttribute('data-count-target'));
          const suffix = el.getAttribute('data-count-suffix') || '';
          let current = 0;
          const step = () => {
            current++;
            el.textContent = `${current}${suffix}`;
            if (current < target) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    offscreen.forEach(element => observer.observe(element));
  }

  function renderAll() {
    applyTranslations();
    renderTopology(state.activeTopo);
    renderJourney();
    renderFeaturedProjects();
    updateCategoryCounts();
    renderProjectsGrid();
    renderExperience();
    renderEducation();
    renderSkillsMatrix();
    bindSpotlightCards();
    requestAnimationFrame(updateNavIndicator);
  }

  function setupAffiliationCarousel() {
    const viewport = document.querySelector('.affiliation-marquee');
    const track = viewport.querySelector('.affiliation-track');
    const original = track.firstElementChild;
    const pauseButton = document.getElementById('affiliation-pause');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const loopDuration = 34_000;
    let cycleWidth = 0;
    let offset = 0;
    let frame = 0;
    let lastTime = 0;
    let visible = false;
    let hovered = false;
    let paused = false;
    let drag = null;

    function moveBy(distance) {
      offset = ((offset + distance) % cycleWidth + cycleWidth) % cycleWidth;
      track.style.transform = `translateX(${-offset}px)`;
    }

    function resizeTrack() {
      cycleWidth = original.getBoundingClientRect().width;
      if (!cycleWidth) return;
      const groups = Math.ceil(viewport.clientWidth / cycleWidth) + 1;
      while (track.childElementCount > groups) track.lastElementChild.remove();
      while (track.childElementCount < groups) {
        const duplicate = original.cloneNode(true);
        duplicate.setAttribute('aria-hidden', 'true');
        track.append(duplicate);
      }
      moveBy(0);
    }

    function tick(time) {
      if (lastTime) moveBy(Math.min(32, time - lastTime) * cycleWidth / loopDuration);
      lastTime = time;
      frame = requestAnimationFrame(tick);
    }

    function updateMotion() {
      const canPlay = visible && cycleWidth > 0 && !paused && !drag && !hovered
        && !reducedMotion.matches && !viewport.matches(':focus-visible');
      if (canPlay && !frame) {
        lastTime = 0;
        frame = requestAnimationFrame(tick);
      } else if (!canPlay && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    function updateMotionPreference() {
      pauseButton.hidden = reducedMotion.matches;
      updateMotion();
    }

    viewport.classList.add('is-looping');
    resizeTrack();
    new ResizeObserver(() => {
      resizeTrack();
      updateMotion();
    }).observe(viewport);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateMotion();
    }).observe(viewport);
    reducedMotion.addEventListener('change', updateMotionPreference);
    updateMotionPreference();

    pauseButton.addEventListener('click', () => {
      paused = !paused;
      pauseButton.setAttribute('aria-pressed', String(paused));
      updateMotion();
    });

    viewport.addEventListener('pointerenter', event => {
      hovered = event.pointerType === 'mouse';
      updateMotion();
    });
    viewport.addEventListener('pointerleave', () => {
      hovered = false;
      updateMotion();
    });
    viewport.addEventListener('focus', updateMotion);
    viewport.addEventListener('blur', updateMotion);

    viewport.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || !cycleWidth) return;
      drag = { id: event.pointerId, x: event.clientX };
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add('is-dragging');
      updateMotion();
    });
    viewport.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId) return;
      moveBy(drag.x - event.clientX);
      drag.x = event.clientX;
    });
    viewport.addEventListener('lostpointercapture', event => {
      if (drag?.id !== event.pointerId) return;
      drag = null;
      viewport.classList.remove('is-dragging');
      updateMotion();
    });
    viewport.addEventListener('keydown', event => {
      if (!cycleWidth || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
      event.preventDefault();
      moveBy(cycleWidth / original.childElementCount * (event.key === 'ArrowRight' ? 1 : -1));
      updateMotion();
    });
  }

  function setupEvents() {
    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Language toggle
    document.getElementById('lang-toggle').addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'zh' : 'en';
      localStorage.setItem('lang', state.lang);
      renderAll();
      if (!document.getElementById('project-drawer-backdrop').hidden && state.activeProjectIndex >= 0) {
        renderDrawerContent(state.filteredProjects[state.activeProjectIndex]);
      }
    });

    // Resume dropdown
    const dropdown = document.getElementById('header-resume-dropdown');
    const resumeBtn = document.getElementById('header-resume-btn');
    resumeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dropdown.classList.toggle('open');
      resumeBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', () => {
      dropdown.classList.remove('open');
      resumeBtn.setAttribute('aria-expanded', 'false');
    });

    // Hero proof chips jump
    document.querySelectorAll('.proof-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        jumpToProjects(btn.getAttribute('data-jump-filter'), btn.getAttribute('data-jump-search'));
      });
    });

    // Interactive Topology Tabs & Case Inspector
    document.querySelectorAll('.topo-tab').forEach(tab => {
      tab.addEventListener('click', () => renderTopology(tab.getAttribute('data-topo')));
    });
    document.getElementById('topo-inspect-btn').addEventListener('click', () => {
      const preset = TOPOLOGY_PRESETS[state.activeTopo] || TOPOLOGY_PRESETS.rag;
      openProjectDrawerById(preset.projectId);
    });

    // View mode switcher (Grid vs Compact List)
    document.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.view-btn').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        state.viewMode = btn.getAttribute('data-view');
        renderProjectsGrid();
      });
    });

    // Project Filter pills
    document.querySelectorAll('#project-filters .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#project-filters .filter-pill').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.filter = btn.getAttribute('data-filter');
        renderProjectsGrid();
      });
    });

    // Search input
    const searchInput = document.getElementById('project-search');
    const clearBtn = document.getElementById('clear-search');
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      clearBtn.hidden = !state.search;
      renderProjectsGrid();
    });
    clearBtn.addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      clearBtn.hidden = true;
      renderProjectsGrid();
    });
    document.getElementById('reset-filters-btn').addEventListener('click', () => {
      jumpToProjects('all', '');
    });

    // Experience Track Filter Pills
    document.querySelectorAll('[data-exp-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-exp-filter]').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.expFilter = btn.getAttribute('data-exp-filter');
        renderExperience();
      });
    });

    // Experience Show All / Recent 5
    document.getElementById('toggle-more-exp').addEventListener('click', () => {
      state.showAllExpItems = !state.showAllExpItems;
      renderExperience();
    });

    // Expand/Collapse all experience
    document.getElementById('toggle-all-exp').addEventListener('click', () => {
      state.allExpExpanded = !state.allExpExpanded;
      if (state.allExpExpanded) {
        state.experience.forEach(item => state.openExpIds.add(item.id));
      } else {
        state.openExpIds.clear();
      }
      applyTranslations();
      renderExperience();
    });

    // Drawer controls & keyboard navigation
    document.getElementById('drawer-close').addEventListener('click', closeProjectDrawer);
    document.getElementById('drawer-close-area').addEventListener('click', closeProjectDrawer);
    document.getElementById('project-drawer-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'project-drawer-backdrop') closeProjectDrawer();
    });
    document.getElementById('drawer-prev').addEventListener('click', () => {
      if (!state.filteredProjects.length) return;
      state.activeProjectIndex = (state.activeProjectIndex - 1 + state.filteredProjects.length) % state.filteredProjects.length;
      renderDrawerContent(state.filteredProjects[state.activeProjectIndex]);
    });
    document.getElementById('drawer-next').addEventListener('click', () => {
      if (!state.filteredProjects.length) return;
      state.activeProjectIndex = (state.activeProjectIndex + 1) % state.filteredProjects.length;
      renderDrawerContent(state.filteredProjects[state.activeProjectIndex]);
    });
    document.addEventListener('keydown', (e) => {
      if (document.getElementById('project-drawer-backdrop').hidden) return;
      if (e.key === 'Escape') closeProjectDrawer();
      if (e.key === 'ArrowLeft') document.getElementById('drawer-prev').click();
      if (e.key === 'ArrowRight') document.getElementById('drawer-next').click();
    });

    // Portrait fallback
    const portrait = document.getElementById('hero-portrait');
    portrait.addEventListener('error', () => {
      portrait.style.display = 'none';
      document.getElementById('portrait-fallback').hidden = false;
    });

    // Scroll progress, experience spine, and return-to-top control.
    const progressBar = document.getElementById('scroll-progress-bar');
    const backToTop = document.getElementById('backToTop');
    const footer = document.querySelector('.site-footer');
    function updateScrollState() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / docHeight))})`;
      }
      backToTop.hidden = window.scrollY < 260 || footer.getBoundingClientRect().top < window.innerHeight - 12;
      updateExpSpineProgress();
    }
    backToTop.addEventListener('click', () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
    });
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', () => {
      updateNavIndicator();
      updateScrollState();
    }, { passive: true });
    updateScrollState();

    const sections = ['intro', 'journey', 'projects', 'experience', 'education', 'skills', 'contact'];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('[data-nav]').forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-nav') === id);
          });
          updateNavIndicator();
        }
      });
    }, { rootMargin: '-28% 0px -55% 0px' });
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  async function init() {
    applyTheme(state.theme);
    setupEvents();
    setupAffiliationCarousel();

    state.projects = EMBEDDED_FALLBACK.projects;
    state.experience = EMBEDDED_FALLBACK.experience;
    state.i18n = EMBEDDED_FALLBACK.i18n;
    renderAll();
    setupRevealAndCounters();

    if (window.location.protocol.startsWith('http')) {
      try {
        const [projRes, expRes, enRes, zhRes] = await Promise.all([
          fetch('../assets/data/projects.bundle.json'),
          fetch('../assets/data/experience.json'),
          fetch('../assets/i18n/en.json'),
          fetch('../assets/i18n/zh.json')
        ]);
        if (projRes.ok && expRes.ok && enRes.ok && zhRes.ok) {
          state.projects = await projRes.json();
          state.experience = await expRes.json();
          state.i18n.en = await enRes.json();
          state.i18n.zh = await zhRes.json();
          renderAll();
        }
      } catch (_) {
        // Silent fallback to embedded data
      }
    }
  }

  init();
})();
