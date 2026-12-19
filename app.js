// Smart Energy Full Project Guide — Interactive Renderer (EN + RTL Arabic, Mobile + Desktop)

const G = window.GUIDE;
let currentLang = localStorage.getItem("pg_lang") || "both";
let currentTheme = localStorage.getItem("pg_theme") || "dark";
let activeStage = "fetch_hist";
let regionMetric = "avg";
let hourlyMetric = "intensity";
let regionQuery = "";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function showEn() { return currentLang === "en" || currentLang === "both"; }
function showAr() { return currentLang === "ar" || currentLang === "both"; }

function biBoxes(enText, arText, enTag = "English", arTag = "بالعربي") {
  const cls = currentLang === "both" ? "bi-grid both" : "bi-grid";
  return `<div class="${cls}">
    ${showEn() ? `<div class="box"><div class="lang-tag">${esc(enTag)}</div><p>${enText}</p></div>` : ""}
    ${showAr() ? `<div class="box lang-ar"><div class="lang-tag">${esc(arTag)}</div><p>${arText}</p></div>` : ""}
  </div>`;
}

function itemTextBi(en, ar) {
  return `
    ${showEn() ? `<p class="item-text">${en}</p>` : ""}
    ${showAr() ? `<p class="item-ar">${ar}</p>` : ""}
  `;
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", currentTheme);
  document.getElementById("theme-btn").textContent = currentTheme === "light" ? "🌙" : "☀";
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", currentTheme === "light" ? "#f1f5f9" : "#070d1a");
}

function toggleTheme() {
  currentTheme = currentTheme === "light" ? "dark" : "light";
  localStorage.setItem("pg_theme", currentTheme);
  applyTheme();
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("pg_lang", lang);
  ["en", "ar", "both"].forEach((l) => {
    document.getElementById(`lang-${l}`).classList.toggle("active", l === lang);
  });
  renderNav();
  renderAll();
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderNav() {
  document.getElementById("topic-nav").innerHTML = G.topics
    .map((t) => `<a class="nav-link" href="#${t.id}">${esc(currentLang === "ar" ? t.ar : t.en)}</a>`)
    .join("");
}

function renderAll() {
  const c = document.getElementById("content");
  c.innerHTML = `
    <!-- 1. OVERVIEW -->
    <section class="card" id="overview">
      <div class="eyebrow">University Big Data Final Project</div>
      <h1>Smart Energy Grid Monitoring &amp; High-Carbon Alert Pipeline</h1>
      ${biBoxes(
        "Instead of 4 disconnected exercises, this project builds <strong>one connected, automated Big Data pipeline</strong> using real Great Britain electricity grid data from the free UK Carbon Intensity API (no login, no API key). <strong>Spark SQL</strong>, <strong>Spark ML</strong>, <strong>Spark Structured Streaming</strong>, and <strong>Apache Airflow</strong> all share one <code>run_id</code> and one <code>stats.json</code> file.",
        "بدل ما نعمل 4 تمارين منفصلين، عملنا <strong>Pipeline واحدة متوصلة ومؤتمتة بالكامل</strong> على بيانات حقيقية لشبكة الكهرباء في بريطانيا من موقع مجاني (من غير Login ولا API key). <strong>Spark SQL</strong> و <strong>Spark ML</strong> و <strong>Spark Structured Streaming</strong> و <strong>Apache Airflow</strong> كلهم شغالين سوا على نفس الـ <code>run_id</code> وملف <code>stats.json</code> واحد."
      )}
      <div class="kpi-grid">
        <div class="kpi"><div class="kpi-label">Historical Fetch (30d)</div><div class="kpi-val">25,938</div><div class="kpi-sub">raw rows · 13-day chunks</div></div>
        <div class="kpi"><div class="kpi-label">Stream Replay (24h)</div><div class="kpi-val">49 Files</div><div class="kpi-sub">882 live JSONL events</div></div>
        <div class="kpi"><div class="kpi-label">Best Spark ML Model</div><div class="kpi-val" style="color:var(--primary)">0.9988</div><div class="kpi-sub">30d LR AUC-ROC</div></div>
        <div class="kpi"><div class="kpi-label">Airflow Run (30d)</div><div class="kpi-val" style="color:var(--success)">5 / 5 Green</div><div class="kpi-sub">2m 58s (177.7s)</div></div>
      </div>
    </section>

    <!-- 2. BIG PICTURE -->
    <section class="card" id="helpers">
      <div class="eyebrow">Section 2 · Big Picture</div>
      <h2>The 4 Helpers &amp; Usage of Each Part</h2>
      ${biBoxes(
        "Think of the project like a relay race with four helpers passing notes to each other. Each script has one clear job and hands its real output to the next.",
        "تخيّل المشروع زي سباق تتابع فيه 4 مساعدين بيسلّموا لبعض ورقة ملاحظات. كل ملف ليه وظيفة واضحة وبيسلّم نتيجته الحقيقية للملف اللي بعده."
      )}
      <div class="item-grid cols-2">
        ${G.helpers.map((h) => `
          <div class="item">
            <div class="item-head"><span class="item-title">${esc(h.title)}</span><span class="badge">${esc(h.badge)}</span></div>
            ${itemTextBi(esc(h.en), esc(h.ar))}
          </div>
        `).join("")}
      </div>
    </section>

    <!-- 3. WORKFLOW -->
    <section class="card" id="workflow">
      <div class="eyebrow">Section 3 · Connected Architecture</div>
      <h2>End-to-End Pipeline Workflow (Interactive)</h2>
      ${biBoxes(
        "Tap any stage below to see its exact role and how it connects downstream through <code>run_id</code> and <code>stats.json</code>.",
        "اضغط على أي مرحلة تحت عشان تشوف وظيفتها بالظبط وإزاي بتتوصل باللي بعدها عن طريق <code>run_id</code> و <code>stats.json</code>."
      )}
      <div class="flow-grid" id="flow-grid"></div>
      <div id="flow-detail"></div>
    </section>

    <!-- 4. OUR DATASET -->
    <section class="card" id="dataset">
      <div class="eyebrow">Section 4 · Real Dataset</div>
      <h2>What Is Our Dataset?</h2>
      ${biBoxes(
        "Our dataset comes from the official free <strong>UK Carbon Intensity API</strong> (<code>https://api.carbonintensity.org.uk</code>). Every <strong>30 minutes</strong>, it reports real electricity readings for Great Britain's 14 local distribution regions (like <em>London</em>, <em>South Wales</em>, and <em>North Scotland</em>) plus 4 national totals. Each row contains start/end time, region ID/name/operator, carbon intensity (<code>gCO₂/kWh</code>), label (<code>very low</code> → <code>very high</code>), 9 generation-mix percentages (<code>wind</code>, <code>solar</code>, <code>hydro</code>, <code>nuclear</code>, <code>biomass</code>, <code>imports</code>, <code>gas</code>, <code>coal</code>, <code>other</code>), and <code>run_id</code>.",
        "الداتا بتاعتنا عبارة عن قراءات حقيقية لشبكة الكهرباء في بريطانيا من موقع رسمي مجاني اسمه <code>https://api.carbonintensity.org.uk</code>. كل <strong>نص ساعة</strong> بيدّينا قراءة للـ 14 منطقة محلية حقيقية (زي <em>London</em> و <em>South Wales</em> و <em>North Scotland</em>) ومعاهم 4 إجماليات. كل صف فيه: وقت البداية والنهاية، رقم واسم المنطقة وشركة التوزيع، كمية الكربون (<code>gCO₂/kWh</code>)، التقييم بالكلام (من <code>very low</code> لـ <code>very high</code>)، نسب الـ 9 مصادر للطاقة (رياح، شمس، ميه، نووي، كتلة حيوية، واردات، غاز، فحم، أخرى)، وعمود <code>run_id</code>."
      )}
      <div class="callout good">
        ${showEn() ? `<div><strong>Real Example:</strong> At 09:30 UTC, <strong>North Scotland</strong> had carbon intensity <code>0</code> (<code>very low</code>) because <strong>100%</strong> came from wind — while <strong>South West England</strong> averaged over <code>328</code> because it relies heavily on gas.</div>` : ""}
        ${showAr() ? `<div class="lang-ar ${showEn() ? "mt-1" : ""}"><strong>مثال حقيقي:</strong> الساعة 09:30، منطقة <strong>North Scotland</strong> الكربون فيها <code>0</code> لأن <strong>100%</strong> من كهربتها من الرياح — بعكس <strong>South West England</strong> اللي متوسطها فوق <code>328</code> عشان اعتمادها الأكبر على الغاز.</div>` : ""}
      </div>
      <div class="item-grid cols-2">
        <div class="item">
          <div class="item-head"><span class="item-title">Historical Split (Batch)</span><span class="badge">30 Days · CSV</span></div>
          ${itemTextBi(
            "Ends 24 hours before now so it never overlaps with streaming. Used by batch_sql.py and ml_model.py (~25,938 raw → 20,174 clean rows).",
            "بتنتهي قبل دلوقتي بـ 24 ساعة عشان ما تتداخلش مع البث المباشر. بيستخدمها batch_sql.py و ml_model.py (~25,938 صف خام → 20,174 صف نضيف)."
          )}
        </div>
        <div class="item">
          <div class="item-head"><span class="item-title">Recent Split (Streaming)</span><span class="badge">24 Hours · JSONL</span></div>
          ${itemTextBi(
            "The newest 24 hours split into 49 chronological JSONL files (1 per 30-min slot, 882 events). Used by streaming.py.",
            "آخر 24 ساعة متقسمين على 49 ملف JSONL بالترتيب (ملف لكل نص ساعة / 882 قراءة). بيستخدمهم streaming.py."
          )}
        </div>
      </div>
    </section>

    <!-- 5. PROBLEMS IN OUR DATASET -->
    <section class="card" id="problems">
      <div class="eyebrow">Section 5 · Data Challenges &amp; Cleaning</div>
      <h2>Problems in Our Dataset &amp; How We Fixed Them</h2>
      <div class="item-grid">
        ${G.problems.map((p) => `
          <div class="item">
            <div class="item-head"><span class="item-title">${esc(p.title)}</span><span class="badge">${esc(p.badge)}</span></div>
            ${itemTextBi(esc(p.en), esc(p.ar))}
          </div>
        `).join("")}
      </div>
    </section>

    <!-- 6. DATA FORMATS -->
    <section class="card" id="formats">
      <div class="eyebrow">Section 6 · Storage Formats</div>
      <h2>Why We Use 6 Different Data Formats</h2>
      <div class="item-grid cols-3">
        ${G.formats.map((f) => `
          <div class="item">
            <div class="item-head"><span class="item-title">${esc(f.title)}</span><span class="badge">${esc(f.badge)}</span></div>
            ${itemTextBi(esc(f.en), esc(f.ar))}
          </div>
        `).join("")}
      </div>
    </section>

    <!-- 7. SPARK SQL REGIONS -->
    <section class="card" id="regions">
      <div class="eyebrow">Section 7 · batch_sql.py (Q1)</div>
      <h2>Spark SQL: Cleanest vs Dirtiest UK Regions</h2>
      ${biBoxes(
        "Usage: Compares all 14 local grids after removing summary totals (15–18). Each region's <strong>P95 limit</strong> is saved into <code>stats.json</code> so <code>streaming.py</code> can catch live spikes.",
        "الاستخدام: بيقارن الـ 14 منطقة المحلية بعد ما شلنا الإجماليات (15–18). وحد الـ <strong>P95</strong> بتاع كل منطقة بيتحفظ جوه <code>stats.json</code> عشان <code>streaming.py</code> يصطاد بيه الـ Spikes اللايف."
      )}
      <div class="toolbar">
        <input id="region-search" class="search-input" type="search" placeholder="Filter region..." value="${esc(regionQuery)}" oninput="onRegionSearch(this.value)" />
        <button type="button" class="btn ${regionMetric === "avg" ? "active" : ""}" onclick="setRegionMetric('avg')">Avg gCO₂</button>
        <button type="button" class="btn ${regionMetric === "p95" ? "active" : ""}" onclick="setRegionMetric('p95')">P95 Limit</button>
        <button type="button" class="btn ${regionMetric === "ren" ? "active" : ""}" onclick="setRegionMetric('ren')">Renewable %</button>
        <button type="button" class="btn ${regionMetric === "high" ? "active" : ""}" onclick="setRegionMetric('high')">High-Carbon %</button>
      </div>
      <div id="region-chart" class="chart-panel"></div>
    </section>

    <!-- 8. HOURLY & FUEL MIX -->
    <section class="card" id="hourly">
      <div class="eyebrow">Section 8 · batch_sql.py (Q2 &amp; Q3)</div>
      <h2>Peak Hours &amp; Fuel Mix Drivers</h2>
      ${biBoxes(
        "Q2 shows carbon intensity peaks around <strong>16:00 UTC</strong> (gas 32.2%, solar 0%) and drops around <strong>03:00 UTC</strong> (wind 58.6%). Q3 proves why: shifting heavy loads overnight cuts average carbon by <strong>~30%</strong>.",
        "السؤال التاني بيوضّح إن الكربون بيزيد الساعة <strong>16:00 UTC</strong> (الغاز 32.2% والشمس 0%) ويقل الساعة <strong>03:00 UTC</strong> (الرياح 58.6%). والسؤال التالت بيثبت السبب: نقل الأحمال التقيلة بالليل بيقلل الكربون بحوالي <strong>30%</strong>."
      )}
      <div class="toolbar">
        <button type="button" class="btn ${hourlyMetric === "intensity" ? "active" : ""}" onclick="setHourlyMetric('intensity')">Intensity</button>
        <button type="button" class="btn ${hourlyMetric === "wind" ? "active" : ""}" onclick="setHourlyMetric('wind')">Wind %</button>
        <button type="button" class="btn ${hourlyMetric === "gas" ? "active" : ""}" onclick="setHourlyMetric('gas')">Gas %</button>
        <button type="button" class="btn ${hourlyMetric === "solar" ? "active" : ""}" onclick="setHourlyMetric('solar')">Solar %</button>
      </div>
      <div id="hourly-panel" class="chart-panel"></div>
      <div id="fuel-panel" class="chart-panel"></div>
    </section>

    <!-- 9. SPARK ML & WHY AUC-ROC -->
    <section class="card" id="ml">
      <div class="eyebrow">Section 9 · ml_model.py &amp; Evaluation</div>
      <h2>Spark ML &amp; Why We Use <code>AUC-ROC</code></h2>
      ${biBoxes(
        "<strong>Goal of our ML Model:</strong> Build an early-warning risk classifier predicting <code>is_high_carbon</code> (<em>high</em> or <em>very high</em>) from region, hour, weekend flag, and non-fossil energy shares (excluding <code>intensity_forecast</code>, <code>gas_pct</code>, and <code>coal_pct</code>). We compare <strong>Logistic Regression vs Random Forest</strong> on an 80/20 split and save the winner for live scoring inside <code>streaming.py</code>.",
        "<strong>الهدف من الـ ML Model:</strong> نعمل نظام إنذار مبكّر يتوقع هل القراءة <code>is_high_carbon</code> ولا لأ باستخدام المنطقة والساعة والـ weekend ومصادر الطاقة غير الأحفورية (من غير <code>intensity_forecast</code> و <code>gas_pct</code> و <code>coal_pct</code>). بنقارن بين <strong>Logistic Regression</strong> و <strong>Random Forest</strong> ونحفظ الفايز عشان يشتغل لايف جوه <code>streaming.py</code>."
      )}

      <div class="callout">
        ${showEn() ? `<div><strong>Why <code>AUC-ROC</code> instead of <code>Accuracy</code>?</strong> Because our classes are imbalanced (~<strong>30%</strong> high-carbon vs ~<strong>70%</strong> normal). A lazy model that always answers "not risky" would still score <strong>70% Accuracy</strong> while catching zero real alerts! <strong>AUC-ROC</strong> (0.5 = random coin flip, 1.0 = perfect) measures whether the model genuinely ranks risky readings higher than clean ones across <em>every</em> possible alert threshold — not just 0.5.</div>` : ""}
        ${showAr() ? `<div class="lang-ar ${showEn() ? "mt-2" : ""}"><strong>ليه اخترنا <code>AUC-ROC</code> بدل <code>Accuracy</code>؟</strong> لأن الداتا بتاعتنا مش متوازنة (حوالي <strong>30%</strong> خطر قصاد <strong>70%</strong> عادي). لو عملنا موديل كسول بيقول "مفيش خطر" على طول هيجيب <strong>70% Accuracy</strong> مع إنه ممسكش ولا حالة خطر! لكن <strong>AUC-ROC</strong> (من 0.5 تخمين عشوائي لحد 1.0 مثالي) بتقيس هل الموديل بيعرف يفرّق فعلاً ويدي القراءة الخطرة رقم خطر أعلى من النضيفة عند <em>كل</em> حدود الإنذار الممكنة، مش عند 0.5 بس.</div>` : ""}
      </div>

      <div class="chart-panel">
        <div class="bar-row"><span><strong>LR (30-day run)</strong></span><div class="bar-track"><div class="bar-fill" style="width:99.88%;background:var(--success)"></div></div><span class="bar-val">0.9988</span></div>
        <div class="bar-row"><span>RF (30-day run)</span><div class="bar-track"><div class="bar-fill" style="width:99.22%;background:var(--purple)"></div></div><span class="bar-val">0.9922</span></div>
        <div class="bar-row"><span><strong>LR (7-day sample)</strong></span><div class="bar-track"><div class="bar-fill" style="width:99.74%;background:var(--primary)"></div></div><span class="bar-val">0.9974</span></div>
        <div class="bar-row"><span>RF (7-day sample)</span><div class="bar-track"><div class="bar-fill" style="width:99.64%;background:var(--teal)"></div></div><span class="bar-val">0.9964</span></div>
      </div>

      <div class="callout bad">
        ${showEn() ? `<div><strong>Honest Note on High AUC (~0.998):</strong> Even after dropping <code>gas_pct</code>, <code>coal_pct</code>, and <code>intensity_forecast</code>, all electricity fuel shares sum to ~100%. So knowing clean/other sources still nearly determines the remaining fossil share!</div>` : ""}
        ${showAr() ? `<div class="lang-ar ${showEn() ? "mt-1" : ""}"><strong>ملاحظة أمينة عن الـ AUC العالية (~0.998):</strong> حتى بعد ما شلنا الغاز والفحم و <code>intensity_forecast</code>، مجموع نسب الوقود كلها = ~100%، فمعرفة باقي المصادر لسه بتلمّح تقريبًا لنسبة الوقود الأحفوري الباقية.</div>` : ""}
      </div>
    </section>

    <!-- 10. STREAMING -->
    <section class="card" id="streaming">
      <div class="eyebrow">Section 10 · streaming.py</div>
      <h2>Structured Streaming: Live Alerts &amp; 1-Hour Windows</h2>
      ${biBoxes(
        "Usage: Acts like a live security guard. Reads incoming JSONL files <strong>2 per batch</strong> (<code>maxFilesPerTrigger=2</code>), attaches each region's historical <code>p95</code> limit via a fast <code>broadcast join</code>, scores live with the saved ML model, flags alerts (<code>is_ml_alert OR is_p95_spike</code>), and builds 1-hour windows using a <strong>30-minute watermark</strong> and separate <strong>checkpoints</strong>.",
        "الاستخدام: عامل زي حارس أمن لايف. بيقرا ملفات الـ JSONL <strong>اتنين في كل دفعة</strong>، يربط حد الـ <code>p95</code> التاريخي بـ <code>broadcast join</code> سريع، يطبّق الموديل المتدرّب لايف، يطلّع تنبيهات لأي خطر، ويعمل ملخص كل ساعة بـ <strong>watermark نص ساعة</strong> وملفات <strong>checkpoints</strong> منفصلة."
      )}
      <div class="chart-panel">
        <div class="eyebrow">1-Hour Windows · Evening Alert Surge (3 → 16 / hr)</div>
        ${G.streamWindows.map((w) => `
          <div class="bar-row">
            <span class="bar-name" style="font-family:monospace">${esc(w.win)}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${(w.alerts / 18) * 100}%;background:${w.alerts >= 12 ? "var(--error)" : w.alerts >= 8 ? "var(--warning)" : "var(--primary)"}"></div></div>
            <span class="bar-val">${w.alerts}/${w.events}</span>
          </div>
        `).join("")}
      </div>
      <div class="alert-cards">
        ${G.alerts.map((a) => `
          <div class="alert-card ${a.spike ? "spike" : ""}">
            <div class="alert-card-top">
              <span>${esc(a.region)}</span>
              <code>${esc(a.time)}</code>
            </div>
            <div class="alert-card-meta">
              <span>Val: <strong>${esc(a.val)}</strong></span>
              <span>P95: ${esc(a.p95)}</span>
              <span>${esc(a.trigger)}</span>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="table-wrap desktop-table">
        <table>
          <thead><tr><th>Time</th><th>Region</th><th class="num">Value</th><th class="num">Batch P95</th><th>Trigger</th></tr></thead>
          <tbody>
            ${G.alerts.map((a) => `
              <tr class="${a.spike ? "spike" : ""}">
                <td><code>${esc(a.time)}</code></td>
                <td>${esc(a.region)}</td>
                <td class="num">${esc(a.val)}</td>
                <td class="num">${esc(a.p95)}</td>
                <td>${esc(a.trigger)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>

    <!-- 11. AIRFLOW & GANTT -->
    <section class="card" id="airflow">
      <div class="eyebrow">Section 11 · dags/pipeline_dag.py</div>
      <h2>Apache Airflow &amp; Verified 30-Day Gantt Timeline</h2>
      ${biBoxes(
        "Usage: Automates everything on a <code>@daily</code> schedule (<code>start_date=2026-12-19</code>, <code>catchup=False</code>, <code>max_active_runs=1</code>, <code>retries=1</code>). Below is the verified 30-day / 24-hour run completing all 5 tasks green in <strong>2 min 58 sec (177.7s)</strong>.",
        "الاستخدام: بيشغّل كل حاجة أوتوماتيك يوميًا (<code>@daily</code>) من غير تشغيلات قديمة أو تداخل (<code>max_active_runs=1</code> ومع <code>retries=1</code>). ده توقيت تشغيلة الـ 30 يوم الحقيقية: الـ 5 مهام خلصوا أخضر في <strong>دقيقتين و58 ثانية (177.7 ثانية)</strong>."
      )}
      <div class="chart-panel">
        ${G.gantt.map((t) => `
          <div class="gantt-row">
            <span class="bar-name" style="font-family:monospace">${esc(t.name)}</span>
            <div class="gantt-track"><div class="gantt-bar" style="left:${(t.start / 180) * 100}%;width:${Math.max(3, (t.dur / 180) * 100)}%;background:${t.color}"></div></div>
            <span class="bar-val">${t.dur.toFixed(1)}s</span>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- 12. SPARK UI & DEMO CHEAT SHEET -->
    <section class="card" id="demo">
      <div class="eyebrow">Section 12 · Spark UI &amp; TA Demo</div>
      <h2>Spark UI Tabs &amp; Presentation Checklist</h2>
      ${biBoxes(
        "Open <strong><code>http://localhost:8080</code></strong> for Airflow (<code>admin / admin</code>), <strong><code>http://localhost:18080</code></strong> for Spark History Server (saved runs), and <strong><code>http://localhost:4040</code></strong> while running <code>streaming.py --live</code>.",
        "افتح <strong><code>http://localhost:8080</code></strong> لـ Airflow (<code>admin / admin</code>)، و <strong><code>http://localhost:18080</code></strong> لـ Spark History Server (التشغيلات المحفوظة)، و <strong><code>http://localhost:4040</code></strong> وقت ما تشغّل <code>streaming.py --live</code>."
      )}
      <div class="item-grid cols-2">
        ${G.sparkTabs.map((t) => `
          <div class="item">
            <div class="item-head"><span class="item-title">${esc(t.title)}</span><span class="badge">Spark UI</span></div>
            ${itemTextBi(esc(t.en), esc(t.ar))}
          </div>
        `).join("")}
      </div>
      <div class="chart-panel" id="checklist-panel"></div>
    </section>
  `;

  renderFlow();
  renderRegionChart();
  renderHourlyChart();
  renderFuelPanel();
  renderChecklist();
}

function renderFlow() {
  const keys = Object.keys(G.stages);
  document.getElementById("flow-grid").innerHTML = keys.map((k) => {
    const s = G.stages[k];
    return `<button type="button" class="flow-node ${k === activeStage ? "active" : ""}" onclick="selectStage('${k}')">
      <div class="flow-step">${esc(s.step)}</div>
      <div class="flow-name">${esc(s.name)}</div>
      <div class="flow-tag">${esc(s.tag)}</div>
    </button>`;
  }).join("");
  const cur = G.stages[activeStage];
  document.getElementById("flow-detail").innerHTML = biBoxes(
    `<strong>${esc(cur.name)}:</strong> ${esc(cur.en)}`,
    `<strong>${esc(cur.name)}:</strong> ${esc(cur.ar)}`
  );
}

function selectStage(k) {
  activeStage = k;
  renderFlow();
}

function onRegionSearch(val) {
  regionQuery = val;
  renderRegionChart();
}

function setRegionMetric(m) {
  regionMetric = m;
  renderAll();
}

function renderRegionChart() {
  const el = document.getElementById("region-chart");
  if (!el) return;
  const maxVal = (regionMetric === "ren" || regionMetric === "high") ? 100 : (regionMetric === "p95" ? 400 : 350);
  const unit = (regionMetric === "ren" || regionMetric === "high") ? "%" : "";
  const q = regionQuery.trim().toLowerCase();
  const list = [...G.regions].filter((r) => r.name.toLowerCase().includes(q)).sort((a, b) => b[regionMetric] - a[regionMetric]);
  el.innerHTML = list.length
    ? list.map((r) => {
        const v = r[regionMetric];
        const color = (regionMetric === "avg" || regionMetric === "p95")
          ? (v >= 200 ? "var(--error)" : v >= 100 ? "var(--warning)" : "var(--success)")
          : (regionMetric === "ren" ? "var(--success)" : "var(--warning)");
        return `<div class="bar-row">
          <span class="bar-name">${esc(r.name)}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${(v / maxVal) * 100}%;background:${color}"></div></div>
          <span class="bar-val">${v}${unit}</span>
        </div>`;
      }).join("")
    : `<div style="text-align:center;color:var(--muted);padding:1rem;font-size:0.86rem;">No matching region.</div>`;
}

function setHourlyMetric(m) {
  hourlyMetric = m;
  renderAll();
}

function renderHourlyChart() {
  const el = document.getElementById("hourly-panel");
  if (!el) return;
  const s = G.hourly[hourlyMetric];
  const w = 520, h = 195, padL = 42, padR = 14, padT = 16, padB = 26;
  const x = (i) => padL + (i / 23) * (w - padL - padR);
  const y = (v) => padT + (1 - (v - s.min) / (s.max - s.min)) * (h - padT - padB);
  const pts = s.data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${x(0).toFixed(1)},${h - padB} ${pts} ${x(23).toFixed(1)},${h - padB}`;
  const ticks = [0, 0.33, 0.66, 1].map((f) => +(s.min + f * (s.max - s.min)).toFixed(hourlyMetric === "solar" ? 1 : 0));
  el.innerHTML = `
    <div class="eyebrow">${esc(s.label)}</div>
    <div class="svg-wrap">
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;">
        ${ticks.map((t) => `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="var(--border)" stroke-dasharray="3,3"/><text x="${padL - 6}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="var(--muted)">${t}${s.unit}</text>`).join("")}
        <polygon points="${area}" fill="${s.color}" fill-opacity="0.16" />
        <polyline fill="none" stroke="${s.color}" stroke-width="2.5" points="${pts}" />
        ${[0, 3, 6, 9, 12, 15, 16, 19, 23].map((i) => `<text x="${x(i)}" y="${h - 6}" text-anchor="middle" font-size="12" fill="var(--muted)">${String(i).padStart(2, "0")}h</text>`).join("")}
      </svg>
    </div>`;
}

function renderFuelPanel() {
  const el = document.getElementById("fuel-panel");
  if (!el) return;
  el.innerHTML = `
    <div class="eyebrow">Q3 · Renewable % (green) vs Fossil % (red)</div>
    ${G.fuelImpact.map((f) => `
      <div style="margin-top:0.45rem;font-size:0.8rem;">
        <div style="display:flex;justify-content:space-between;"><strong>${esc(f.label)} (${f.rows})</strong><span style="font-family:monospace;color:var(--muted)">${f.avg} gCO₂</span></div>
        <div class="fuel-bars">
          <div class="fuel-bar-item"><div class="bar-track"><div class="bar-fill" style="width:${f.ren}%;background:var(--success)"></div></div><span class="bar-val">${f.ren}%</span></div>
          <div class="fuel-bar-item"><div class="bar-track"><div class="bar-fill" style="width:${f.fossil}%;background:var(--error)"></div></div><span class="bar-val">${f.fossil}%</span></div>
        </div>
      </div>
    `).join("")}`;
}

function renderChecklist() {
  const el = document.getElementById("checklist-panel");
  if (!el) return;
  const saved = JSON.parse(localStorage.getItem("pg_checks") || "{}");
  el.innerHTML = `
    <div class="eyebrow">Interactive Demo Checklist</div>
    ${G.checklist.map((item, i) => `
      <label class="check-item">
        <input type="checkbox" ${saved[i] ? "checked" : ""} onchange="toggleCheck(${i}, this.checked)" />
        <span class="${saved[i] ? "check-done" : ""}">
          ${showEn() ? `<div>${esc(item.en)}</div>` : ""}
          ${showAr() ? `<div class="lang-ar" style="color:var(--muted);font-size:0.86rem;">${esc(item.ar)}</div>` : ""}
        </span>
      </label>
    `).join("")}`;
}

function toggleCheck(i, val) {
  const saved = JSON.parse(localStorage.getItem("pg_checks") || "{}");
  saved[i] = val;
  localStorage.setItem("pg_checks", JSON.stringify(saved));
  renderChecklist();
}

window.addEventListener("scroll", () => {
  const btn = document.getElementById("top-btn");
  if (btn) btn.classList.toggle("hidden", window.scrollY < 320);
}, { passive: true });

applyTheme();
setLang(currentLang);
