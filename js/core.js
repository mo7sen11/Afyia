/* ==========================================================
   Core: utilities, state, i18n, theme, shell, router
   ========================================================== */
(function () {
  "use strict";
  const App = (window.App = { routes: {}, actions: {}, forms: {}, cleanups: [] });
  const C = window.SITE_CONFIG;

  /* ---------- helpers ---------- */
  App.$ = (s, r = document) => r.querySelector(s);
  App.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  App.esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  App.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  App.pad = (n) => String(n).padStart(2, "0");
  App.todayKey = (d = new Date()) => `${d.getFullYear()}-${App.pad(d.getMonth() + 1)}-${App.pad(d.getDate())}`;
  App.nowLocalInput = () => {
    const d = new Date();
    return `${App.todayKey(d)}T${App.pad(d.getHours())}:${App.pad(d.getMinutes())}`;
  };
  App.store = {
    get(k, d) { try { const v = localStorage.getItem("afiya_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("afiya_" + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    remove(k) { try { localStorage.removeItem("afiya_" + k); } catch (e) {} },
    keys() { try { return Object.keys(localStorage).filter((k) => k.startsWith("afiya_")).map((k) => k.slice(6)); } catch (e) { return []; } }
  };

  const prefersDark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  App.state = {
    lang: App.store.get("lang", (navigator.language || "en").toLowerCase().startsWith("ar") ? "ar" : "en"),
    theme: App.store.get("theme", prefersDark ? "dark" : "light"),
    fs: App.store.get("fs", 0)
  };

  App.t = (k) => { const d = window.I18N[App.state.lang]; return d && d[k] != null ? d[k] : window.I18N.en[k] != null ? window.I18N.en[k] : k; };
  App.L = (o) => (!o ? "" : o[App.state.lang] != null ? o[App.state.lang] : o.en);
  App.ico = (c, extra = "") => `<i class="fa-solid ${c} ${extra}" aria-hidden="true"></i>`;
  App.locale = () => (App.state.lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB");
  App.fmtDate = (v, time) => {
    const d = new Date(v);
    if (isNaN(d)) return "";
    return d.toLocaleString(App.locale(), time ? { dateStyle: "medium", timeStyle: "short" } : { dateStyle: "medium" });
  };

  App.toast = (msg, type = "ok") => {
    const box = App.$("#toasts");
    const el = document.createElement("div");
    el.className = "toast " + type;
    el.setAttribute("role", type === "warn" ? "alert" : "status");
    el.innerHTML = `<span>${App.esc(msg)}</span>`;
    box.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => { el.classList.remove("show"); setTimeout(() => el.remove(), 300); }, type === "warn" ? 9000 : 4200);
  };

  App.download = (name, text, mime) => {
    const blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };

  /* ---------- theme / language / font size ---------- */
  App.applyPrefs = () => {
    const h = document.documentElement;
    h.lang = App.state.lang;
    h.dir = App.state.lang === "ar" ? "rtl" : "ltr";
    h.dataset.theme = App.state.theme;
    h.style.fontSize = ["100%", "112.5%", "125%"][App.state.fs] || "100%";
    const m = App.$('meta[name="theme-color"]');
    if (m) m.content = App.state.theme === "dark" ? "#0c1716" : "#0e9488";
  };

  /* ---------- shell ---------- */
  const NAV = [
    { id: "home" }, { id: "library" }, { id: "diseases" }, { id: "firstaid" }, { id: "mental" }, { id: "elderly" },
    { group: "tools", icon: "fa-toolbox", items: ["meds", "tracker", "reports", "ask", "profile"] },
    { id: "about" }, { id: "contact" }
  ];
  const ICONS = {
    home: "fa-house", library: "fa-book-medical", diseases: "fa-stethoscope", firstaid: "fa-kit-medical", mental: "fa-brain", elderly: "fa-person-cane",
    meds: "fa-pills", tracker: "fa-chart-line", reports: "fa-file-medical", ask: "fa-user-nurse", profile: "fa-id-card", about: "fa-circle-info", contact: "fa-envelope"
  };
  App.ICONS = ICONS;
  const navLink = (id) => `<a class="nav-link" data-route="${id}" href="#/${id}">${App.ico(ICONS[id])}<span>${App.t("nav_" + id)}</span></a>`;

  function renderHeader() {
    const s = App.state;
    const nav = NAV.map((n) => {
      if (n.group) {
        return `<div class="dd" data-group="${n.group}">
          <button class="nav-link dd-btn" data-act="dd" aria-haspopup="true" aria-expanded="false">${App.ico(n.icon)}<span>${App.t("nav_" + n.group)}</span>${App.ico("fa-chevron-down", "chev")}</button>
          <div class="dd-menu"><span class="dd-label">${App.t("nav_" + n.group)}</span>${n.items.map(navLink).join("")}</div></div>`;
      }
      return navLink(n.id);
    }).join("");
    App.$("#site-header").innerHTML = `
      <div class="container header-in">
        <a class="brand" href="#/home" aria-label="${App.esc(App.L(C.brand))}">
          <span class="logo">${App.ico("fa-heart-pulse")}</span>
          <span class="brand-t"><b>${App.L(C.brand)}</b><small>${App.L(C.tagline)}</small></span>
        </a>
        <nav class="nav" id="nav" aria-label="${App.t("nav_label")}">${nav}
          <div class="nav-extra">
            <button class="nav-pill" data-act="lang">${App.ico("fa-language")}<span>${App.t("lang_name")}</span></button>
            <button class="nav-pill" data-act="theme">${App.ico(s.theme === "dark" ? "fa-sun" : "fa-moon")}<span>${App.t(s.theme === "dark" ? "mode_light" : "mode_dark")}</span></button>
            <button class="nav-pill" data-act="font">${App.ico("fa-text-height")}<span>${App.t("text_size")}</span><b>A${["", "+", "++"][s.fs]}</b></button>
          </div>
        </nav>
        <div class="tools">
          <button class="icon-btn desk-only" data-act="lang" title="${App.t("switch_lang")}" aria-label="${App.t("switch_lang")}"><b>${s.lang === "ar" ? "EN" : "ع"}</b></button>
          <button class="icon-btn desk-only" data-act="theme" title="${App.t("toggle_theme")}" aria-label="${App.t("toggle_theme")}">${App.ico(s.theme === "dark" ? "fa-sun" : "fa-moon")}</button>
          <button class="icon-btn desk-only" data-act="font" title="${App.t("text_size")}" aria-label="${App.t("text_size")}"><span class="fs-ic">A<small>${["", "+", "++"][s.fs]}</small></span></button>
          <button class="icon-btn burger" data-act="menu" aria-label="${App.t("menu")}" aria-expanded="${document.body.classList.contains("menu-open")}">${App.ico(document.body.classList.contains("menu-open") ? "fa-xmark" : "fa-bars")}</button>
        </div>
      </div>`;
  }

  function renderFooter() {
    const ct = C.contact;
    App.$("#site-footer").innerHTML = `
      <div class="container foot-grid">
        <div>
          <div class="brand foot-brand"><span class="logo">${App.ico("fa-heart-pulse")}</span><span class="brand-t"><b>${App.L(C.brand)}</b><small>${App.L(C.tagline)}</small></span></div>
          <p class="muted">${App.t("foot_about")}</p>
        </div>
        <div>
          <h4>${App.t("foot_links")}</h4>
          <ul class="foot-links">${["library", "diseases", "firstaid", "elderly", "meds", "tracker", "ask", "contact"].map((i) => `<li><a href="#/${i}">${App.t("nav_" + i)}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4>${App.t("emergency")}</h4>
          <ul class="foot-links">${C.emergency.map((e) => `<li><a href="tel:${e.num}">${App.ico("fa-phone")} ${App.L(e)} — <b dir="ltr">${e.num}</b></a></li>`).join("")}</ul>
          <p class="muted small">${App.ico("fa-envelope")} <span dir="ltr">${App.esc(ct.email)}</span></p>
        </div>
      </div>
      <div class="container foot-disc"><p>${App.ico("fa-triangle-exclamation")} ${App.t("disclaimer")}</p></div>
      <div class="container foot-copy"><span>© ${new Date().getFullYear()} ${App.L(C.brand)} — ${App.t("rights")}</span><button class="link-btn" data-act="reset-data">${App.t("clear_data")}</button></div>`;
  }

  function renderNotice() {
    const box = App.$("#notice");
    if (App.store.get("notice_ok", false)) { box.innerHTML = ""; return; }
    box.innerHTML = `<div class="container notice-in">${App.ico("fa-circle-info")}<p>${App.t("notice")}</p><button class="icon-btn sm" data-act="notice-ok" aria-label="${App.t("close")}">${App.ico("fa-xmark")}</button></div>`;
  }

  App.renderShell = () => { renderHeader(); renderFooter(); renderNotice(); markNav(); };

  function markNav() {
    const cur = parseHash().name;
    App.$$(".nav-link[data-route]").forEach((a) => {
      const on = a.dataset.route === cur;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    App.$$(".dd").forEach((d) => d.classList.toggle("has-active", !!d.querySelector(".nav-link.active")));
  }

  /* ---------- router ---------- */
  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "").split("#")[0];
    const [name, arg] = raw.split("/");
    return { name: App.routes[name] ? name : "home", arg: arg ? decodeURIComponent(arg) : undefined };
  }
  App.go = (path) => { location.hash = "#/" + path; };
  App.addCleanup = (fn) => App.cleanups.push(fn);

  let lastRoute = "";
  App.render = (keepScroll) => {
    const { name, arg } = parseHash();
    const r = App.routes[name];
    const y = window.scrollY;
    App.cleanups.splice(0).forEach((fn) => { try { fn(); } catch (e) {} });
    const main = App.$("#main");
    main.innerHTML = r.render(arg) || "";
    if (r.mount) r.mount(arg);
    markNav();
    document.title = (r.title ? r.title(arg) + " | " : "") + App.L(C.brand) + " — " + App.L(C.tagline);
    if (keepScroll) window.scrollTo(0, y);
    else if (lastRoute !== name + "/" + (arg || "")) { window.scrollTo(0, 0); }
    lastRoute = name + "/" + (arg || "");
    observeReveal();
    if (!keepScroll) {
      document.body.classList.remove("menu-open");
      const b = App.$('[data-act="menu"]'); if (b) { b.setAttribute("aria-expanded", "false"); b.innerHTML = App.ico("fa-bars"); }
    }
  };

  function observeReveal() {
    const els = App.$$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- global actions ---------- */
  Object.assign(App.actions, {
    lang() { App.state.lang = App.state.lang === "ar" ? "en" : "ar"; App.store.set("lang", App.state.lang); App.applyPrefs(); App.renderShell(); App.render(true); },
    theme() { App.state.theme = App.state.theme === "dark" ? "light" : "dark"; App.store.set("theme", App.state.theme); App.applyPrefs(); App.renderShell(); },
    font() { App.state.fs = (App.state.fs + 1) % 3; App.store.set("fs", App.state.fs); App.applyPrefs(); App.renderShell(); },
    menu(el) { const open = document.body.classList.toggle("menu-open"); el.setAttribute("aria-expanded", open); el.innerHTML = App.ico(open ? "fa-xmark" : "fa-bars"); },
    dd(el) {
      const p = el.closest(".dd"); const open = !p.classList.contains("open");
      App.$$(".dd.open").forEach((d) => { d.classList.remove("open"); d.querySelector(".dd-btn").setAttribute("aria-expanded", "false"); });
      if (open) { p.classList.add("open"); el.setAttribute("aria-expanded", "true"); }
    },
    "notice-ok"() { App.store.set("notice_ok", true); renderNotice(); },
    top() { window.scrollTo({ top: 0, behavior: "smooth" }); },
    "reset-data"() {
      if (!confirm(App.t("confirm_clear"))) return;
      App.store.keys().filter((k) => !["lang", "theme", "fs"].includes(k)).forEach((k) => App.store.remove(k));
      App.toast(App.t("data_cleared")); App.render(true);
    }
  });

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (el && App.actions[el.dataset.act]) {
      if (el.tagName === "A") e.preventDefault();
      App.actions[el.dataset.act](el, e);
      return;
    }
    if (!e.target.closest(".dd") || e.target.closest(".nav-link[data-route]")) App.$$(".dd.open").forEach((d) => { d.classList.remove("open"); const b = d.querySelector(".dd-btn"); if (b) b.setAttribute("aria-expanded", "false"); });
    if (e.target.closest(".nav-link[data-route]") || e.target.closest(".brand")) document.body.classList.remove("menu-open");
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("form[data-form]");
    if (!f) return;
    e.preventDefault();
    if (App.forms[f.dataset.form]) App.forms[f.dataset.form](f, e);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { document.body.classList.remove("menu-open"); App.$$(".dd.open").forEach((d) => d.classList.remove("open")); }
  });
  window.addEventListener("hashchange", () => App.render());
  window.addEventListener("scroll", () => {
    const b = App.$("#to-top"); if (b) b.classList.toggle("show", window.scrollY > 600);
    const h = App.$("#site-header"); if (h) h.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  /* ---------- shared UI helpers ---------- */
  App.pageHead = (icon, titleKey, subKey, extra = "") =>
    `<section class="page-head"><div class="container"><div class="ph-in reveal"><span class="ph-ic">${App.ico(icon)}</span><div><h1>${App.t(titleKey)}</h1><p>${App.t(subKey)}</p></div></div>${extra}</div></section>`;
  App.disclaimerBox = (key = "disclaimer_short") => `<div class="callout info">${App.ico("fa-circle-info")}<p>${App.t(key)}</p></div>`;
  App.list = (arr) => `<ul class="ticks">${arr.map((i) => `<li>${App.esc(i)}</li>`).join("")}</ul>`;
  App.empty = (icon, key) => `<div class="empty">${App.ico(icon)}<p>${App.t(key)}</p></div>`;
  App.sourcesHtml = (ids) => `<p class="sources small muted">${App.ico("fa-book-open")} ${App.t("sources")}: ${ids.map((id) => { const s = window.SOURCES[id]; return `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a>`; }).join(" · ")}</p>`;

  /* ---------- boot ---------- */
  App.boot = () => {
    App.applyPrefs();
    App.renderShell();
    App.render();
  };
})();
