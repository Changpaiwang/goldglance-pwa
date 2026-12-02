# GoldGlance

十語系金銀行情與換算 PWA。以靜態網站部署，無須 API 金鑰或帳號。報價及匯率由瀏覽器直接向資料來源取得。最近有效的資料與單一置頂偏好只存在這個瀏覽器。首次開啟時使用隨版附上的原始時間戳行情快照，離線重開使用 Service Worker 保存頁面。

以 HTTP 靜態伺服器提供此目錄即可開發，例如 `python3 -m http.server 8080`。正式安裝及 Service Worker 須使用 HTTPS 或 localhost。更新任何離線檔案時，同步更新 `sw.js` 內的快取版號及資源清單。

iPhone Safari 開啟頁面後，使用「分享 → 加入主畫面」。

語言可由右上角選單手動切換，或以 `?lang=ja` 等參數指定（zh-TW、zh-CN、en、ja、th、ar、hi、id、tr、vi）。

影音由 GitHub Actions 每天台灣時間 08:17、20:17 從公開 YouTube 來源核對並更新，也可手動執行。網站與 Android 共用 `videos.json`。PWA 連線時優先讀取同一份清單，離線時讀取已儲存的清單或隨版清單，並隱藏超過 30 天的影片。

金銀卡片以外部連結開啟 TradingView 的公開走勢頁。`videos.json` 的 `byLocale` 為十個語系各自最近 30 天的在地公開黃金影片（`scripts/update_locale_videos.py` 產生），`hodaOriginals` 為禾大原創影片置頂欄位，預設為空。`pro-preview.html` 為 Pro 試看版（獨立頁面，免費版不連結）：圖表預設白底，可切換黑底；六段歷史走勢在免費預覽中鎖定。更新 `pro-preview.html` 後執行 `python3 scripts/bundle_pro_preview.py` 重新產生 `history.js`。
