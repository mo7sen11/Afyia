/* ==========================================================
   Content pages: Home, About, Library, Diseases, First aid,
   Elderly care, Contact
   ========================================================== */
(function () {
  "use strict";
  const { $, $$, esc, t, L, ico, store, routes, actions, forms } = App;
  const C = window.SITE_CONFIG;

  const CAT_ICON = { all: "fa-border-all", chronic: "fa-heart-pulse", nutrition: "fa-apple-whole", recovery: "fa-hospital-user", prevention: "fa-shield-heart", homecare: "fa-house-medical", saved: "fa-bookmark" };
  const bookmarks = () => store.get("bookmarks", []);

  /* ---------- reusable: article card ---------- */
  function articleCard(a, instant) {
    const saved = bookmarks().includes(a.id);
    return `<article class="card article-card reveal${instant ? ' in' : ''}">
      <a class="ac-link" href="#/library/${a.id}" aria-label="${esc(L(a.title))}"></a>
      <div class="ac-top"><span class="ac-ic">${ico(a.icon)}</span>
        <button class="bm ${saved ? "on" : ""}" data-act="bookmark" data-id="${a.id}" aria-pressed="${saved}" aria-label="${t("save")}">${ico("fa-bookmark")}</button></div>
      <span class="chip sm">${t("cat_" + a.cat)}</span>
      <h3>${esc(L(a.title))}</h3>
      <p class="muted">${esc(L(a.summary))}</p>
      <div class="ac-foot"><span>${ico("fa-clock")} ${a.min} ${t("min_read")}</span><span class="more">${t("read_more")} ${ico("fa-arrow-" + (App.state.lang === "ar" ? "left" : "right"))}</span></div>
    </article>`;
  }

  actions.bookmark = (el) => {
    const id = el.dataset.id; let b = bookmarks();
    if (b.includes(id)) b = b.filter((x) => x !== id); else b.push(id);
    store.set("bookmarks", b);
    const on = b.includes(id);
    $$(`[data-act="bookmark"][data-id="${id}"]`).forEach((x) => { x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    App.toast(on ? t("bm_added") : t("bm_removed"));
    if (libState.cat === "saved") drawLibrary();
  };

  /* =========================== HOME =========================== */
  const FEATS = [
    ["library", "fa-book-medical"], ["diseases", "fa-stethoscope"], ["firstaid", "fa-kit-medical"], ["elderly", "fa-person-cane"],
    ["meds", "fa-pills"], ["tracker", "fa-chart-line"], ["ask", "fa-user-nurse"], ["reports", "fa-file-medical"]
  ];
  let tipIdx = Math.floor(Date.now() / 864e5) % window.TIPS.length;

  function bmiInfo(h, w) {
    if (!(h >= 90 && h <= 250 && w >= 20 && w <= 350)) return null;
    const v = w / Math.pow(h / 100, 2);
    let k = "bmi_normal", c = "ok";
    if (v < 18.5) { k = "bmi_under"; c = "warn"; } else if (v < 25) { k = "bmi_normal"; c = "ok"; } else if (v < 30) { k = "bmi_over"; c = "warn"; } else { k = "bmi_obese"; c = "danger"; }
    const pos = Math.max(0, Math.min(100, ((v - 15) / (40 - 15)) * 100));
    return { v: v.toFixed(1), k, c, pos };
  }
  App.bmiInfo = bmiInfo;

  routes.home = {
    title: () => t("nav_home"),
    render() {
      const p = store.get("profile", {});
      const featured = window.ARTICLES.slice(0, 3);
      return `
      <section class="hero">
        <div class="container hero-in">
          <div class="hero-txt reveal">
            <span class="chip">${ico("fa-shield-heart")} ${t("hero_badge")}</span>
            <h1>${t("hero_title")}</h1>
            <p class="lead">${t("hero_sub")}</p>
            <div class="hero-cta">
              <a class="btn btn-primary" href="#/library">${ico("fa-book-medical")} ${t("hero_cta1")}</a>
              <a class="btn btn-ghost" href="#/tracker">${ico("fa-chart-line")} ${t("hero_cta2")}</a>
            </div>
            <ul class="hero-points">
              <li>${ico("fa-circle-check")} ${t("hp1")}</li><li>${ico("fa-circle-check")} ${t("hp2")}</li><li>${ico("fa-circle-check")} ${t("hp3")}</li>
            </ul>
          </div>
          <div class="hero-vis reveal" aria-hidden="true">
            <div class="vis-card">
              <div class="vis-row"><span class="vis-ic">${ico("fa-heart-pulse")}</span><div><small>${t("vis_hr")}</small><b>72 <em>bpm</em></b></div></div>
              <svg class="ecg" viewBox="0 0 300 80" preserveAspectRatio="none"><path d="M0 40 H60 L72 40 L82 12 L94 68 L104 40 H150 L160 40 L170 22 L180 52 L190 40 H300"/></svg>
              <div class="vis-row"><span class="vis-ic b">${ico("fa-droplet")}</span><div><small>${t("vis_bp")}</small><b>118/76 <em>mmHg</em></b></div></div>
            </div>
            <div class="vis-float f1">${ico("fa-pills")} ${t("vis_med")}</div>
            <div class="vis-float f2">${ico("fa-bell")} 08:00</div>
          </div>
        </div>
      </section>

      <section class="section"><div class="container">
        <div class="sec-head reveal"><h2>${t("home_services")}</h2><p class="muted">${t("home_services_sub")}</p></div>
        <div class="grid feats">${FEATS.map(([id, ic]) => `<a class="card feat reveal" href="#/${id}"><span class="feat-ic">${ico(ic)}</span><h3>${t("nav_" + id)}</h3><p class="muted">${t("feat_" + id)}</p></a>`).join("")}</div>
      </div></section>

      <section class="section alt"><div class="container two-col">
        <div class="card tip-card reveal">
          <span class="chip">${ico("fa-lightbulb")} ${t("tip_day")}</span>
          <p class="tip-text" id="tip-text" aria-live="polite">${esc(L(window.TIPS[tipIdx]))}</p>
          <button class="btn btn-ghost sm" data-act="next-tip">${ico("fa-rotate")} ${t("tip_next")}</button>
        </div>
        <div class="card bmi reveal">
          <h3>${ico("fa-weight-scale")} ${t("bmi_title")}</h3>
          <p class="muted small">${t("bmi_sub")}</p>
          <div class="row2">
            <label>${t("height_cm")}<input id="bmi-h" type="number" inputmode="decimal" min="90" max="250" step="0.1" placeholder="170" value="${esc(p.height || "")}"></label>
            <label>${t("weight_kg")}<input id="bmi-w" type="number" inputmode="decimal" min="20" max="350" step="0.1" placeholder="70" value="${esc(p.weight || "")}"></label>
          </div>
          <div id="bmi-out" aria-live="polite"></div>
        </div>
      </div></section>

      <section class="section"><div class="container">
        <div class="sec-head reveal"><h2>${t("home_featured")}</h2><a class="link" href="#/library">${t("view_all")} ${ico("fa-arrow-" + (App.state.lang === "ar" ? "left" : "right"))}</a></div>
        <div class="grid cards">${featured.map((a) => articleCard(a)).join("")}</div>
      </div></section>

      <section class="section"><div class="container">
        <div class="emerg-strip reveal">
          <div>${ico("fa-triangle-exclamation")}<h3>${t("strip_title")}</h3><p>${t("strip_text")}</p></div>
          <a class="btn btn-light" href="tel:${C.emergency[0].num}">${ico("fa-phone")} <span dir="ltr">${C.emergency[0].num}</span></a>
        </div>
      </div></section>`;
    },
    mount() {
      const h = $("#bmi-h"), w = $("#bmi-w");
      const upd = () => {
        const r = bmiInfo(parseFloat(h.value), parseFloat(w.value));
        $("#bmi-out").innerHTML = r ? `<div class="bmi-res ${r.c}"><b>${r.v}</b><span>${t(r.k)}</span></div>
          <div class="gauge"><span class="g-mark" style="inset-inline-start:${r.pos}%"></span></div>
          <div class="g-scale"><span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span></div>
          <p class="muted small">${t("bmi_note")}</p>` : `<p class="muted small">${t("bmi_hint")}</p>`;
      };
      h.addEventListener("input", upd); w.addEventListener("input", upd); upd();
    }
  };
  actions["next-tip"] = () => { tipIdx = (tipIdx + 1) % window.TIPS.length; $("#tip-text").textContent = L(window.TIPS[tipIdx]); };

  /* =========================== ABOUT =========================== */
  routes.about = {
    title: () => t("nav_about"),
    render() {
      const steps = [1, 2, 3, 4, 5].map((i) => `<li class="reveal"><span class="num">${i}</span><p>${t("how" + i)}</p></li>`).join("");
      const vals = [["fa-book-open-reader", "val1"], ["fa-user-shield", "val2"], ["fa-universal-access", "val3"], ["fa-user-doctor", "val4"]];
      return `${App.pageHead("fa-circle-info", "nav_about", "about_sub")}
      <section class="section"><div class="container narrow">
        <div class="card prose reveal"><h2>${t("about_h1")}</h2><p>${t("about_p1")}</p><h3>${t("about_h2")}</h3>${App.list(t("about_goals").split("|"))}</div>
        <div class="grid feats vals">${vals.map(([ic, k]) => `<div class="card feat reveal"><span class="feat-ic">${ico(ic)}</span><h3>${t(k)}</h3><p class="muted">${t(k + "d")}</p></div>`).join("")}</div>
        <h2 class="reveal">${t("about_how")}</h2>
        <ol class="steps-list">${steps}</ol>
        <div class="callout warn reveal">${ico("fa-triangle-exclamation")}<div><b>${t("safety_title")}</b>${App.list(t("safety_list").split("|"))}</div></div>
      </div></section>`;
    }
  };

  /* =========================== LIBRARY =========================== */
  const libState = { q: "", cat: "all" };
  const CATS = ["all", "chronic", "nutrition", "recovery", "prevention", "homecare", "saved"];

  function drawLibrary() {
    const q = libState.q.trim().toLowerCase();
    const b = bookmarks();
    const list = window.ARTICLES.filter((a) => {
      if (libState.cat === "saved" && !b.includes(a.id)) return false;
      if (libState.cat !== "all" && libState.cat !== "saved" && a.cat !== libState.cat) return false;
      if (!q) return true;
      const hay = (a.title.ar + a.title.en + a.summary.ar + a.summary.en + a.body.map((x) => (x.ar && x.ar.join ? x.ar.join(" ") + x.en.join(" ") : x.ar + x.en)).join(" ")).toLowerCase();
      return hay.includes(q);
    });
    $("#lib-grid").innerHTML = list.length ? list.map((a) => articleCard(a, true)).join("") : App.empty("fa-magnifying-glass", libState.cat === "saved" ? "no_saved" : "no_results");
    $("#lib-count").textContent = `${list.length} ${t("articles")}`;
  }

  routes.library = {
    title: (arg) => { const a = window.ARTICLES.find((x) => x.id === arg); return a ? L(a.title) : t("nav_library"); },
    render(arg) {
      if (arg) return renderArticle(arg);
      return `${App.pageHead("fa-book-medical", "nav_library", "lib_sub")}
      <section class="section"><div class="container">
        <div class="toolbar">
          <label class="search">${ico("fa-magnifying-glass")}<input id="lib-q" type="search" placeholder="${t("search_articles")}" value="${esc(libState.q)}" aria-label="${t("search_articles")}"></label>
          <span id="lib-count" class="muted small"></span>
        </div>
        <div class="chips" role="group" aria-label="${t("categories")}">${CATS.map((c) => `<button class="chip btn-chip ${libState.cat === c ? "on" : ""}" data-act="lib-cat" data-cat="${c}">${ico(CAT_ICON[c])} ${t("cat_" + c)}</button>`).join("")}</div>
        <div class="grid cards" id="lib-grid"></div>
        <p class="muted small center">${t("lib_note")}</p>
      </div></section>`;
    },
    mount(arg) {
      if (arg) return mountArticle(arg);
      drawLibrary();
      $("#lib-q").addEventListener("input", (e) => { libState.q = e.target.value; drawLibrary(); });
    }
  };
  actions["lib-cat"] = (el) => {
    libState.cat = el.dataset.cat;
    $$("[data-act='lib-cat']").forEach((b) => b.classList.toggle("on", b === el));
    drawLibrary();
  };

  /* ----- article view ----- */
  function blockHtml(b) {
    const x = L(b);
    switch (b.type) {
      case "h": return `<h2>${esc(x)}</h2>`;
      case "p": return `<p>${esc(x)}</p>`;
      case "ul": return `<ul class="ticks">${x.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
      case "warn": return `<div class="callout danger">${ico("fa-triangle-exclamation")}<p>${esc(x)}</p></div>`;
      case "tip": return `<div class="callout ok">${ico("fa-lightbulb")}<p>${esc(x)}</p></div>`;
    }
    return "";
  }
  function renderArticle(id) {
    const i = window.ARTICLES.findIndex((a) => a.id === id);
    if (i < 0) return `<section class="section"><div class="container">${App.empty("fa-circle-question", "not_found")}<p class="center"><a class="btn btn-primary" href="#/library">${t("nav_library")}</a></p></div></section>`;
    const a = window.ARTICLES[i], prev = window.ARTICLES[i - 1], next = window.ARTICLES[i + 1];
    const saved = bookmarks().includes(id);
    const rel = window.ARTICLES.filter((x) => x.cat === a.cat && x.id !== id).slice(0, 2);
    const ar = App.state.lang === "ar";
    return `<div class="read-progress" id="read-progress"></div>
    <section class="section"><div class="container article">
      <a class="link back" href="#/library">${ico("fa-arrow-" + (ar ? "right" : "left"))} ${t("back_library")}</a>
      <header class="a-head reveal">
        <span class="chip">${t("cat_" + a.cat)}</span>
        <h1>${esc(L(a.title))}</h1>
        <p class="lead">${esc(L(a.summary))}</p>
        <div class="a-meta"><span>${ico("fa-clock")} ${a.min} ${t("min_read")}</span>
          <span class="a-actions">
            <button class="btn btn-ghost sm" data-act="listen" id="listen-btn">${ico("fa-volume-high")} <span>${t("listen")}</span></button>
            <button class="btn btn-ghost sm bm-btn ${saved ? "on" : ""}" data-act="bookmark" data-id="${id}" aria-pressed="${saved}">${ico("fa-bookmark")} ${t("save")}</button>
            <button class="btn btn-ghost sm" data-act="print">${ico("fa-print")} ${t("print")}</button>
          </span></div>
      </header>
      <div class="a-body card" id="a-body" data-id="${id}">${a.body.map(blockHtml).join("")}</div>
      ${App.sourcesHtml(a.sources)}
      ${App.disclaimerBox()}
      <nav class="a-nav">${prev ? `<a class="card" href="#/library/${prev.id}"><small>${ico("fa-arrow-" + (ar ? "right" : "left"))} ${t("prev")}</small><b>${esc(L(prev.title))}</b></a>` : "<span></span>"}${next ? `<a class="card next" href="#/library/${next.id}"><small>${t("next")} ${ico("fa-arrow-" + (ar ? "left" : "right"))}</small><b>${esc(L(next.title))}</b></a>` : "<span></span>"}</nav>
      ${rel.length ? `<h3>${t("related")}</h3><div class="grid cards">${rel.map((a) => articleCard(a)).join("")}</div>` : ""}
    </div></section>`;
  }
  function mountArticle() {
    const bar = $("#read-progress");
    const onScroll = () => {
      const el = $("#a-body"); if (!el) return;
      const r = el.getBoundingClientRect(), total = r.height - window.innerHeight * 0.6;
      const pct = Math.max(0, Math.min(1, (-r.top + 80) / Math.max(total, 1)));
      bar.style.width = pct * 100 + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    App.addCleanup(() => { window.removeEventListener("scroll", onScroll); if (window.speechSynthesis) speechSynthesis.cancel(); });
  }
  actions.print = () => window.print();
  actions.listen = (el) => {
    if (!("speechSynthesis" in window)) { App.toast(t("no_speech"), "warn"); return; }
    const ss = window.speechSynthesis;
    if (ss.speaking) { ss.cancel(); el.querySelector("span").textContent = t("listen"); return; }
    const txt = $("#a-body").innerText;
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = App.state.lang === "ar" ? "ar-SA" : "en-US"; u.rate = 0.95;
    u.onend = u.onerror = () => { const s = el.querySelector("span"); if (s) s.textContent = t("listen"); };
    el.querySelector("span").textContent = t("stop");
    ss.speak(u);
  };

  /* =========================== DISEASES =========================== */
  routes.diseases = {
    title: () => t("nav_diseases"),
    render() {
      const cards = window.DISEASES.map((d) => {
        const hay = (d.name.ar + d.name.en + d.overview.ar + d.overview.en + d.symptoms.ar.join(" ") + d.symptoms.en.join(" ")).toLowerCase();
        return `<details class="card dis reveal" data-hay="${esc(hay)}" id="dis-${d.id}">
          <summary><span class="dis-ic">${ico(d.icon)}</span><span class="dis-t"><b>${esc(L(d.name))}</b><small class="muted">${esc(L(d.overview).slice(0, 90))}…</small></span>${ico("fa-chevron-down", "chev")}</summary>
          <div class="dis-body">
            <p>${esc(L(d.overview))}</p>
            <div class="dis-grid">
              <div><h4>${ico("fa-notes-medical")} ${t("d_symptoms")}</h4>${App.list(L(d.symptoms))}</div>
              <div><h4>${ico("fa-triangle-exclamation")} ${t("d_risk")}</h4>${App.list(L(d.risk))}</div>
              <div><h4>${ico("fa-shield-heart")} ${t("d_prevention")}</h4>${App.list(L(d.prevention))}</div>
            </div>
            <div class="callout danger">${ico("fa-user-doctor")}<div><b>${t("d_seek")}</b>${App.list(L(d.seek))}</div></div>
          </div></details>`;
      }).join("");
      return `${App.pageHead("fa-stethoscope", "nav_diseases", "dis_sub")}
      <section class="section"><div class="container narrow">
        <label class="search big">${ico("fa-magnifying-glass")}<input id="dis-q" type="search" placeholder="${t("search_diseases")}" aria-label="${t("search_diseases")}"></label>
        <div id="dis-list" class="stack">${cards}</div>
        <div id="dis-empty" hidden>${App.empty("fa-magnifying-glass", "no_results")}</div>
        <div class="stack-sp">${App.sourcesHtml(["WHO", "CDC", "NHS", "AHA", "ADA"])}${App.disclaimerBox()}</div>
      </div></section>`;
    },
    mount() {
      const open = (location.hash.split("#")[2] || "");
      $("#dis-q").addEventListener("input", (e) => {
        const q = e.target.value.trim().toLowerCase(); let n = 0;
        $$("#dis-list .dis").forEach((c) => { const show = !q || c.dataset.hay.includes(q); c.hidden = !show; if (show) n++; });
        $("#dis-empty").hidden = n > 0;
      });
      $$("#dis-list .dis").forEach((c) => c.classList.add("in"));
      if (open && $("#dis-" + open)) $("#dis-" + open).open = true;
    }
  };

  /* =========================== FIRST AID =========================== */
  let metro = null;
  function stopMetro() { if (metro) { clearInterval(metro.t); try { metro.ctx.close(); } catch (e) {} metro = null; } const b = $("#metro-btn"); if (b) { b.classList.remove("on"); b.querySelector("span").textContent = t("metro_start"); } const p = $("#metro-pulse"); if (p) p.classList.remove("beat"); }
  actions.metro = () => {
    if (metro) { stopMetro(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    let ctx = null; try { ctx = AC ? new AC() : null; } catch (e) {}
    const beat = () => {
      const p = $("#metro-pulse"); if (p) { p.classList.remove("beat"); void p.offsetWidth; p.classList.add("beat"); }
      if (ctx) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.06); }
    };
    metro = { ctx, t: setInterval(beat, 60000 / 110) }; beat();
    const b = $("#metro-btn"); b.classList.add("on"); b.querySelector("span").textContent = t("metro_stop");
  };

  routes.firstaid = {
    title: () => t("nav_firstaid"),
    render() {
      const cards = window.FIRSTAID.map((f) => `<details class="card aid ${f.urgent ? "urgent" : ""} reveal" id="aid-${f.id}">
        <summary><span class="dis-ic ${f.urgent ? "red" : ""}">${ico(f.icon)}</span><span class="dis-t"><b>${esc(L(f.title))}</b><small class="muted">${esc(L(f.when))}</small></span>${f.urgent ? `<span class="chip red sm">${t("call_first")}</span>` : ""}${ico("fa-chevron-down", "chev")}</summary>
        <div class="dis-body">
          ${f.urgent ? `<div class="callout danger">${ico("fa-phone-volume")}<p>${t("aid_urgent")}</p></div>` : ""}
          <h4>${ico("fa-list-ol")} ${t("aid_steps")}</h4>
          <ol class="steps">${L(f.steps).map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
          ${f.callExtra ? `<div class="callout warn">${ico("fa-phone")}<p>${esc(L(f.callExtra))}</p></div>` : ""}
          <h4 class="red-t">${ico("fa-ban")} ${t("aid_dont")}</h4>${App.list(L(f.dont))}
          ${f.tool === "cpr" ? `<div class="metro"><div id="metro-pulse" class="pulse">${ico("fa-heart")}</div><div><b>${t("metro_title")}</b><p class="muted small">${t("metro_sub")}</p><button class="btn btn-danger sm" id="metro-btn" data-act="metro">${ico("fa-play")} <span>${t("metro_start")}</span></button></div></div>` : ""}
        </div></details>`).join("");
      return `${App.pageHead("fa-kit-medical", "nav_firstaid", "aid_sub")}
      <section class="section"><div class="container narrow">
        <div class="emerg-strip reveal"><div>${ico("fa-phone-volume")}<h3>${t("aid_call_title")}</h3><p>${t("aid_call_text")}</p></div>
          <div class="sos-btns">${C.emergency.map((e) => `<a class="btn btn-light" href="tel:${e.num}">${ico("fa-phone")} ${L(e)} <b dir="ltr">${e.num}</b></a>`).join("")}</div></div>
        <div class="stack">${cards}</div>
        <div class="stack-sp">${App.sourcesHtml(["RC", "NHS", "AHA", "WHO"])}${App.disclaimerBox("aid_disclaimer")}</div>
      </div></section>`;
    },
    mount() {
      $$(".aid").forEach((c) => c.classList.add("in"));
      const open = (location.hash.split("#")[2] || "");
      if (open && $("#aid-" + open)) $("#aid-" + open).open = true;
      App.addCleanup(stopMetro);
    }
  };

  /* =========================== ELDERLY CARE =========================== */
  let eldTab = "falls";
  routes.elderly = {
    title: () => t("nav_elderly"),
    render() {
      const tabs = window.ELDERLY.map((e) => `<button role="tab" class="tab ${eldTab === e.id ? "on" : ""}" aria-selected="${eldTab === e.id}" data-act="eld-tab" data-id="${e.id}">${ico(e.icon)} <span>${esc(L(e.title))}</span></button>`).join("");
      return `${App.pageHead("fa-person-cane", "nav_elderly", "eld_sub")}
      <section class="section"><div class="container">
        <div class="tabs" role="tablist" aria-label="${t("nav_elderly")}">${tabs}</div>
        <div id="eld-panel" class="card eld-panel" role="tabpanel"></div>
        <div class="card checklist reveal" id="home-check"></div>
        <div class="stack-sp">${App.sourcesHtml(["WHO", "CDC", "NHS"])}${App.disclaimerBox()}</div>
      </div></section>`;
    },
    mount() { drawEld(); drawChecklist(); }
  };
  function drawEld() {
    const e = window.ELDERLY.find((x) => x.id === eldTab);
    $("#eld-panel").innerHTML = `<h2>${ico(e.icon)} ${esc(L(e.title))}</h2><p class="lead">${esc(L(e.intro))}</p>${App.list(L(e.tips))}`;
  }
  actions["eld-tab"] = (el) => { eldTab = el.dataset.id; $$("[data-act='eld-tab']").forEach((b) => { const on = b === el; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); }); drawEld(); };
  function drawChecklist() {
    const done = store.get("checklist", []);
    const n = window.HOME_CHECKLIST.length, pct = Math.round((done.length / n) * 100);
    $("#home-check").innerHTML = `<h2>${ico("fa-house-circle-check")} ${t("chk_title")}</h2><p class="muted">${t("chk_sub")}</p>
      <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>
      <p class="small"><b>${done.length}/${n}</b> — ${pct === 100 ? t("chk_done") : t("chk_left")}</p>
      <ul class="check-list">${window.HOME_CHECKLIST.map((c, i) => `<li><label class="check"><input type="checkbox" data-act="chk" data-i="${i}" ${done.includes(i) ? "checked" : ""}><span>${esc(L(c))}</span></label></li>`).join("")}</ul>
      <button class="link-btn" data-act="chk-reset">${t("chk_reset")}</button>`;
  }
  actions.chk = (el) => {
    let done = store.get("checklist", []); const i = +el.dataset.i;
    done = el.checked ? [...new Set([...done, i])] : done.filter((x) => x !== i);
    store.set("checklist", done); drawChecklist();
  };
  actions["chk-reset"] = () => { store.set("checklist", []); drawChecklist(); };

  /* =========================== CONTACT =========================== */
  routes.contact = {
    title: () => t("nav_contact"),
    render() {
      const c = C.contact;
      return `${App.pageHead("fa-envelope", "nav_contact", "contact_sub")}
      <section class="section"><div class="container two-col top">
        <div class="stack">
          <div class="card info-card reveal">${ico("fa-envelope")}<div><small>${t("email")}</small><a href="mailto:${esc(c.email)}" dir="ltr">${esc(c.email)}</a></div></div>
          <div class="card info-card reveal">${ico("fa-phone")}<div><small>${t("phone")}</small><a href="tel:${esc(c.phone.replace(/\s/g, ""))}" dir="ltr">${esc(c.phone)}</a></div></div>
          <div class="card info-card reveal">${ico("fa-location-dot")}<div><small>${t("address")}</small><span>${esc(L(c.address))}</span><br><a class="small" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address.en)}">${t("open_map")}</a></div></div>
          <div class="card info-card reveal">${ico("fa-clock")}<div><small>${t("hours")}</small><span>${esc(L(c.hours))}</span></div></div>
          <div class="callout danger">${ico("fa-phone-volume")}<p>${t("contact_urgent")}</p></div>
        </div>
        <form class="card form reveal" data-form="contact">
          <h2>${t("send_msg")}</h2>
          <label>${t("f_name")}<input name="name" required maxlength="80" autocomplete="name"></label>
          <label>${t("f_email")}<input name="email" type="email" required maxlength="120" autocomplete="email" dir="ltr"></label>
          <label>${t("f_subject")}<input name="subject" required maxlength="120"></label>
          <label>${t("f_message")}<textarea name="message" rows="5" required maxlength="2000"></textarea></label>
          <p class="muted small">${t("privacy_form")}</p>
          <button class="btn btn-primary" type="submit">${ico("fa-paper-plane")} ${t("send")}</button>
        </form>
      </div></section>`;
    }
  };
  App.sendForm = async (kind, data) => {
    if (C.formEndpoint) {
      try {
        const r = await fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ kind, ...data }) });
        return r.ok ? "sent" : "error";
      } catch (e) { return "error"; }
    }
    return "local";
  };
  forms.contact = async (f) => {
    const d = Object.fromEntries(new FormData(f));
    const res = await App.sendForm("contact", d);
    if (res === "sent") { App.toast(t("sent_ok")); f.reset(); return; }
    if (res === "error") { App.toast(t("sent_err"), "warn"); return; }
    window.location.href = `mailto:${C.contact.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + "\n\n— " + d.name + " (" + d.email + ")")}`;
    App.toast(t("mailto_opened")); f.reset();
  };
})();
