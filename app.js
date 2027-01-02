import baseline from "./baseline.js";
import bundledFeed from "./videos.js";
const translations = {
  "zh-TW": {
    "approx_value": "約 %1$s / %2$s",
    "chart_external_note": "由 TradingView 提供的互動 K 線",
    "chart_link": "看走勢圖",
    "convert": "換算",
    "converter_disclaimer": "換算結果僅供參考，不代表官方或銀行牌價。",
    "converter_subtitle": "以實際接通的國際現貨與匯率計算",
    "converter_title": "金銀換算",
    "currency": "幣別",
    "disclaimer": "國際現貨參考價，非官方或銀行牌價",
    "fx_source_time": "匯率 %1$s · ExchangeRate-API",
    "gold_silver_ratio": "金銀比",
    "input_weight": "重量",
    "local_equivalent": "當地換算參考",
    "market": "行情",
    "market_subtitle": "一眼掌握國際現貨金銀參考價",
    "metal": "金屬",
    "metal_gold": "黃金",
    "metal_silver": "白銀",
    "no_recent_videos": "目前沒有近 30 天的影音，連線後可按更新。",
    "open_video": "開啟影片 ↗",
    "other_quotes": "其他參考",
    "pin_video": "置頂",
    "privacy_policy": "隱私權政策",
    "purity": "純度",
    "ratio_unit": "盎司金 ÷ 盎司銀",
    "reference_value": "換算參考值",
    "refresh": "更新",
    "source_line": "資料：gold-api.com（XAU／XAG） · open.er-api.com（匯率）",
    "spot_gold": "國際現貨金",
    "spot_silver": "國際現貨銀",
    "spot_usd_unit": "美元/盎司",
    "status_delayed": "快取",
    "status_realtime": "已接通",
    "unpin_video": "取消置頂",
    "updated_at": "更新",
    "valid_weight": "請輸入大於 0 的重量",
    "video_disclaimer": "所有影片僅供參考，不構成任何投資建議或推介，本網頁不保證影片內容正確。標示「本台出品」者為我們自製頻道「環球黃金投資頻道」的內容；其餘為第三方 YouTube 創作者內容，不代表本網頁立場，亦非本網頁背書。YouTube 為 Google LLC 之商標。本網頁與 YouTube、Google 及第三方影片頻道無隸屬、贊助或背書關係。",
    "videos_title": "黃金影音",
    "weight_unit": "重量單位",
    "refreshing": "更新中…",
    "invalid_range": "重量超出可換算範圍",
    "tabs": "分頁",
    "overlay_back": "← 返回",
    "chart_loading": "正在載入走勢圖…",
    "chart_error": "無法載入走勢圖，請檢查網路後重試。",
    "chart_retry": "重試",
    "policy_open": "開啟隱私政策網站"
  },
  "zh-CN": {
    "approx_value": "约 %1$s／%2$s",
    "chart_external_note": "由 TradingView 提供的互动 K 线",
    "chart_link": "查看走势图",
    "convert": "换算",
    "converter_disclaimer": "换算结果仅供参考，不代表官方或银行报价。",
    "converter_subtitle": "根据已接入的国际现货报价和汇率计算",
    "converter_title": "金银换算",
    "currency": "币种",
    "disclaimer": "国际现货参考价，非官方或银行报价",
    "fx_source_time": "汇率 %1$s · ExchangeRate-API",
    "gold_silver_ratio": "金银比",
    "input_weight": "重量",
    "local_equivalent": "本币换算参考",
    "market": "行情",
    "market_subtitle": "一眼查看国际现货金银参考价",
    "metal": "金属",
    "metal_gold": "黄金",
    "metal_silver": "白银",
    "no_recent_videos": "暂无近 30 天的视频，联网后可点击刷新。",
    "open_video": "打开视频 ↗",
    "other_quotes": "其他参考报价",
    "pin_video": "置顶",
    "privacy_policy": "隐私政策",
    "purity": "纯度",
    "ratio_unit": "每盎司金价 ÷ 每盎司银价",
    "reference_value": "换算参考值",
    "refresh": "刷新",
    "source_line": "数据：gold-api.com（XAU／XAG） · open.er-api.com（汇率）",
    "spot_gold": "国际现货黄金",
    "spot_silver": "国际现货白银",
    "spot_usd_unit": "美元／金衡盎司",
    "status_delayed": "缓存",
    "status_realtime": "已连接",
    "unpin_video": "取消置顶",
    "updated_at": "更新时间",
    "valid_weight": "请输入大于 0 的重量",
    "video_disclaimer": "所有视频仅供参考，不构成任何投资建议或推介，本网页不保证视频内容正确。标示“本台出品”者为我们自制频道“环球黄金投资频道”的内容；其余为第三方 YouTube 创作者内容，不代表本网页立场，亦非本网页背书。YouTube 为 Google LLC 之商标。本网页与 YouTube、Google 及第三方视频频道无隶属、赞助或背书关系。",
    "videos_title": "黄金影音",
    "weight_unit": "重量单位",
    "refreshing": "更新中…",
    "invalid_range": "重量超出可换算范围",
    "tabs": "标签页",
    "overlay_back": "← 返回",
    "chart_loading": "正在加载走势图…",
    "chart_error": "无法加载走势图，请检查网络后重试。",
    "chart_retry": "重试",
    "policy_open": "打开隐私政策网站"
  },
  "en": {
    "approx_value": "Approx. %1$s per %2$s",
    "chart_external_note": "Interactive candlesticks by TradingView",
    "chart_link": "View chart",
    "convert": "Convert",
    "converter_disclaimer": "Estimates are for reference only. Official and bank quotes may differ.",
    "converter_subtitle": "Uses global spot prices and exchange rates from connected sources",
    "converter_title": "Gold and silver converter",
    "currency": "Currency",
    "disclaimer": "Global spot reference prices. Official and bank quotes may differ.",
    "fx_source_time": "Exchange rate %1$s · ExchangeRate-API",
    "gold_silver_ratio": "Gold-to-silver ratio",
    "input_weight": "Weight",
    "local_equivalent": "Local currency estimate",
    "market": "Market",
    "market_subtitle": "Global spot gold and silver reference prices at a glance",
    "metal": "Metal",
    "metal_gold": "Gold",
    "metal_silver": "Silver",
    "no_recent_videos": "No videos from the past 30 days. Refresh when online.",
    "open_video": "Open video ↗",
    "other_quotes": "Other reference prices",
    "pin_video": "Pin",
    "privacy_policy": "Privacy policy",
    "purity": "Purity",
    "ratio_unit": "Gold price per ounce ÷ silver price per ounce",
    "reference_value": "Estimated value",
    "refresh": "Refresh",
    "source_line": "Sources: gold-api.com (XAU/XAG) · open.er-api.com (exchange rates)",
    "spot_gold": "Global spot gold",
    "spot_silver": "Global spot silver",
    "spot_usd_unit": "USD per troy ounce",
    "status_delayed": "Cached",
    "status_realtime": "Connected",
    "unpin_video": "Unpin",
    "updated_at": "Updated",
    "valid_weight": "Enter a weight greater than 0",
    "video_disclaimer": "External public video links; the original channel is responsible for the content. For information only; not investment advice or a recommendation. The views in these videos are those of their channels, not of this page. YouTube is a trademark of Google LLC. This page is not affiliated with, sponsored by or endorsed by YouTube, Google or these channels, and does not endorse them.",
    "videos_title": "External public gold videos",
    "weight_unit": "Weight unit",
    "refreshing": "Refreshing…",
    "invalid_range": "Weight is outside the supported range",
    "tabs": "Tabs",
    "overlay_back": "← Back",
    "chart_loading": "Loading chart…",
    "chart_error": "The chart could not load. Check your connection and try again.",
    "chart_retry": "Retry",
    "policy_open": "Open privacy policy website"
  },
  "ar": {
    "approx_value": "نحو %1$s لكل %2$s",
    "chart_external_note": "مخطط شموع تفاعلي من TradingView",
    "chart_link": "عرض الرسم البياني",
    "convert": "التحويل",
    "converter_disclaimer": "نتائج التحويل مرجعية فقط، وقد تختلف عن الأسعار الرسمية وأسعار البنوك.",
    "converter_subtitle": "الحساب باستخدام الأسعار الفورية العالمية وأسعار الصرف الواردة من مصادر البيانات",
    "converter_title": "تحويل قيمة الذهب والفضة",
    "currency": "العملة",
    "disclaimer": "أسعار فورية عالمية مرجعية، وقد تختلف عن الأسعار الرسمية وأسعار البنوك.",
    "fx_source_time": "سعر الصرف %1$s · ExchangeRate-API",
    "gold_silver_ratio": "نسبة الذهب إلى الفضة",
    "input_weight": "الوزن",
    "local_equivalent": "قيمة تقديرية بالعملة المحلية",
    "market": "السوق",
    "market_subtitle": "لمحة عن الأسعار المرجعية الفورية للذهب والفضة عالميًا",
    "metal": "المعدن",
    "metal_gold": "ذهب",
    "metal_silver": "فضة",
    "no_recent_videos": "لا توجد فيديوهات من آخر 30 يومًا. حدّث القائمة عند الاتصال بالإنترنت.",
    "open_video": "فتح الفيديو ↗",
    "other_quotes": "أسعار مرجعية أخرى",
    "pin_video": "تثبيت",
    "privacy_policy": "سياسة الخصوصية",
    "purity": "النقاء",
    "ratio_unit": "سعر أونصة الذهب ÷ سعر أونصة الفضة",
    "reference_value": "القيمة التقديرية",
    "refresh": "تحديث",
    "source_line": "المصادر: gold-api.com (XAU / XAG) · open.er-api.com (أسعار الصرف)",
    "spot_gold": "السعر الفوري العالمي للذهب",
    "spot_silver": "السعر الفوري العالمي للفضة",
    "spot_usd_unit": "دولار أمريكي للأونصة الترويسية",
    "status_delayed": "بيانات مخزّنة",
    "status_realtime": "متصل",
    "unpin_video": "إلغاء التثبيت",
    "updated_at": "آخر تحديث",
    "valid_weight": "أدخل وزنًا أكبر من 0",
    "video_disclaimer": "روابط فيديو عامة خارجية؛ القناة الأصلية مسؤولة عن محتواها. للمعلومات فقط؛ ليست نصيحة أو توصية استثمارية. الآراء الواردة في الفيديوهات تخص قنواتها ولا تمثل هذه الصفحة. YouTube علامة تجارية لشركة Google LLC. هذه الصفحة غير تابعة لـ YouTube أو Google أو هذه القنوات، وليست برعايتها أو معتمدة منها، ولا تؤيد محتواها.",
    "videos_title": "فيديوهات الذهب العامة الخارجية",
    "weight_unit": "وحدة الوزن",
    "refreshing": "جارٍ التحديث…",
    "invalid_range": "الوزن خارج النطاق المدعوم",
    "tabs": "علامات التبويب",
    "overlay_back": "→ رجوع",
    "chart_loading": "جارٍ تحميل الرسم البياني…",
    "chart_error": "تعذّر تحميل الرسم البياني. تحقّق من الاتصال ثم أعد المحاولة.",
    "chart_retry": "إعادة المحاولة",
    "policy_open": "فتح موقع سياسة الخصوصية"
  },
  "hi": {
    "approx_value": "लगभग %1$s प्रति %2$s",
    "chart_external_note": "TradingView का इंटरैक्टिव कैंडलस्टिक चार्ट",
    "chart_link": "चार्ट देखें",
    "convert": "रूपांतरण",
    "converter_disclaimer": "रूपांतरण केवल संदर्भ के लिए है। आधिकारिक और बैंक भाव अलग हो सकते हैं।",
    "converter_subtitle": "उपलब्ध वैश्विक हाजिर भाव और विनिमय दरों के आधार पर गणना",
    "converter_title": "सोने और चाँदी का मूल्य रूपांतरण",
    "currency": "मुद्रा",
    "disclaimer": "वैश्विक हाजिर संदर्भ भाव। आधिकारिक और बैंक भाव अलग हो सकते हैं।",
    "fx_source_time": "विनिमय दर %1$s · ExchangeRate-API",
    "gold_silver_ratio": "सोना-चाँदी अनुपात",
    "input_weight": "वज़न",
    "local_equivalent": "स्थानीय मुद्रा में अनुमान",
    "market": "बाज़ार भाव",
    "market_subtitle": "एक नज़र में सोने और चाँदी के वैश्विक हाजिर संदर्भ भाव",
    "metal": "धातु",
    "metal_gold": "सोना",
    "metal_silver": "चाँदी",
    "no_recent_videos": "पिछले 30 दिनों का कोई वीडियो उपलब्ध नहीं है। ऑनलाइन होने पर रीफ़्रेश करें।",
    "open_video": "वीडियो खोलें ↗",
    "other_quotes": "अन्य संदर्भ भाव",
    "pin_video": "पिन करें",
    "privacy_policy": "गोपनीयता नीति",
    "purity": "शुद्धता",
    "ratio_unit": "प्रति औंस सोने का भाव ÷ प्रति औंस चाँदी का भाव",
    "reference_value": "अनुमानित मूल्य",
    "refresh": "रीफ़्रेश करें",
    "source_line": "स्रोत: gold-api.com (XAU/XAG) · open.er-api.com (विनिमय दरें)",
    "spot_gold": "सोने का वैश्विक हाजिर भाव",
    "spot_silver": "चाँदी का वैश्विक हाजिर भाव",
    "spot_usd_unit": "अमेरिकी डॉलर प्रति ट्रॉय औंस",
    "status_delayed": "सहेजा गया डेटा",
    "status_realtime": "कनेक्ट है",
    "unpin_video": "पिन हटाएँ",
    "updated_at": "अपडेट",
    "valid_weight": "0 से अधिक वज़न डालें",
    "video_disclaimer": "बाहरी सार्वजनिक वीडियो लिंक; मूल चैनल सामग्री के लिए ज़िम्मेदार है। केवल जानकारी के लिए; निवेश सलाह या सिफारिश नहीं। वीडियो में व्यक्त विचार संबंधित चैनलों के हैं, इस पेज के नहीं। YouTube, Google LLC का ट्रेडमार्क है। यह पेज YouTube, Google या इन चैनलों से संबद्ध, प्रायोजित या समर्थित नहीं है और उनका समर्थन नहीं करता।",
    "videos_title": "बाहरी सार्वजनिक स्वर्ण वीडियो",
    "weight_unit": "वज़न की इकाई",
    "refreshing": "अपडेट हो रहा है…",
    "invalid_range": "वज़न समर्थित सीमा से बाहर है",
    "tabs": "टैब",
    "overlay_back": "← वापस",
    "chart_loading": "चार्ट लोड हो रहा है…",
    "chart_error": "चार्ट लोड नहीं हो सका। कनेक्शन जाँचकर फिर कोशिश करें।",
    "chart_retry": "फिर कोशिश करें",
    "policy_open": "गोपनीयता नीति की वेबसाइट खोलें"
  },
  "id": {
    "approx_value": "Sekitar %1$s per %2$s",
    "chart_external_note": "Grafik candlestick interaktif oleh TradingView",
    "chart_link": "Lihat grafik",
    "convert": "Konversi",
    "converter_disclaimer": "Hasil konversi hanya sebagai acuan. Harga resmi dan harga bank dapat berbeda.",
    "converter_subtitle": "Dihitung dari harga spot global dan kurs yang diperoleh dari sumber data",
    "converter_title": "Konversi harga emas dan perak",
    "currency": "Mata uang",
    "disclaimer": "Harga spot global sebagai acuan. Harga resmi dan harga bank dapat berbeda.",
    "fx_source_time": "Kurs %1$s · ExchangeRate-API",
    "gold_silver_ratio": "Rasio harga emas terhadap perak",
    "input_weight": "Berat",
    "local_equivalent": "Perkiraan dalam mata uang lokal",
    "market": "Pasar",
    "market_subtitle": "Lihat sekilas harga acuan spot emas dan perak global",
    "metal": "Logam",
    "metal_gold": "Emas",
    "metal_silver": "Perak",
    "no_recent_videos": "Tidak ada video dari 30 hari terakhir. Segarkan saat tersambung.",
    "open_video": "Buka video ↗",
    "other_quotes": "Harga acuan lainnya",
    "pin_video": "Sematkan",
    "privacy_policy": "Kebijakan privasi",
    "purity": "Kadar",
    "ratio_unit": "Harga emas per ons ÷ harga perak per ons",
    "reference_value": "Perkiraan nilai",
    "refresh": "Muat ulang",
    "source_line": "Sumber: gold-api.com (XAU/XAG) · open.er-api.com (kurs)",
    "spot_gold": "Harga spot emas global",
    "spot_silver": "Harga spot perak global",
    "spot_usd_unit": "USD per ons troy",
    "status_delayed": "Data tersimpan",
    "status_realtime": "Terhubung",
    "unpin_video": "Lepas sematan",
    "updated_at": "Diperbarui",
    "valid_weight": "Masukkan berat lebih dari 0",
    "video_disclaimer": "Tautan video publik eksternal; kanal asli bertanggung jawab atas kontennya. Hanya untuk informasi; bukan nasihat atau rekomendasi investasi. Pandangan dalam video adalah milik kanal masing-masing, bukan halaman ini. YouTube adalah merek dagang Google LLC. Halaman ini tidak berafiliasi dengan, disponsori, atau didukung oleh YouTube, Google, maupun kanal tersebut, dan tidak mendukung isinya.",
    "videos_title": "Video emas publik eksternal",
    "weight_unit": "Satuan berat",
    "refreshing": "Memperbarui…",
    "invalid_range": "Berat di luar rentang yang didukung",
    "tabs": "Tab",
    "overlay_back": "← Kembali",
    "chart_loading": "Memuat grafik…",
    "chart_error": "Grafik tidak dapat dimuat. Periksa koneksi lalu coba lagi.",
    "chart_retry": "Coba lagi",
    "policy_open": "Buka situs kebijakan privasi"
  },
  "ja": {
    "approx_value": "約 %1$s／%2$s",
    "chart_external_note": "TradingView のインタラクティブなローソク足チャート",
    "chart_link": "チャートを見る",
    "convert": "換算",
    "converter_disclaimer": "換算結果は参考値です。公表価格や銀行の提示価格とは異なる場合があります。",
    "converter_subtitle": "取得した国際スポット価格と為替レートで計算します",
    "converter_title": "金・銀の価格換算",
    "currency": "通貨",
    "disclaimer": "国際スポット価格の参考値です。公表価格や銀行の提示価格とは異なる場合があります。",
    "fx_source_time": "為替 %1$s · ExchangeRate-API",
    "gold_silver_ratio": "金銀比価",
    "input_weight": "重量",
    "local_equivalent": "現地通貨での参考価格",
    "market": "相場",
    "market_subtitle": "金・銀の国際スポット参考価格をひと目で確認",
    "metal": "金属",
    "metal_gold": "金",
    "metal_silver": "銀",
    "no_recent_videos": "過去30日間の動画はありません。オンラインで更新してください。",
    "open_video": "動画を開く ↗",
    "other_quotes": "その他の参考価格",
    "pin_video": "ピン留め",
    "privacy_policy": "プライバシーポリシー",
    "purity": "純度",
    "ratio_unit": "1オンス当たりの金価格 ÷ 銀価格",
    "reference_value": "換算参考額",
    "refresh": "更新",
    "source_line": "データ提供元：gold-api.com（XAU／XAG） · open.er-api.com（為替レート）",
    "spot_gold": "金の国際スポット価格",
    "spot_silver": "銀の国際スポット価格",
    "spot_usd_unit": "米ドル／トロイオンス",
    "status_delayed": "保存済みデータ",
    "status_realtime": "接続済み",
    "unpin_video": "ピン留め解除",
    "updated_at": "更新",
    "valid_weight": "0 より大きい重量を入力",
    "video_disclaimer": "外部公開動画リンクです。内容は元のチャンネルが責任を負います。情報提供のみで、投資助言や推奨ではありません。動画内の見解は各チャンネルのものであり、本ページの見解ではありません。YouTube は Google LLC の商標です。本ページは YouTube、Google および各チャンネルと提携・後援・承認の関係になく、動画の内容を保証・推奨するものでもありません。",
    "videos_title": "外部公開の金関連動画",
    "weight_unit": "重量単位",
    "refreshing": "更新中…",
    "invalid_range": "換算できる重量の範囲を超えています",
    "tabs": "タブ",
    "overlay_back": "← 戻る",
    "chart_loading": "チャートを読み込み中…",
    "chart_error": "チャートを読み込めませんでした。接続を確認して再試行してください。",
    "chart_retry": "再試行",
    "policy_open": "プライバシーポリシーのサイトを開く"
  },
  "th": {
    "approx_value": "ประมาณ %1$s ต่อ %2$s",
    "chart_external_note": "กราฟแท่งเทียนแบบโต้ตอบจาก TradingView",
    "chart_link": "ดูกราฟ",
    "convert": "แปลงราคา",
    "converter_disclaimer": "ผลการคำนวณใช้เป็นข้อมูลอ้างอิง ราคาอย่างเป็นทางการและราคาของธนาคารอาจแตกต่างกัน",
    "converter_subtitle": "คำนวณจากราคาสปอตโลกและอัตราแลกเปลี่ยนที่ได้รับจากแหล่งข้อมูล",
    "converter_title": "แปลงราคาทองคำและเงิน",
    "currency": "สกุลเงิน",
    "disclaimer": "ราคาสปอตโลกใช้เป็นข้อมูลอ้างอิง ราคาอย่างเป็นทางการและราคาของธนาคารอาจแตกต่างกัน",
    "fx_source_time": "อัตราแลกเปลี่ยน %1$s · ExchangeRate-API",
    "gold_silver_ratio": "อัตราส่วนราคาทองคำต่อเงิน",
    "input_weight": "น้ำหนัก",
    "local_equivalent": "ราคาโดยประมาณในสกุลเงินท้องถิ่น",
    "market": "ตลาด",
    "market_subtitle": "ดูราคาอ้างอิงสปอตทองคำและเงินในตลาดโลกได้ทันที",
    "metal": "โลหะ",
    "metal_gold": "ทองคำ",
    "metal_silver": "เงิน",
    "no_recent_videos": "ไม่มีวิดีโอจาก 30 วันที่ผ่านมา โปรดรีเฟรชเมื่อออนไลน์",
    "open_video": "เปิดวิดีโอ ↗",
    "other_quotes": "ราคาอ้างอิงอื่น ๆ",
    "pin_video": "ปักหมุด",
    "privacy_policy": "นโยบายความเป็นส่วนตัว",
    "purity": "ความบริสุทธิ์",
    "ratio_unit": "ราคาทองคำต่อออนซ์ ÷ ราคาเงินต่อออนซ์",
    "reference_value": "มูลค่าโดยประมาณ",
    "refresh": "รีเฟรช",
    "source_line": "แหล่งข้อมูล: gold-api.com (XAU/XAG) · open.er-api.com (อัตราแลกเปลี่ยน)",
    "spot_gold": "ราคาสปอตทองคำโลก",
    "spot_silver": "ราคาสปอตเงินโลก",
    "spot_usd_unit": "ดอลลาร์สหรัฐต่อทรอยออนซ์",
    "status_delayed": "ข้อมูลที่เก็บไว้",
    "status_realtime": "เชื่อมต่อแล้ว",
    "unpin_video": "เลิกปักหมุด",
    "updated_at": "อัปเดต",
    "valid_weight": "ป้อนน้ำหนักมากกว่า 0",
    "video_disclaimer": "ลิงก์วิดีโอสาธารณะภายนอก โดยช่องต้นฉบับเป็นผู้รับผิดชอบเนื้อหา ใช้เพื่อข้อมูลเท่านั้น ไม่ใช่คำแนะนำหรือคำชี้แนะการลงทุน ความเห็นในวิดีโอเป็นของช่องนั้น ๆ ไม่ใช่ของหน้านี้ YouTube เป็นเครื่องหมายการค้าของ Google LLC หน้านี้ไม่มีความเกี่ยวข้อง ไม่ได้รับการสนับสนุนหรือรับรองจาก YouTube, Google หรือช่องเหล่านี้ และไม่ได้รับรองเนื้อหาของช่อง",
    "videos_title": "วิดีโอทองคำสาธารณะภายนอก",
    "weight_unit": "หน่วยน้ำหนัก",
    "refreshing": "กำลังอัปเดต…",
    "invalid_range": "น้ำหนักเกินช่วงที่รองรับ",
    "tabs": "แท็บ",
    "overlay_back": "← กลับ",
    "chart_loading": "กำลังโหลดกราฟ…",
    "chart_error": "โหลดกราฟไม่ได้ โปรดตรวจสอบการเชื่อมต่อแล้วลองใหม่",
    "chart_retry": "ลองใหม่",
    "policy_open": "เปิดเว็บไซต์นโยบายความเป็นส่วนตัว"
  },
  "tr": {
    "approx_value": "%2$s başına yaklaşık %1$s",
    "chart_external_note": "TradingView etkileşimli mum grafiği",
    "chart_link": "Grafiği görüntüle",
    "convert": "Dönüştür",
    "converter_disclaimer": "Dönüştürme sonucu yalnızca bilgi amaçlıdır. Resmî fiyatlar ve banka fiyatları farklı olabilir.",
    "converter_subtitle": "Küresel spot fiyatlar ve veri kaynağından alınan döviz kurlarıyla hesaplanır",
    "converter_title": "Altın ve gümüş fiyatı dönüştürme",
    "currency": "Para birimi",
    "disclaimer": "Küresel spot referans fiyatlarıdır. Resmî fiyatlar ve banka fiyatları farklı olabilir.",
    "fx_source_time": "Döviz kuru %1$s · ExchangeRate-API",
    "gold_silver_ratio": "Altın/gümüş oranı",
    "input_weight": "Ağırlık",
    "local_equivalent": "Yerel para biriminde tahmini değer",
    "market": "Piyasa",
    "market_subtitle": "Küresel spot altın ve gümüş referans fiyatları bir bakışta",
    "metal": "Metal",
    "metal_gold": "Altın",
    "metal_silver": "Gümüş",
    "no_recent_videos": "Son 30 güne ait video yok. Çevrimiçi olduğunuzda yenileyin.",
    "open_video": "Videoyu aç ↗",
    "other_quotes": "Diğer referans fiyatlar",
    "pin_video": "Sabitle",
    "privacy_policy": "Gizlilik politikası",
    "purity": "Saflık",
    "ratio_unit": "Ons başına altın fiyatı ÷ ons başına gümüş fiyatı",
    "reference_value": "Tahmini değer",
    "refresh": "Yenile",
    "source_line": "Kaynaklar: gold-api.com (XAU/XAG) · open.er-api.com (döviz kurları)",
    "spot_gold": "Küresel spot altın",
    "spot_silver": "Küresel spot gümüş",
    "spot_usd_unit": "Troy ons başına ABD doları",
    "status_delayed": "Önbellekten",
    "status_realtime": "Bağlı",
    "unpin_video": "Sabitlemeyi kaldır",
    "updated_at": "Güncelleme",
    "valid_weight": "0’dan büyük bir ağırlık girin",
    "video_disclaimer": "Harici herkese açık video bağlantılarıdır; içerikten orijinal kanal sorumludur. Yalnızca bilgi amaçlıdır; yatırım tavsiyesi veya önerisi değildir. Videolardaki görüşler ilgili kanallara aittir, bu sayfanın görüşü değildir. YouTube, Google LLC'nin ticari markasıdır. Bu sayfanın YouTube, Google veya bu kanallarla bağlantısı, sponsorluk ya da onay ilişkisi yoktur ve içeriklerini onaylamaz.",
    "videos_title": "Harici herkese açık altın videoları",
    "weight_unit": "Ağırlık birimi",
    "refreshing": "Güncelleniyor…",
    "invalid_range": "Ağırlık desteklenen aralığın dışında",
    "tabs": "Sekmeler",
    "overlay_back": "← Geri",
    "chart_loading": "Grafik yükleniyor…",
    "chart_error": "Grafik yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.",
    "chart_retry": "Tekrar dene",
    "policy_open": "Gizlilik politikası sitesini aç"
  },
  "vi": {
    "approx_value": "Khoảng %1$s mỗi %2$s",
    "chart_external_note": "Biểu đồ nến tương tác của TradingView",
    "chart_link": "Xem biểu đồ",
    "convert": "Quy đổi",
    "converter_disclaimer": "Kết quả quy đổi chỉ để tham khảo và có thể khác giá niêm yết chính thức hoặc của ngân hàng.",
    "converter_subtitle": "Tính theo giá giao ngay quốc tế và tỷ giá từ nguồn dữ liệu",
    "converter_title": "Quy đổi giá vàng và bạc",
    "currency": "Tiền tệ",
    "disclaimer": "Giá giao ngay quốc tế chỉ mang tính tham khảo và có thể khác giá niêm yết chính thức hoặc của ngân hàng.",
    "fx_source_time": "Tỷ giá %1$s · ExchangeRate-API",
    "gold_silver_ratio": "Tỷ lệ giá vàng/bạc",
    "input_weight": "Khối lượng",
    "local_equivalent": "Giá ước tính theo nội tệ",
    "market": "Thị trường",
    "market_subtitle": "Xem nhanh giá tham khảo của vàng và bạc giao ngay quốc tế",
    "metal": "Kim loại",
    "metal_gold": "Vàng",
    "metal_silver": "Bạc",
    "no_recent_videos": "Không có video trong 30 ngày qua. Hãy làm mới khi có mạng.",
    "open_video": "Mở video ↗",
    "other_quotes": "Giá tham khảo khác",
    "pin_video": "Ghim",
    "privacy_policy": "Chính sách quyền riêng tư",
    "purity": "Độ tinh khiết",
    "ratio_unit": "Giá mỗi ounce vàng ÷ giá mỗi ounce bạc",
    "reference_value": "Giá trị ước tính",
    "refresh": "Làm mới",
    "source_line": "Nguồn: gold-api.com (XAU/XAG) · open.er-api.com (tỷ giá)",
    "spot_gold": "Giá vàng giao ngay quốc tế",
    "spot_silver": "Giá bạc giao ngay quốc tế",
    "spot_usd_unit": "USD mỗi ounce troy",
    "status_delayed": "Dữ liệu lưu tạm",
    "status_realtime": "Đã kết nối",
    "unpin_video": "Bỏ ghim",
    "updated_at": "Cập nhật",
    "valid_weight": "Nhập trọng lượng lớn hơn 0",
    "video_disclaimer": "Liên kết video công khai bên ngoài; kênh gốc chịu trách nhiệm về nội dung. Chỉ để tham khảo; không phải lời khuyên hoặc khuyến nghị đầu tư. Quan điểm trong video là của các kênh đó, không phải của trang này. YouTube là nhãn hiệu của Google LLC. Trang này không liên kết với, không được tài trợ hay xác nhận bởi YouTube, Google hoặc các kênh này, và không xác nhận nội dung của họ.",
    "videos_title": "Video vàng công khai bên ngoài",
    "weight_unit": "Đơn vị khối lượng",
    "refreshing": "Đang cập nhật…",
    "invalid_range": "Trọng lượng ngoài phạm vi hỗ trợ",
    "tabs": "Thẻ",
    "overlay_back": "← Quay lại",
    "chart_loading": "Đang tải biểu đồ…",
    "chart_error": "Không tải được biểu đồ. Hãy kiểm tra kết nối rồi thử lại.",
    "chart_retry": "Thử lại",
    "policy_open": "Mở trang chính sách quyền riêng tư"
  }
};

const extraText = {
  "zh-TW": { language: "語言", chart_light: "白底", chart_dark: "黑底", chart_theme: "切換圖表底色", video_lang: "影片語言" },
  "zh-CN": { language: "语言", chart_light: "白底", chart_dark: "黑底", chart_theme: "切换图表底色", video_lang: "视频语言" },
  en: { language: "Language", chart_light: "Light", chart_dark: "Dark", chart_theme: "Switch chart background", video_lang: "Video language" },
  ar: { language: "اللغة", chart_light: "فاتح", chart_dark: "داكن", chart_theme: "تبديل خلفية الرسم", video_lang: "لغة الفيديو" },
  hi: { language: "भाषा", chart_light: "सफ़ेद", chart_dark: "गहरा", chart_theme: "चार्ट की पृष्ठभूमि बदलें", video_lang: "वीडियो भाषा" },
  id: { language: "Bahasa", chart_light: "Terang", chart_dark: "Gelap", chart_theme: "Ganti latar grafik", video_lang: "Bahasa video" },
  ja: { language: "言語", chart_light: "白", chart_dark: "黒", chart_theme: "チャートの背景を切り替え", video_lang: "動画の言語" },
  th: { language: "ภาษา", chart_light: "สว่าง", chart_dark: "มืด", chart_theme: "สลับพื้นหลังกราฟ", video_lang: "ภาษาวิดีโอ" },
  tr: { language: "Dil", chart_light: "Açık", chart_dark: "Koyu", chart_theme: "Grafik arka planını değiştir", video_lang: "Video dili" },
  vi: { language: "Ngôn ngữ", chart_light: "Sáng", chart_dark: "Tối", chart_theme: "Đổi nền biểu đồ", video_lang: "Ngôn ngữ video" }
};
for (const [code, values] of Object.entries(extraText)) Object.assign(translations[code], values);
const languageNames = {
  "zh-TW": "繁體中文", "zh-CN": "简体中文", en: "English", ar: "العربية", hi: "हिन्दी",
  id: "Bahasa Indonesia", ja: "日本語", th: "ไทย", tr: "Türkçe", vi: "Tiếng Việt"
};

const $ = id => document.getElementById(id);
const browserLocale = navigator.language || "zh-TW";
function detectLocale(tag) {
  const language = String(tag).split("-")[0].toLowerCase();
  if (language === "zh") return /Hans|CN|SG/i.test(tag) ? "zh-CN" : "zh-TW";
  if (language === "in") return "id";
  return Object.hasOwn(translations, language) ? language : "en";
}
const requestedLang = new URLSearchParams(location.search).get("lang");
const requestedLocale = Object.keys(translations).find(code => code.toLowerCase() === String(requestedLang).toLowerCase());
let savedLocale = null;
try { savedLocale = localStorage.getItem("goldglance-lang"); } catch { /* storage may be blocked */ }
const locale = requestedLocale ?? (Object.hasOwn(translations, savedLocale) ? savedLocale : detectLocale(browserLocale));
try { localStorage.setItem("goldglance-lang", locale); } catch { /* the choice still applies through ?lang= */ }
const labels = translations[locale];
document.documentElement.lang = locale;
document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
for (const view of [document, $("video-template").content]) {
  view.querySelectorAll("[data-text]").forEach(node => {
    node.textContent = labels[node.dataset.text];
  });
  view.querySelectorAll("[data-label]").forEach(node => {
    node.setAttribute("aria-label", labels[node.dataset.label]);
  });
}
const languageSelect = $("lang-select");
for (const [code, name] of Object.entries(languageNames)) languageSelect.add(new Option(name, code));
languageSelect.value = locale;
languageSelect.setAttribute("aria-label", labels.language);
languageSelect.addEventListener("change", () => {
  try { localStorage.setItem("goldglance-lang", languageSelect.value); } catch { /* ?lang= carries it */ }
  const next = new URL(location.href);
  next.searchParams.set("lang", languageSelect.value);
  location.replace(next);
});
const format = (key, ...values) => labels[key].replace(/%(\d+)\$s/g, (_, index) => values[Number(index) - 1]);
const OUNCE_GRAMS = 31.1034768;
const unitGrams = { qian: 3.75, tael: 37.5, g: 1, g10: 10, kg: 1000, oz: OUNCE_GRAMS, baht: 15.244, salung: 3.811, tola: 11.6638, chi: 3.75, luong: 37.5 };
// Local gold weight units and default currency per interface language. Taiwan units appear only in zh-TW.
const localMarkets = {
  "zh-TW": { currency: "TWD", units: { qian: "台錢 (3.75g)", tael: "台兩 (37.5g)", g: "公克 (1g)", oz: "盎司 (31.1035g)" } },
  "zh-CN": { currency: "CNY", units: { g: "克 (1g)", oz: "金衡盎司 (31.1035g)", kg: "公斤 (1000g)" } },
  en: { currency: "USD", units: { oz: "Troy ounce (31.1035g)", g: "Gram (1g)", kg: "Kilogram (1000g)" } },
  ja: { currency: "JPY", units: { g: "グラム (1g)", g10: "10グラム (10g)", oz: "トロイオンス (31.1035g)" } },
  th: { currency: "THB", units: { baht: "บาททองคำ (15.244g)", salung: "สลึง (3.811g)", g: "กรัม (1g)", oz: "ทรอยออนซ์ (31.1035g)" } },
  hi: { currency: "INR", units: { g10: "10 ग्राम (10g)", tola: "तोला (11.6638g)", g: "ग्राम (1g)", oz: "ट्रॉय औंस (31.1035g)" } },
  vi: { currency: "VND", units: { chi: "Chỉ (3.75g)", luong: "Lượng / Cây (37.5g)", g: "Gram (1g)", oz: "Ounce troy (31.1035g)" } },
  ar: { currency: "AED", units: { g: "غرام (1g)", tola: "تولة (11.6638g)", oz: "أونصة ترويسية (31.1035g)" } },
  id: { currency: "IDR", units: { g: "Gram (1g)", g10: "10 Gram (10g)", oz: "Ons troy (31.1035g)" } },
  tr: { currency: "TRY", units: { g: "Gram (1g)", g10: "10 Gram (10g)", oz: "Troy ons (31.1035g)" } }
};
const market = localMarkets[locale];
const currencies = Object.keys(baseline.FX.rates);
const shownCurrencies = [...new Set([market.currency, "USD", "EUR", "JPY", "CNY", "HKD", "SGD", ...(locale === "zh-TW" ? ["TWD"] : [])])];
const units = Object.fromEntries(Object.entries(market.units).map(([key, label]) => [key, { label, grams: unitGrams[key] }]));
const endpoints = {
  XAU: "https://api.gold-api.com/price/XAU",
  XAG: "https://api.gold-api.com/price/XAG",
  FX: "https://open.er-api.com/v6/latest/USD"
};

function load(key) {
  try {
    return JSON.parse(localStorage.getItem("goldglance-" + key));
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem("goldglance-" + key, JSON.stringify(value));
  } catch {
    // The current view remains usable if private browsing or storage limits prevent saving.
  }
}

const positive = value => Number.isFinite(value) && value > 0;
const validQuote = (key, entry) => entry && positive(new Date(entry.time).getTime()) &&
  (key === "FX" ? currencies.every(currency => positive(entry.rates?.[currency])) : positive(entry.price));
const savedQuotes = load("quotes");
const quotes = {};
const confirmed = new Set();

for (const key of Object.keys(endpoints)) {
  const saved = savedQuotes?.[key];
  quotes[key] = validQuote(key, saved) && new Date(saved.time) >= new Date(baseline[key].time)
    ? saved : baseline[key];
}

function fillOptions(id, entries) {
  const select = $(id);
  for (const [value, label] of entries) select.add(new Option(label, value));
}

// A currency/unit the user picked by hand survives language changes whenever it exists in the new language.
const preferences = load("selection") ?? {};
function manualChoice(view, kind, allowed) {
  const saved = preferences[view + "-" + kind];
  return allowed.includes(saved) ? saved : null;
}
for (const view of ["market", "convert"]) {
  fillOptions(view + "-currency", shownCurrencies.map(currency => [currency, currency]));
  fillOptions(view + "-unit", Object.entries(units).map(([key, unit]) => [key, unit.label]));
  $(view + "-currency").value = manualChoice(view, "currency", shownCurrencies) ?? market.currency;
  $(view + "-unit").value = manualChoice(view, "unit", Object.keys(units)) ?? Object.keys(units)[0];
  for (const kind of ["currency", "unit"]) {
    $(view + "-" + kind).addEventListener("change", event => {
      preferences[view + "-" + kind] = event.target.value;
      save("selection", preferences);
    });
  }
}

const timestamp = new Intl.DateTimeFormat(locale, {
  timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});
const noDecimals = new Set(["TWD", "JPY", "VND", "IDR"]);
const priceFormats = Object.fromEntries(currencies.map(currency => [
  currency, new Intl.NumberFormat(locale, {
    style: "currency", currency, currencyDisplay: "symbol",
    minimumFractionDigits: noDecimals.has(currency) ? 0 : 2,
    maximumFractionDigits: noDecimals.has(currency) ? 0 : 2
  })
]));
function formatMoney(amount, currency) {
  const symbol = { TWD: "NT$", USD: "US$" }[currency];
  return priceFormats[currency].formatToParts(amount)
    .map(part => part.type === "currency" && symbol ? symbol : part.value)
    .join("");
}
const quoteSource = key => [
  labels[confirmed.has(key) ? "status_realtime" : "status_delayed"],
  labels.updated_at + " " + timestamp.format(new Date(quotes[key].time)),
  "gold-api.com"
].join(" · ");
const fxSource = () => (confirmed.has("FX") ? "" : labels.status_delayed + " · ") +
  format("fx_source_time", timestamp.format(new Date(quotes.FX.time)));

function amount(key, weight, purity, unit, currency) {
  return quotes[key].price * (units[unit].grams / OUNCE_GRAMS) *
    quotes.FX.rates[currency] * weight * purity;
}

function renderConverter() {
  const metal = $("metal").value;
  $("purity-field").hidden = metal === "XAG";
  const purity = metal === "XAG" ? 1 : Number($("purity").value) / 24;
  const currency = $("convert-currency").value;
  const weightField = $("weight");
  const weight = weightField.valueAsNumber;
  const validWeight = positive(weight);
  weightField.setAttribute("aria-invalid", String(!validWeight));
  const computed = amount(metal, weight, purity, $("convert-unit").value, currency);
  $("result").value = !validWeight ? labels.valid_weight
    : Number.isFinite(computed) ? formatMoney(computed, currency) : labels.invalid_range;
  $("converter-source").textContent = quoteSource(metal);
  $("converter-fx").textContent = fxSource();
}

function renderMarket() {
  const unit = $("market-unit").value;
  const currency = $("market-currency").value;
  $("gold-price").textContent = formatMoney(quotes.XAU.price, "USD");
  $("silver-price").textContent = formatMoney(quotes.XAG.price, "USD");
  $("ratio").textContent = (quotes.XAU.price / quotes.XAG.price).toFixed(2);
  $("gold-source").textContent = quoteSource("XAU");
  $("silver-source").textContent = quoteSource("XAG");
  $("local-price").textContent = format("approx_value", formatMoney(amount("XAU", 1, 1, unit, currency), currency), units[unit].label);
  $("market-fx").textContent = fxSource();
}

async function fetchQuote(key, signal) {
  const response = await fetch(endpoints[key], { cache: "no-store", signal });
  if (!response.ok) throw new Error(key + " HTTP " + response.status);
  const data = await response.json();
  const next = key === "FX"
    ? { rates: Object.fromEntries(currencies.map(currency => [currency, data.rates?.[currency]])),
        time: data.time_last_update_unix * 1000 }
    : { price: data.price, time: data.updatedAt };
  const expected = key === "FX" ? data.result === "success" && data.base_code === "USD"
    : data.symbol === key && data.currency === "USD";
  if (!expected || !validQuote(key, next) || new Date(next.time) < new Date(quotes[key].time)) return;
  quotes[key] = next;
  confirmed.add(key);
}

async function refresh() {
  const button = $("refresh");
  if (button.disabled) return;
  button.disabled = true;
  button.textContent = labels.refreshing;
  confirmed.clear();
  renderMarket();
  renderConverter();
  try {
    if (navigator.onLine) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        await Promise.allSettled([
          ...Object.keys(endpoints).map(key => fetchQuote(key, controller.signal)),
          fetchVideos(controller.signal)
        ]);
      } finally {
        clearTimeout(timeout);
      }
      save("quotes", quotes);
    }
    renderVideos();
    renderMarket();
    renderConverter();
  } finally {
    button.disabled = false;
    button.textContent = labels.refresh;
  }
}

function showPage(id) {
  for (const view of ["market", "converter"]) {
    $(view).hidden = view !== id;
    $(view + "-tab").setAttribute("aria-pressed", String(view === id));
  }
  window.scrollTo(0, 0);
}

let pinned = load("pinned-video");
const videoList = $("video-list");
const maxVideoAge = 30 * 24 * 60 * 60 * 1000;
const youtubeWatch = "https://www.youtube.com/watch?v=";
const validVideoId = /^[A-Za-z0-9_-]{11}$/;
const videoLocale = locale === "zh-TW" || locale === "zh-CN" ? locale : "en";
try { localStorage.removeItem("goldglance-videos-" + locale); } catch { /* storage may be blocked */ }
const videoCacheKey = "reviewed-videos-" + videoLocale;
let currentVideos = load(videoCacheKey);
const hanTitle = /[\u3400-\u9fff]/;
const localeFits = video => videoLocale !== "en" || !hanTitle.test(video.title);
const feedFor = feed => [
  ...(feed.hodaOriginals ?? []).filter(video => !video.locale || video.locale === videoLocale || video.locale === "all").map(video => ({ ...video, origin: "hoda" })),
  ...(feed.byLocale?.[videoLocale] ?? (videoLocale === "zh-TW" ? feed.videos : []) ?? [])
];

const bundledVideos = feedFor(bundledFeed);
function usableVideos(source) {
  if (!Array.isArray(source)) return [];
  const now = Date.now();
  const seen = new Set();
  return source.filter(video => {
    if (!video || !validVideoId.test(video.id) || video.url !== youtubeWatch + video.id ||
        seen.has(video.id) || !video.title || !video.channel ||
        !/^\d{4}\/\d{2}\/\d{2}$/.test(video.publishedDate) || !localeFits(video)) return false;
    const published = Date.parse(video.publishedAt);
    // Hoda originals and entries marked keep stay listed; others expire after 30 days.
    const evergreen = video.origin === "hoda" || video.keep === true;
    if (!(published <= now && (evergreen || published >= now - maxVideoAge))) return false;
    seen.add(video.id);
    return true;
  }).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

// Changes at midnight Taiwan time, so the list turns over daily without publishing anything.
const videoDay = (now = Date.now()) => Math.floor((now + 8 * 3600 * 1000) / 86400000);
const rotate = (list, day) => list.map((_, index) => list[(day + index) % list.length]);
const newVideoAge = 3 * 24 * 60 * 60 * 1000;

// The reviewed pool can hold more than six videos; each day shows a different selection.
// Hoda originals lead (five when regular videos exist) and one under three days old stays first.
function dailyVideos(source) {
  const day = videoDay();
  const pool = freshVideos(source);
  const originals = pool.filter(video => video.origin === "hoda");
  const regular = rotate(pool.filter(video => video.origin !== "hoda"), day);
  const start = day + 4; // so the first rotated list (2027-01-02) differs from the one before it
  const isNew = originals.length > 0 && Date.parse(originals[0].publishedAt) >= Date.now() - newVideoAge;
  const ordered = isNew ? [originals[0], ...rotate(originals.slice(1), start)] : rotate(originals, start);
  const own = ordered.slice(0, regular.length ? 5 : 6);
  return [...own, ...regular].slice(0, 6);
}

// Every usable reviewed video, hoda originals first, newest first.
function freshVideos(source) {
  if (!Array.isArray(source)) return [];
  const originals = usableVideos(source.filter(video => video?.origin === "hoda"));
  const ids = new Set(originals.map(video => video.id));
  const regular = usableVideos(source.filter(video => video?.origin !== "hoda")).filter(video => !ids.has(video.id));
  return [...originals, ...regular];
}

async function fetchVideos(signal) {
  const response = await fetch("./videos.json", { cache: "no-store", signal });
  if (!response.ok) return;
  const next = freshVideos(feedFor(await response.json()));
  if (next.length) {
    currentVideos = next;
    save(videoCacheKey, next);
    renderVideos(); // do not wait for slow quote sources
  }
}

function renderVideos() {
  const cached = dailyVideos(currentVideos);
  const videos = cached.length ? cached : dailyVideos(bundledVideos);
  $("video-day").hidden = !videos.length;
  $("video-day").textContent = ({ "zh-TW": "今日片單 ", "zh-CN": "今日片单 " }[locale] ?? "") +
    new Intl.DateTimeFormat(locale, { timeZone: "Asia/Taipei", dateStyle: "medium" }).format(new Date());
  $("video-empty").hidden = videos.length > 0;
  videoList.hidden = !videos.length;
  // A pinned video stays first even on days it is not part of the rotation.
  const first = freshVideos(cached.length ? currentVideos : bundledVideos).find(video => video.url === pinned);
  const ordered = first ? [first, ...videos.filter(video => video.id !== first.id)].slice(0, 6) : videos;
  const fragment = document.createDocumentFragment();
  for (const video of ordered) {
    const card = $("video-template").content.cloneNode(true);
    card.querySelector("h3").textContent = video.title;
    card.querySelector(".meta").textContent = (video.origin === "hoda" ? "本台出品 · " : "") + video.channel + " · " + video.publishedDate;
    card.querySelector("a").href = video.url;
    const button = card.querySelector(".pin");
    const active = video.url === pinned;
    button.textContent = active ? labels.unpin_video : labels.pin_video;
    button.setAttribute("aria-pressed", String(active));
    button.addEventListener("click", () => {
      pinned = active ? null : video.url;
      save("pinned-video", pinned);
      renderVideos();
      const newIndex = active ? videos.indexOf(video) : 0;
      const movedButton = videoList.querySelectorAll(".pin")[newIndex];
      movedButton?.focus({ preventScroll: true });
      movedButton?.closest(".video").scrollIntoView({ block: "nearest" });
    });
    fragment.append(card);
  }
  videoList.replaceChildren(fragment);
}

for (const id of ["market-currency", "market-unit"]) $(id).addEventListener("change", renderMarket);
for (const id of ["metal", "purity", "convert-unit", "convert-currency"]) $(id).addEventListener("change", renderConverter);
$("weight").addEventListener("input", renderConverter);
$("market-tab").addEventListener("click", () => showPage("market"));
$("converter-tab").addEventListener("click", () => showPage("converter"));
$("refresh").addEventListener("click", refresh);
window.addEventListener("online", refresh);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refresh();
});
// iPhone can restore the page from memory without a visibility change.
window.addEventListener("pageshow", event => { if (event.persisted) refresh(); });
$("channels").hidden = !locale.startsWith("zh");
if (locale === "zh-CN") {
  $("channels-title").textContent = "我们的频道";
  $("channels-note").textContent = "以上为我们自制的频道，内容仅供参考，不构成投资建议。";
}
renderMarket();
renderConverter();
renderVideos();
refresh();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {
    // The quote and converter views remain available online without a service worker.
  });
}

const detail = $("detail-overlay");
const detailContent = $("detail-content");
const detailStatus = $("detail-status");
const chartThemes = {
  light: { background: "#ffffff", text: "#131722", link: "#2962ff" },
  dark: { background: "#101114", text: "#d5d5d5", link: "#8aafff" }
};
let chartTheme = load("chart-theme") === "dark" ? "dark" : "light";
const chartLocales = { "zh-TW": "zh_TW", "zh-CN": "zh_CN", id: "id_ID", ar: "ar_AE", hi: "in" };
const details = {
  gold: { trigger: $("gold-chart"), symbol: "OANDA:XAUUSD", title: labels.spot_gold + " · XAU/USD" },
  silver: { trigger: $("silver-chart"), symbol: "OANDA:XAGUSD", title: labels.spot_silver + " · XAG/USD" },
  privacy: { trigger: $("privacy-link"), title: labels.privacy_policy }
};
let currentDetail;
let detailFrame;
let chartTimeout;
let detailClosing = false;
let detailScroll = 0;
let previousRestoration = "auto";

function clearDetailFrame() {
  clearTimeout(chartTimeout);
  detailFrame?.remove();
  detailFrame = null;
}

function showChartStatus(message, retry) {
  $("detail-message").textContent = message;
  $("detail-retry").hidden = !retry;
  detailStatus.hidden = false;
}

function chartDocument(symbol) {
  const palette = chartThemes[chartTheme];
  const config = JSON.stringify({
    autosize: true, symbol, interval: "D", timezone: "Asia/Taipei",
    theme: chartTheme, style: "1", locale: chartLocales[locale] ?? locale,
    allow_symbol_change: false, hide_top_toolbar: false, backgroundColor: palette.background
  });
  return `<!doctype html><html lang="${locale}"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body{height:100%;margin:0;background:${palette.background};color:${palette.text};font:12px system-ui;color-scheme:${chartTheme}}
.tradingview-widget-container{height:100%}.tradingview-widget-container__widget{height:calc(100% - 32px)}
.tradingview-widget-copyright{height:32px;display:grid;place-items:center}.blue-text{color:${palette.link}}
</style>
<script>
const observe = new MutationObserver(() => {
  const frame = document.querySelector(".tradingview-widget-container iframe");
  if (!frame) return;
  observe.disconnect();
  frame.addEventListener("load", () => { parent.postMessage("goldglance-chart-loaded","*"); }, {once:true});
});
observe.observe(document.documentElement, {childList:true, subtree:true});
addEventListener("error", event=>{
  if(event.target.id==="advanced-chart") parent.postMessage("goldglance-chart-error","*");
},true);
</script>
<div class="tradingview-widget-container">
<div class="tradingview-widget-container__widget"></div>
<div class="tradingview-widget-copyright"><a href="https://www.tradingview.com/" rel="noopener nofollow" target="_blank"><span class="blue-text">Track all markets on TradingView</span></a></div>
<script id="advanced-chart" type="text/javascript" src="https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js" async>${config}</script>
</div></html>`;
}

function syncThemeControls(isChart) {
  detail.dataset.theme = chartTheme;
  const button = $("detail-theme");
  button.hidden = !isChart;
  button.textContent = chartTheme === "light" ? labels.chart_dark : labels.chart_light;
  button.setAttribute("aria-pressed", String(chartTheme === "dark"));
}

function failChart() {
  clearDetailFrame();
  showChartStatus(labels.chart_error, true);
}

function loadDetail() {
  clearDetailFrame();
  detailStatus.hidden = true;
  const { title, symbol, trigger } = details[currentDetail];
  if (symbol && !navigator.onLine) {
    failChart();
    return;
  }
  detailFrame = document.createElement("iframe");
  detailFrame.className = "detail-frame";
  detailFrame.title = title;
  detailFrame.referrerPolicy = "no-referrer";
  if (symbol) {
    showChartStatus(labels.chart_loading, false);
    detailFrame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox");
    detailFrame.setAttribute("aria-hidden", "true");
    detailFrame.srcdoc = chartDocument(symbol);
    chartTimeout = setTimeout(failChart, 14000);
  } else {
    detailFrame.setAttribute("sandbox", "allow-same-origin");
    detailFrame.src = trigger.href;
  }
  detailContent.prepend(detailFrame);
}

function syncDetail() {
  const next = history.state?.goldglanceOverlay;
  if (next === currentDetail) return;
  const previous = currentDetail;
  currentDetail = Object.hasOwn(details, next) ? next : undefined;
  if (!currentDetail) {
    detailClosing = false;
    clearDetailFrame();
    if (detail.open) detail.close();
    if (previous) {
      details[previous].trigger.focus({ preventScroll: true });
      window.scrollTo(0, detailScroll);
      history.scrollRestoration = previousRestoration;
    }
    return;
  }
  const { title, trigger, symbol } = details[currentDetail];
  detailScroll = history.state?.goldglanceScroll ?? window.scrollY;
  $("detail-title").textContent = title;
  const external = $("detail-external");
  external.hidden = false;
  syncThemeControls(Boolean(symbol));
  external.setAttribute("aria-label", symbol ? "TradingView ↗" : labels.policy_open);
  external.href = symbol
    ? "https://www.tradingview.com/chart/?symbol=" + encodeURIComponent(symbol)
    : trigger.href;
  if (!detail.open) detail.showModal();
  loadDetail();
}

function closeDetail() {
  if (!detail.open || detailClosing) return;
  detailClosing = true;
  history.back();
}

for (const [key, { trigger }] of Object.entries(details)) {
  trigger.addEventListener("click", event => {
    event.preventDefault();
    if (detail.open) return;
    previousRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    history.pushState({ ...history.state, goldglanceOverlay: key, goldglanceScroll: window.scrollY }, "");
    syncDetail();
  });
  trigger.inert = false;
}
$("detail-back").addEventListener("click", closeDetail);
$("detail-retry").addEventListener("click", loadDetail);
$("detail-theme").addEventListener("click", () => {
  chartTheme = chartTheme === "light" ? "dark" : "light";
  save("chart-theme", chartTheme);
  syncThemeControls(true);
  loadDetail();
});
detail.addEventListener("cancel", event => { event.preventDefault(); closeDetail(); });
window.addEventListener("popstate", syncDetail);
window.addEventListener("message", event => {
  if (event.source !== detailFrame?.contentWindow || !details[currentDetail]?.symbol) return;
  if (event.data === "goldglance-chart-loaded") {
    clearTimeout(chartTimeout);
    detailFrame.removeAttribute("aria-hidden");
    detailStatus.hidden = true;
  }
  if (event.data === "goldglance-chart-error") failChart();
});
syncDetail();
