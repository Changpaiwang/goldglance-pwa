import baseline from "./baseline.js";
import bundledVideos from "./videos.js";
const translations = {
  "zh-TW": {
    "approx_value": "約 %1$s / %2$s",
    "chart_external_note": "在 TradingView 查看公開 K 線",
    "chart_link": "看走勢圖 ↗",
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
    "unit_g": "公克",
    "unit_oz": "盎司",
    "unit_qian": "台錢",
    "unpin_video": "取消置頂",
    "updated_at": "更新",
    "valid_weight": "請輸入大於 0 的重量",
    "video_disclaimer": "外部公開影片連結，由原頻道負責，僅供資訊參考，非投資建議或推介",
    "videos_title": "外部公開黃金影音",
    "weight_unit": "重量單位",
    "unit_tael": "台兩",
    "refreshing": "更新中…",
    "invalid_range": "重量超出可換算範圍",
    "tabs": "分頁"
  },
  "zh-CN": {
    "approx_value": "约 %1$s／%2$s",
    "chart_external_note": "在 TradingView 查看公开 K 线",
    "chart_link": "查看走势图 ↗",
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
    "unit_g": "克",
    "unit_oz": "金衡盎司",
    "unit_qian": "台钱（3.75 克）",
    "unpin_video": "取消置顶",
    "updated_at": "更新时间",
    "valid_weight": "请输入大于 0 的重量",
    "video_disclaimer": "外部公开影片链接，由原频道负责，仅供信息参考，非投资建议或推介。",
    "videos_title": "外部公开黄金影音",
    "weight_unit": "重量单位",
    "unit_tael": "台湾两",
    "refreshing": "更新中…",
    "invalid_range": "重量超出可换算范围",
    "tabs": "标签页"
  },
  "en": {
    "approx_value": "Approx. %1$s per %2$s",
    "chart_external_note": "Opens the public candlestick chart on TradingView",
    "chart_link": "View chart ↗",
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
    "unit_g": "Gram",
    "unit_oz": "Troy ounce",
    "unit_qian": "Taiwan mace (3.75 g)",
    "unpin_video": "Unpin",
    "updated_at": "Updated",
    "valid_weight": "Enter a weight greater than 0",
    "video_disclaimer": "External public video links; the original channel is responsible for the content. For information only; not investment advice or a recommendation.",
    "videos_title": "External public gold videos",
    "weight_unit": "Weight unit",
    "unit_tael": "Taiwan tael (37.5 g)",
    "refreshing": "Refreshing…",
    "invalid_range": "Weight is outside the supported range",
    "tabs": "Tabs"
  },
  "ar": {
    "approx_value": "نحو %1$s لكل %2$s",
    "chart_external_note": "يفتح مخطط الشموع العام على TradingView",
    "chart_link": "عرض الرسم البياني ↗",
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
    "unit_g": "غرام",
    "unit_oz": "أونصة ترويسية",
    "unit_qian": "تشيان تايواني (3.75 غرام)",
    "unpin_video": "إلغاء التثبيت",
    "updated_at": "آخر تحديث",
    "valid_weight": "أدخل وزنًا أكبر من 0",
    "video_disclaimer": "روابط فيديو عامة خارجية؛ القناة الأصلية مسؤولة عن محتواها. للمعلومات فقط؛ ليست نصيحة أو توصية استثمارية.",
    "videos_title": "فيديوهات الذهب العامة الخارجية",
    "weight_unit": "وحدة الوزن",
    "unit_tael": "تايل تايواني (٣٧٫٥ غ)",
    "refreshing": "جارٍ التحديث…",
    "invalid_range": "الوزن خارج النطاق المدعوم",
    "tabs": "علامات التبويب"
  },
  "hi": {
    "approx_value": "लगभग %1$s प्रति %2$s",
    "chart_external_note": "TradingView पर सार्वजनिक कैंडलस्टिक चार्ट खोलता है",
    "chart_link": "चार्ट देखें ↗",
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
    "unit_g": "ग्राम",
    "unit_oz": "ट्रॉय औंस",
    "unit_qian": "ताइवानी चियान (3.75 ग्राम)",
    "unpin_video": "पिन हटाएँ",
    "updated_at": "अपडेट",
    "valid_weight": "0 से अधिक वज़न डालें",
    "video_disclaimer": "बाहरी सार्वजनिक वीडियो लिंक; मूल चैनल सामग्री के लिए ज़िम्मेदार है। केवल जानकारी के लिए; निवेश सलाह या सिफारिश नहीं।",
    "videos_title": "बाहरी सार्वजनिक स्वर्ण वीडियो",
    "weight_unit": "वज़न की इकाई",
    "unit_tael": "ताइवानी टेल (37.5 ग्राम)",
    "refreshing": "अपडेट हो रहा है…",
    "invalid_range": "वज़न समर्थित सीमा से बाहर है",
    "tabs": "टैब"
  },
  "id": {
    "approx_value": "Sekitar %1$s per %2$s",
    "chart_external_note": "Membuka grafik candlestick publik di TradingView",
    "chart_link": "Lihat grafik ↗",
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
    "unit_g": "Gram",
    "unit_oz": "Ons troy",
    "unit_qian": "Qian Taiwan (3,75 g)",
    "unpin_video": "Lepas sematan",
    "updated_at": "Diperbarui",
    "valid_weight": "Masukkan berat lebih dari 0",
    "video_disclaimer": "Tautan video publik eksternal; kanal asli bertanggung jawab atas kontennya. Hanya untuk informasi; bukan nasihat atau rekomendasi investasi.",
    "videos_title": "Video emas publik eksternal",
    "weight_unit": "Satuan berat",
    "unit_tael": "Tael Taiwan (37,5 g)",
    "refreshing": "Memperbarui…",
    "invalid_range": "Berat di luar rentang yang didukung",
    "tabs": "Tab"
  },
  "ja": {
    "approx_value": "約 %1$s／%2$s",
    "chart_external_note": "TradingViewで公開ローソク足チャートを開きます",
    "chart_link": "チャートを見る ↗",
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
    "unit_g": "グラム",
    "unit_oz": "トロイオンス",
    "unit_qian": "台湾銭（3.75 g）",
    "unpin_video": "ピン留め解除",
    "updated_at": "更新",
    "valid_weight": "0 より大きい重量を入力",
    "video_disclaimer": "外部公開動画リンクです。内容は元のチャンネルが責任を負います。情報提供のみで、投資助言や推奨ではありません。",
    "videos_title": "外部公開の金関連動画",
    "weight_unit": "重量単位",
    "unit_tael": "台湾両（37.5 g）",
    "refreshing": "更新中…",
    "invalid_range": "換算できる重量の範囲を超えています",
    "tabs": "タブ"
  },
  "th": {
    "approx_value": "ประมาณ %1$s ต่อ %2$s",
    "chart_external_note": "เปิดกราฟแท่งเทียนสาธารณะบน TradingView",
    "chart_link": "ดูกราฟ ↗",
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
    "unit_g": "กรัม",
    "unit_oz": "ทรอยออนซ์",
    "unit_qian": "เฉียนไต้หวัน (3.75 กรัม)",
    "unpin_video": "เลิกปักหมุด",
    "updated_at": "อัปเดต",
    "valid_weight": "ป้อนน้ำหนักมากกว่า 0",
    "video_disclaimer": "ลิงก์วิดีโอสาธารณะภายนอก โดยช่องต้นฉบับเป็นผู้รับผิดชอบเนื้อหา ใช้เพื่อข้อมูลเท่านั้น ไม่ใช่คำแนะนำหรือคำชี้แนะการลงทุน",
    "videos_title": "วิดีโอทองคำสาธารณะภายนอก",
    "weight_unit": "หน่วยน้ำหนัก",
    "unit_tael": "ตำลึงไต้หวัน (37.5 กรัม)",
    "refreshing": "กำลังอัปเดต…",
    "invalid_range": "น้ำหนักเกินช่วงที่รองรับ",
    "tabs": "แท็บ"
  },
  "tr": {
    "approx_value": "%2$s başına yaklaşık %1$s",
    "chart_external_note": "TradingView’de herkese açık mum grafiğini açar",
    "chart_link": "Grafiği görüntüle ↗",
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
    "unit_g": "Gram",
    "unit_oz": "Troy ons",
    "unit_qian": "Tayvan qianı (3,75 g)",
    "unpin_video": "Sabitlemeyi kaldır",
    "updated_at": "Güncelleme",
    "valid_weight": "0’dan büyük bir ağırlık girin",
    "video_disclaimer": "Harici herkese açık video bağlantılarıdır; içerikten orijinal kanal sorumludur. Yalnızca bilgi amaçlıdır; yatırım tavsiyesi veya önerisi değildir.",
    "videos_title": "Harici herkese açık altın videoları",
    "weight_unit": "Ağırlık birimi",
    "unit_tael": "Tayvan taeli (37,5 g)",
    "refreshing": "Güncelleniyor…",
    "invalid_range": "Ağırlık desteklenen aralığın dışında",
    "tabs": "Sekmeler"
  },
  "vi": {
    "approx_value": "Khoảng %1$s mỗi %2$s",
    "chart_external_note": "Mở biểu đồ nến công khai trên TradingView",
    "chart_link": "Xem biểu đồ ↗",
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
    "unit_g": "gam",
    "unit_oz": "Ounce troy",
    "unit_qian": "Tiền Đài Loan (3,75 g)",
    "unpin_video": "Bỏ ghim",
    "updated_at": "Cập nhật",
    "valid_weight": "Nhập trọng lượng lớn hơn 0",
    "video_disclaimer": "Liên kết video công khai bên ngoài; kênh gốc chịu trách nhiệm về nội dung. Chỉ để tham khảo; không phải lời khuyên hoặc khuyến nghị đầu tư.",
    "videos_title": "Video vàng công khai bên ngoài",
    "weight_unit": "Đơn vị khối lượng",
    "unit_tael": "Lạng Đài Loan (37,5 g)",
    "refreshing": "Đang cập nhật…",
    "invalid_range": "Trọng lượng ngoài phạm vi hỗ trợ",
    "tabs": "Thẻ"
  }
};

const $ = id => document.getElementById(id);
const browserLocale = navigator.language || "zh-TW";
const language = browserLocale.split("-")[0].toLowerCase();
const locale = language === "zh" ? (/Hans|CN|SG/i.test(browserLocale) ? "zh-CN" : "zh-TW") :
  Object.hasOwn(translations, language) ? language : "en";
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
const format = (key, ...values) => labels[key].replace(/%(\d+)\$s/g, (_, index) => values[Number(index) - 1]);
const currencies = Object.keys(baseline.FX.rates);
const units = {
  taelCash: { label: labels.unit_qian, grams: 3.75 },
  tael: { label: labels.unit_tael, grams: 37.5 },
  gram: { label: labels.unit_g, grams: 1 },
  ounce: { label: labels.unit_oz, grams: 31.1034768 }
};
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

for (const view of ["market", "convert"]) {
  fillOptions(view + "-currency", currencies.map(currency => [currency, currency]));
  fillOptions(view + "-unit", Object.entries(units).map(([key, unit]) => [key, unit.label]));
}

const timestamp = new Intl.DateTimeFormat(locale, {
  timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});
const priceFormats = Object.fromEntries(currencies.map(currency => [
  currency, new Intl.NumberFormat(locale, {
    style: "currency", currency, currencyDisplay: "symbol",
    minimumFractionDigits: currency === "TWD" || currency === "JPY" ? 0 : 2,
    maximumFractionDigits: currency === "TWD" || currency === "JPY" ? 0 : 2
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
  return quotes[key].price * (units[unit].grams / units.ounce.grams) *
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
let currentVideos = load("videos");

function freshVideos(source) {
  if (!Array.isArray(source)) return [];
  const now = Date.now();
  const seen = new Set();
  return source.filter(video => {
    if (!video || !validVideoId.test(video.id) || video.url !== youtubeWatch + video.id ||
        seen.has(video.id) || !video.title || !video.channel ||
        !/^\d{4}\/\d{2}\/\d{2}$/.test(video.publishedDate)) return false;
    const published = Date.parse(video.publishedAt);
    if (!(published <= now && published >= now - maxVideoAge)) return false;
    seen.add(video.id);
    return true;
  }).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, 6);
}

async function fetchVideos(signal) {
  const response = await fetch("./videos.json", { cache: "no-store", signal });
  if (!response.ok) return;
  const next = freshVideos((await response.json()).videos);
  if (next.length) {
    currentVideos = next;
    save("videos", next);
  }
}

function renderVideos() {
  const cached = freshVideos(currentVideos);
  const videos = cached.length ? cached : freshVideos(bundledVideos);
  $("video-empty").hidden = videos.length > 0;
  videoList.hidden = !videos.length;
  const first = videos.find(video => video.url === pinned);
  const ordered = first ? [first, ...videos.filter(video => video !== first)] : videos;
  const fragment = document.createDocumentFragment();
  for (const video of ordered) {
    const card = $("video-template").content.cloneNode(true);
    card.querySelector("h3").textContent = video.title;
    card.querySelector(".meta").textContent = video.channel + " · " + video.publishedDate;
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
renderMarket();
renderConverter();
renderVideos();
refresh();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {
    // The quote and converter views remain available online without a service worker.
  });
}
