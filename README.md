# GoldGlance

十語系金銀行情與換算 PWA。以靜態網站部署，無須 API 金鑰或帳號。報價及匯率由瀏覽器直接向資料來源取得。最近有效的資料與單一置頂偏好只存在這個瀏覽器。首次開啟時使用隨版附上的原始時間戳行情快照，離線重開使用 Service Worker 保存頁面。

以 HTTP 靜態伺服器提供此目錄即可開發，例如 `python3 -m http.server 8080`。正式安裝及 Service Worker 須使用 HTTPS 或 localhost。更新任何離線檔案時，同步更新 `sw.js` 內的快取版號及資源清單。

iPhone Safari 開啟頁面後，使用「分享 → 加入主畫面」。

語言可由右上角選單手動切換，或以 `?lang=ja` 等參數指定（zh-TW、zh-CN、en、ja、th、ar、hi、id、tr、vi）。

影音清單 `videos.json` 供 PWA 與 Android 使用。PWA 連線時讀取線上清單，離線時使用快取或隨版清單，並隱藏超過 30 天的影片；自家影片（`hodaOriginals`）與標了 `keep: true` 的影片不受 30 天限制，要手動拿掉。繁中和英文各有選片，簡中沿用繁中，其他七個語系沿用英文。`hodaOriginals` 固定排最前，可用 `locale` 指定語系。

金銀卡片以外部連結開啟 TradingView 的公開走勢頁。`pro-preview.html` 為 Pro 試看版（獨立頁面，免費版不連結）：圖表預設白底，可切換黑底；金銀的六段走勢圖永久免費，Android 與網頁試看版的 Pro 方案均不得鎖定走勢圖，付費牆與 Pro 規劃也不把走勢圖列為付費功能。更新 `pro-preview.html` 後執行 `python3 scripts/bundle_pro_preview.py` 重新產生 `history.js`。

## 影音清單發布檢查

GitHub Actions 只會在 `main` 收到提交或手動觸發時發布已提交的靜態檔案。影音清單更新由發布者在獨立分支準備，僅將選片工具產物當作草稿。

1. 準備候選 `videos.json` 和內容一致的 `videos.js`。以候選清單及當前 Android release 封裝跑 gate。若同時發布 Android 新版，改用新版候選 APK／AAB。把下列路徑換成實際存放位置。

   ```sh
   python3 /path/to/GoldGlance/evidence/v1.0.18/user_eyes_gate.py \
     --video-title-archive /path/to/free-release.apk \
     --video-title-feed videos.json
   shasum -a 256 videos.json videos.js
   ```

2. Gate 通過後，由品質與資料保全主管逐一審查候選清單各語系的每則影片標題，確認沒有投資建議、買賣訊號或預測。保留 gate 輸出、兩個檔案的 SHA256 和 QA 通過紀錄。清單有變更時重新跑 gate 並送 QA。
3. 核對待合併檔案的 SHA256 與 QA 核准的檔案一致，才合併到 `main`。網站發布後，比對正式 `videos.json` 的 SHA256 與核准版本。

## Android 更新發布順序

GoldGlance 隱私網站儲存庫的 [min-version.json](https://changpaiwang.github.io/goldglance-privacy/min-version.json) 是 Android 從 Google Play 安裝時讀取的最低版本設定。初始值為 1，讓第一版先具備更新能力。App 以不帶使用者資料的 GET 讀取這份公開靜態檔案，每次嘗試後快取結果六小時。設定讀取失敗、格式錯誤、側載或 Play 無法提供可用更新時，App 照常開啟。

1. 先在 Google Play 將新版全量發布，並以台灣的發行帳號確認正式版已可更新。最低版本用 Android `versionCode`，例如 20，填入版本名稱如 1.0.19 會使設定失效。
2. 調高 `min_version_code` 前，取得總經理同意，並確認舊版裝置能從 Play 取得達到門檻的新版。核對中英文提示後再發布設定檔。
3. 將設定合併到 `goldglance-privacy` 的 `main`，由 GitHub Pages 發布。發布後核對線上的 JSON。若需解除強制更新，把門檻調回先前可用的值。裝置上已快取的設定最長六小時後才會重新抓取。
