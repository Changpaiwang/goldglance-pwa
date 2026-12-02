# GoldGlance

繁體中文金銀行情與換算 PWA。以靜態網站部署，無須 API 金鑰或帳號。報價及匯率由瀏覽器直接向資料來源取得。最近有效的資料與單一置頂偏好只存在這個瀏覽器。首次開啟時使用隨版附上的原始時間戳行情快照，離線重開使用 Service Worker 保存頁面。

以 HTTP 靜態伺服器提供此目錄即可開發，例如 `python3 -m http.server 8080`。正式安裝及 Service Worker 須使用 HTTPS 或 localhost。更新任何離線檔案時，同步更新 `sw.js` 內的快取版號及資源清單。

iPhone Safari 開啟頁面後，使用「分享 → 加入主畫面」。

影音由 GitHub Actions 每天台灣時間 08:17、20:17 從公開 YouTube 來源核對並更新，也可手動執行。網站與 Android 共用 `videos.json`。PWA 連線時優先讀取同一份清單，離線時讀取已儲存的清單或隨版清單，並隱藏超過 30 天的影片。

`history.json` 由 Yahoo Finance 公開圖表資料的 GC=F、SI=F 取得近一年國際期貨日收盤，單位為美元／金衡盎司。圖表採行情頁幣別與重量單位，其他幣別以目前快取或接通的匯率換算。任一品種取得失敗會保留兩個品種上次有效快照。
