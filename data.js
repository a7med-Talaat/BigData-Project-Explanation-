// Complete bilingual content (English + simple Egyptian Arabic) for Smart Energy Project Guide

window.GUIDE = {
  topics: [
    { id: "overview", en: "1. Overview", ar: "1. نظرة عامة" },
    { id: "helpers", en: "2. Big Picture", ar: "2. الفكرة ببساطة" },
    { id: "workflow", en: "3. Workflow", ar: "3. خط السير" },
    { id: "dataset", en: "4. Our Dataset", ar: "4. الداتا بتاعتنا" },
    { id: "problems", en: "5. Data Problems", ar: "5. مشاكل الداتا" },
    { id: "formats", en: "6. Data Formats", ar: "6. أنواع الملفات" },
    { id: "regions", en: "7. SQL: Regions", ar: "7. المناطق (SQL)" },
    { id: "hourly", en: "8. Hours & Fuel", ar: "8. الساعات والوقود" },
    { id: "ml", en: "9. Spark ML & AUC", ar: "9. الـ ML و AUC" },
    { id: "streaming", en: "10. Streaming", ar: "10. البث المباشر" },
    { id: "airflow", en: "11. Airflow & Gantt", ar: "11. Airflow" },
    { id: "demo", en: "12. Spark UI & Demo", ar: "12. Spark UI والمناقشة" }
  ],

  stages: {
    fetch_hist: {
      step: "1A · Parallel",
      name: "fetch_historical",
      tag: "CSV · 30d",
      en: "Downloads 30 days of real half-hourly UK electricity readings in safe 13-day chunks (avoiding the API's 14-day limit) and saves ~25,938 raw rows into one CSV file inside data/raw/.",
      ar: "بينزّل 30 يوم من قراءات الكهرباء الحقيقية في بريطانيا على أجزاء كل جزء 13 يوم (عشان الموقع بيرفض 14 يوم أو أكتر)، ويحفظ حوالي 25,938 صف خام في ملف CSV واحد جوه data/raw/."
    },
    fetch_stream: {
      step: "1B · Parallel",
      name: "fetch_stream",
      tag: "JSONL · 24h",
      en: "Runs at the same time as historical download. Pulls the newest 24 hours and splits them into 49 small JSONL files (one per 30-minute slot, 882 events total) inside data/stream/<run_id>/.",
      ar: "بيشتغل في نفس الوقت مع تحميل البيانات التاريخية. بيسحب آخر 24 ساعة ويقسمهم لـ 49 ملف JSONL صغير (ملف لكل نص ساعة، بإجمالي 882 قراءة) جوه data/stream/<run_id>/."
    },
    batch_sql: {
      step: "2 · Spark SQL",
      name: "batch_sql",
      tag: "Clean + stats.json",
      en: "Reads the CSV with explicit RAW_SCHEMA, removes summary regions (15–18), bad rows, and duplicates, answers 3 business questions, saves Parquet outputs, and writes p95 limits to stats.json.",
      ar: "بيقرا الـ CSV باستخدام RAW_SCHEMA، يشيل المناطق الإجمالية (15–18) والقيم الغلط والتكرار، يجاوب على 3 أسئلة بيزنس، يحفظ النتايج Parquet، ويكتب حدود الـ p95 جوه stats.json."
    },
    ml_model: {
      step: "3 · Spark ML",
      name: "ml_model",
      tag: "LR vs RF",
      en: "Reads stats.json to load the clean table, trains Logistic Regression vs Random Forest on 9 non-leaky features (80/20 split), saves the winner (grid_risk_model), and records its path inside stats.json.",
      ar: "بيقرا stats.json عشان يلاقي البيانات النضيفة، بيدرّب Logistic Regression قصاد Random Forest على 9 features (تقسيم 80/20)، يحفظ الفايز (grid_risk_model)، ويضيف مساره جوه نفس stats.json."
    },
    streaming: {
      step: "4 · Streaming",
      name: "streaming",
      tag: "Alerts + 1h Win",
      en: "Loads both p95 limits and the saved ML model from stats.json, reads incoming JSONL files 2 at a time, scores live events, writes risky alerts and 1-hour windows (30-min watermark) with checkpoints.",
      ar: "بيحمّل حدود الـ p95 والموديل المتدرّب من stats.json، ويقرا ملفات الـ JSONL اتنين اتنين، ويتوقع الخطر لايف، ويحفظ التنبيهات وملخص كل ساعة (watermark نص ساعة) مع checkpoints."
    }
  },

  helpers: [
    {
      title: "batch_sql.py — Spark SQL",
      badge: "The Detective",
      en: "Usage: Cleans raw historical data, prevents double-counting, answers 3 business questions, and writes the shared cheat-sheet (stats.json) with each region's normal peak limit (p95).",
      ar: "وظيفته (المحقّق): بينضّف البيانات التاريخية الخام، ويمنع العدّ المزدوج، ويجاوب على 3 أسئلة بيزنس، ويكتب ورقة الغش المشتركة (stats.json) اللي فيها حد القمة الطبيعي (p95) لكل منطقة."
    },
    {
      title: "ml_model.py — Spark ML",
      badge: "The Fortune Teller",
      en: "Usage: Learns patterns from clean history to predict whether a reading is high-carbon (is_high_carbon). Compares 2 models, saves the best PipelineModel so streaming reuses it directly.",
      ar: "وظيفته (المتنبئ): بيتعلم من التاريخ النضيف عشان يتوقع هل القراءة دي كربون عالي ولا لأ. بيقارن موديلين ويحفظ الأحسن عشان streaming.py يستخدمه مباشرة من غير إعادة تدريب."
    },
    {
      title: "streaming.py — Structured Streaming",
      badge: "The Watchtower",
      en: "Usage: Watches new JSONL grid readings arrive in micro-batches, compares them against historical p95 limits and live ML risk scores, raises alerts, and summarizes each hour.",
      ar: "وظيفته (برج المراقبة): بيراقب القراءات الجديدة وهي داخلة دفعة بدفعة، يقارنها بحدود الـ p95 ويحسب خطرها بالـ ML لايف، يطلّع تنبيهات فورية، ويعمل ملخّص لكل ساعة."
    },
    {
      title: "dags/pipeline_dag.py — Airflow",
      badge: "The Boss",
      en: "Usage: Automates, schedules (@daily), orders, and monitors all 5 tasks using one shared run_id, with automatic retry and green/red status tracking at localhost:8080.",
      ar: "وظيفته (المدير): بيشغّل ويرتّب ويراقب الـ 5 مهام أوتوماتيك كل يوم (@daily) بنفس الـ run_id، ومعاه إعادة محاولة تلقائية وشاشة متابعة واضحة على localhost:8080."
    }
  ],

  problems: [
    {
      title: "1. Overlapping Summary Regions (15–18)",
      badge: "Double Counting",
      en: "The API returns 14 real local distribution regions (IDs 1–14) plus 4 totals (England, Scotland, Wales, GB — IDs 15–18). Keeping both would count the same electricity twice and distort averages. Fix: WHERE region_id BETWEEN 1 AND 14.",
      ar: "الموقع بيرجّع 14 منطقة محلية حقيقية (1 لـ 14) ومعاهم 4 إجماليات للبلد كلها (15 لـ 18: إنجلترا، اسكتلندا، ويلز، وبريطانيا). لو سبنا الاتنين هنعد نفس الكهرباء مرتين والمتوسطات هتبوظ. الحل: فلتر WHERE region_id BETWEEN 1 AND 14."
    },
    {
      title: "2. Raw Text Timestamps, Nulls, Negatives & Duplicates",
      badge: "Dirty Raw Data",
      en: "Timestamps arrive as plain text, text fields can have extra spaces/mixed case, fuel values may be empty (NULL), negative values are invalid, and chunk boundaries can duplicate slots. Fix: TO_TIMESTAMP, TRIM, LOWER, COALESCE, >= 0 filter, and ROW_NUMBER() dedup.",
      ar: "التواريخ جاية كنص عادي، والنصوص ممكن فيها مسافات أو حروف كابيتال وسمول، وبعض نسب الوقود ممكن تيجي فاضية (NULL) أو سالبة، وكمان حدود أجزاء التحميل ممكن تكرر صفوف. الحل: TO_TIMESTAMP و TRIM و LOWER و COALESCE وفلتر >= 0 وإزالة التكرار بـ ROW_NUMBER()."
    },
    {
      title: "3. 14-Day API Range Limit",
      badge: "API Constraint",
      en: "Requesting 14 days or more in one URL causes HTTP 400 Bad Request from the UK API. Fix: data_fetch.py downloads in safe 13-day chunks in a simple while loop and removes duplicate boundary keys.",
      ar: "لو طلبت من الموقع 14 يوم أو أكتر في رابط واحد بيرد بـ 400 Bad Request. الحل: data_fetch.py بينزّل البيانات على أجزاء كل جزء 13 يوم ويشيل أي صف متكرر بين الجزئين."
    },
    {
      title: "4. Class Imbalance (~30% High-Carbon)",
      badge: "ML Evaluation",
      en: "Only ~30% of readings are high-carbon vs ~70% normal/low. A lazy model predicting 'never high-carbon' would still get 70% Accuracy while catching zero real alerts! Fix: evaluate with AUC-ROC instead of plain Accuracy.",
      ar: "حوالي 30% بس من القراءات هي اللي كربون عالي قصاد 70% عادي. يعني لو عملنا موديل كسول يقول 'مفيش خطر' على طول هيجيب 70% Accuracy وهو ممسكش ولا حالة خطر! الحل: نستخدم AUC-ROC بدل Accuracy العادية."
    },
    {
      title: "5. Fuel Percentages Always Sum to ~100%",
      badge: "ML Leakage Awareness",
      en: "Even after removing intensity_forecast, gas_pct, and coal_pct from ML features, the remaining energy sources still almost uniquely determine the fossil share left over. That explains why AUC reaches ~0.998 — great honest insight to mention to the TA!",
      ar: "حتى بعد ما شلنا intensity_forecast و gas_pct و coal_pct من الميزات، باقي مصادر الوقود لسه مجموعها + الأحفوري = 100%، فالنسب الباقية بتكشف تقريبًا نسبة الغاز والفحم المتبقية. وده السبب إن الـ AUC عالية جدًا (~0.998) — نقطة أمانة قوية جدًا قدام المعيد!"
    }
  ],

  formats: [
    {
      title: "CSV",
      badge: "data/raw/",
      en: "Plain-text spreadsheet separated by commas. Easy for humans to open in Excel, but heavier for Spark and stores no column types. Used for 30-day historical input (~25,938 rows).",
      ar: "ورقة إكسيل نصية عادية بين القيم فواصل. سهل أي حد يفتحها يشوفها، بس تقيلة شوية على Spark ومش بتحفظ نوع الأعمدة. بنستخدمها للداتا التاريخية الخام (30 يوم)."
    },
    {
      title: "JSONL",
      badge: "data/stream/",
      en: "JSON Lines: one complete JSON object per line. Perfect for streaming because new 30-min slots drop file by file (49 files / 882 events for 24h).",
      ar: "كل سطر جوه الملف عبارة عن JSON object كامل لوحده. مثالي للـ Streaming لأننا بنحفظ كل فترة نص ساعة في ملف مستقل (49 ملف / 882 حدث)."
    },
    {
      title: "JSON",
      badge: "data/shared/",
      en: "Tiny key-value note for settings and summaries (not big tables). Our stats.json passes per-region p95 limits and the saved ML model path between stages.",
      ar: "ورقة ملاحظات خفيفة (Key و Value) مش جداول ضخمة. ملف stats.json بينقل حدود الـ p95 ومسار الموديل المتدرّب بين المراحل وبعضها."
    },
    {
      title: "Parquet",
      badge: "data/curated/",
      en: "Spark's favorite binary, compressed, column-based format. Much faster and smaller than CSV, and remembers exact types (timestamps, doubles, booleans). Used for all outputs.",
      ar: "الصيغة المفضلة لـ Spark! مضغوطة، سريعة جدًا، بتخزّن بالأعمدة، وأهم حاجة إنها فاكرة نوع كل عمود بالظبط. عشان كده كل المخرجات النضيفة بتتحفظ Parquet."
    },
    {
      title: "PipelineModel",
      badge: "data/models/",
      en: "Saved trained Spark ML brain containing both preprocessing stages (indexer, encoder, assembler) and learned weights. Reloaded directly in streaming.py with zero retraining.",
      ar: "مخ الموديل بعد التدريب، شامل خطوات تجهيز الأعمدة والأوزان اللي اتعلمها. بيتحمّل مباشرة جوه streaming.py من غير ما ندرّبه تاني."
    },
    {
      title: "Checkpoints",
      badge: "data/checkpoints/",
      en: "Bookmark folder for Structured Streaming recording which JSONL files were already read and window state, so restarts never lose or double-count data.",
      ar: "علامة مرجعية (Bookmark) بتحفظ Spark قرأ أنهي ملفات ووصل لفين، عشان لو البرنامج وقف واشتغل تاني ما يضيّعش ولا يكرر أي داتا."
    }
  ],

  regions: [
    { name: "South West England", avg: 329.2, p95: 375, ren: 16.4, high: 100.0 },
    { name: "South Wales", avg: 303.2, p95: 377, ren: 22.6, high: 97.9 },
    { name: "South England", avg: 188.1, p95: 251, ren: 38.3, high: 72.4 },
    { name: "South East England", avg: 183.2, p95: 243, ren: 34.1, high: 70.9 },
    { name: "East Midlands", avg: 159.8, p95: 258, ren: 42.5, high: 38.3 },
    { name: "London", avg: 158.6, p95: 213, ren: 40.4, high: 32.3 },
    { name: "East England", avg: 130.8, p95: 206, ren: 45.5, high: 16.9 },
    { name: "Yorkshire", avg: 84.2, p95: 161, ren: 51.6, high: 3.6 },
    { name: "West Midlands", avg: 79.5, p95: 149, ren: 63.0, high: 0.3 },
    { name: "North West England", avg: 30.7, p95: 47, ren: 66.7, high: 0.0 },
    { name: "North Wales & Merseyside", avg: 28.2, p95: 66, ren: 79.4, high: 0.0 },
    { name: "South Scotland", avg: 2.6, p95: 10, ren: 87.2, high: 0.0 },
    { name: "North East England", avg: 1.2, p95: 5, ren: 71.5, high: 0.0 },
    { name: "North Scotland", avg: 0.0, p95: 0, ren: 100.0, high: 0.0 }
  ],

  hourly: {
    intensity: { label: "Avg Carbon Intensity (gCO₂/kWh)", unit: "", color: "var(--primary)", min: 85, max: 148, data: [100.6,101.4,98.1,97.2,98.2,109.9,120.9,127.7,126.3,127.7,131.5,128.7,128.0,130.2,133.2,136.7,137.8,136.5,133.3,128.8,123.9,114.7,106.0,101.0] },
    wind:      { label: "Avg Wind Share (%)", unit: "%", color: "var(--success)", min: 44, max: 62, data: [58.2,57.9,58.3,58.6,59.0,57.0,54.6,53.2,53.0,51.4,49.1,49.1,49.1,49.2,49.8,50.0,50.2,50.5,50.8,51.7,53.1,55.0,56.9,58.3] },
    gas:       { label: "Avg Gas Share (%)", unit: "%", color: "var(--error)", min: 18, max: 35, data: [21.5,21.7,20.8,20.7,20.9,24.4,27.5,29.4,29.1,29.3,30.3,29.7,29.6,30.3,31.1,32.0,32.2,31.6,30.6,29.3,27.9,25.4,22.9,21.6] },
    solar:     { label: "Avg Solar Share (%)", unit: "%", color: "var(--warning)", min: 0, max: 4.5, data: [0,0,0,0,0,0,0,0,0.4,1.3,2.5,3.4,3.8,3.0,1.7,0.5,0,0,0,0,0,0,0,0] }
  },

  fuelImpact: [
    { label: "very high", rows: 755, avg: 312.7, ren: 17.2, fossil: 78.4 },
    { label: "high", rows: 703, avg: 194.7, ren: 36.3, fossil: 44.1 },
    { label: "moderate", rows: 1037, avg: 132.9, ren: 45.7, fossil: 26.0 },
    { label: "low", rows: 887, avg: 55.3, ren: 64.7, fossil: 10.8 },
    { label: "very low", rows: 1336, avg: 4.6, ren: 84.2, fossil: 0.8 }
  ],

  streamWindows: [
    { win: "11:00–12:00", events: 14, avg: 104.0, risk: 0.214, alerts: 3 },
    { win: "12:00–13:00", events: 28, avg: 104.8, risk: 0.213, alerts: 6 },
    { win: "13:00–14:00", events: 28, avg: 109.1, risk: 0.234, alerts: 6 },
    { win: "14:00–15:00", events: 28, avg: 119.8, risk: 0.281, alerts: 10 },
    { win: "15:00–16:00", events: 28, avg: 135.1, risk: 0.338, alerts: 12 },
    { win: "16:00–17:00", events: 28, avg: 151.8, risk: 0.431, alerts: 16 }
  ],

  alerts: [
    { time: "17:00", region: "South West England", val: "381.0", p95: "375.0", trigger: "ML + P95 Spike", spike: true },
    { time: "17:00", region: "South England", val: "294.0", p95: "251.0", trigger: "ML + P95 Spike", spike: true },
    { time: "12:30", region: "South West England", val: "299.0", p95: "375.0", trigger: "ML Alert (1.0)", spike: false },
    { time: "17:00", region: "South Wales", val: "288.0", p95: "377.0", trigger: "ML Alert (1.0)", spike: false },
    { time: "17:00", region: "East Midlands", val: "226.0", p95: "258.0", trigger: "ML Alert (1.0)", spike: false },
    { time: "17:00", region: "South East England", val: "226.0", p95: "243.0", trigger: "ML Alert (1.0)", spike: false }
  ],

  gantt: [
    { name: "fetch_stream", start: 0.08, dur: 1.9, color: "var(--warning)" },
    { name: "fetch_historical", start: 0.0, dur: 12.3, color: "var(--primary)" },
    { name: "batch_sql", start: 13.02, dur: 23.7, color: "var(--teal)" },
    { name: "ml_model", start: 37.66, dur: 34.8, color: "var(--purple)" },
    { name: "streaming", start: 73.46, dur: 103.2, color: "var(--success)" }
  ],

  sparkTabs: [
    {
      title: "Jobs",
      en: "Every big action (count, collect, write parquet, fit, evaluate) starts a Job. Shows total time and status. In BatchSQL there is no extra CSV inference scan because we defined RAW_SCHEMA.",
      ar: "كل أمر كبير (count, write, fit, evaluate) بيعمل Job. بتوريك خد وقت قد إيه. في BatchSQL مفيش job زيادة لتخمين شكل الـ CSV عشان عرّفنا RAW_SCHEMA بإيدنا."
    },
    {
      title: "Stages & Tasks",
      en: "A new Stage begins whenever Spark shuffles data (ROW_NUMBER dedup, GROUP BY). We set shuffle.partitions=4 instead of default 200 so local runs are fast and readable.",
      ar: "كل ما Spark يحرّك الداتا بين الأجزاء (Shuffle زي GROUP BY و ROW_NUMBER) بيبدأ Stage جديدة. خلّينا التقسيم 4 بس بدل 200 عشان الشغل يكون سريع وواضح."
    },
    {
      title: "Storage",
      en: "Shows DataFrames kept in RAM via .cache() (clean_df in batch_sql.py and df in ml_model.py) so Spark avoids re-reading disk multiple times.",
      ar: "بتورّيك الجداول اللي حفظناها في الرام بـ .cache() (زي clean_df) عشان Spark ما يضيعش وقت يقرا الملف من الهارد أكتر من مرة."
    },
    {
      title: "SQL / DataFrame",
      en: "Visual graph showing the exact execution plan: Scan → Filter → Exchange → Write. In Streaming, it shows BroadcastHashJoin proving our tiny 14-row p95 table avoided shuffling!",
      ar: "رسمة بالأسهم بتورّي خط سير الداتا: قراءة ← تنظيف ← تجميع ← حفظ. وفي Streaming هتلاقي BroadcastHashJoin ودي بتثبت إننا وزّعنا جدول الـ p95 الصغير من غير Shuffle تقيل."
    },
    {
      title: "Structured Streaming",
      en: "Only appears in SmartEnergy-Streaming. Shows input rate, processing rate, and micro-batch durations for maxFilesPerTrigger=2.",
      ar: "بتظهر بس جوه SmartEnergy-Streaming، وبتورّيك كام صف وصل في كل دفعة وSpark عالجهم بسرعة قد إيه."
    }
  ],

  checklist: [
    { en: "Open Airflow (localhost:8080) & show smart_energy_pipeline Graph", ar: "افتح Airflow (localhost:8080) ووريهم رسمة smart_energy_pipeline" },
    { en: "Show the 5 green tasks from the 30-day run (2m 58s)", ar: "وريهم الـ 5 مهام خضراء في تشغيلة الـ 30 يوم (2 د و58 ث)" },
    { en: "Explain shared run_id + stats.json connecting all stages", ar: "اشرح إزاي run_id و stats.json بيربطوا كل المراحل ببعض" },
    { en: "Explain dataset problems (regions 15–18, raw types, imbalance)", ar: "اشرح مشاكل الداتا (مناطق 15–18، التنسيق الخام، وعدم التوازن)" },
    { en: "Explain why we chose AUC-ROC over Accuracy", ar: "اشرح ليه اخترنا AUC-ROC بدل Accuracy" },
    { en: "Open Spark History Server (localhost:18080) & show Jobs / SQL / Streaming tabs", ar: "افتح Spark History Server (localhost:18080) ووريهم تبويبات Jobs و SQL و Streaming" }
  ]
};
