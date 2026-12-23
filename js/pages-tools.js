/* ==========================================================
   Interactive tools: Medication reminder, Health tracker,
   Nursing visit reports, Ask a nurse, Patient profile
   All data is saved in the browser (localStorage) on this device.
   ========================================================== */
(function () {
  "use strict";
  const { $, $$, esc, t, L, ico, store, routes, actions, forms, pad, uid } = App;
  const C = window.SITE_CONFIG;
  const rnd = (a, b) => Math.round(a + Math.random() * (b - a));
  const curRoute = () => location.hash.replace(/^#\/?/, "").split("/")[0].split("#")[0];

  /* ===================== MEDICATION REMINDER ===================== */
  const meds = () => store.get("meds", []);
  const taken = () => store.get("taken", {});
  const DAY_ORDER = () => (App.state.lang === "ar" ? [6, 0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6, 0]);
  const nowHM = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };

  function todayItems() {
    const dow = new Date().getDay(), tk = taken()[App.todayKey()] || {};
    const items = [];
    meds().forEach((m) => {
      if (!m.days || m.days.includes(dow)) m.times.forEach((tm) => { const k = m.id + "|" + tm; items.push({ m, tm, k, done: !!tk[k] }); });
    });
    return items.sort((a, b) => a.tm.localeCompare(b.tm));
  }
  const timeRow = (v = "08:00") => `<div class="time-row"><input type="time" name="time" required value="${v}" dir="ltr"><button type="button" class="icon-btn sm" data-act="rm-time" aria-label="${t("remove")}">${ico("fa-xmark")}</button></div>`;

  routes.meds = {
    title: () => t("nav_meds"),
    render() {
      const notifOk = "Notification" in window;
      return `${App.pageHead("fa-pills", "nav_meds", "meds_sub")}
      <section class="section"><div class="container two-col top">
        <div class="stack">
          <div class="card reveal"><div class="card-h"><h2>${ico("fa-calendar-day")} ${t("meds_today")}</h2><span class="muted small" id="med-date"></span></div>
            <div id="med-today"></div></div>
          <div class="card reveal"><h2>${ico("fa-prescription-bottle-medical")} ${t("meds_all")}</h2><div id="med-all"></div></div>
          ${notifOk ? `<div class="callout info"><span>${ico("fa-bell")}</span><div><p>${t("notif_text")}</p><button class="btn btn-ghost sm" data-act="notif">${ico("fa-bell")} ${t("notif_enable")}</button></div></div>` : ""}
        </div>
        <form class="card form reveal" data-form="med">
          <h2>${ico("fa-circle-plus")} ${t("add_med")}</h2>
          <label>${t("med_name")}<input name="name" required maxlength="80" placeholder="${t("med_name_ph")}"></label>
          <label>${t("med_dose")}<input name="dose" required maxlength="80" placeholder="${t("med_dose_ph")}"></label>
          <fieldset><legend>${t("med_times")}</legend><div id="time-list">${timeRow()}</div>
            <button type="button" class="btn btn-ghost sm" data-act="add-time">${ico("fa-plus")} ${t("add_time")}</button></fieldset>
          <fieldset><legend>${t("med_days")}</legend><div class="days">${DAY_ORDER().map((d) => `<label class="day"><input type="checkbox" name="day" value="${d}" checked><span>${t("day_" + d)}</span></label>`).join("")}</div></fieldset>
          <label>${t("med_notes")}<input name="notes" maxlength="160" placeholder="${t("med_notes_ph")}"></label>
          <button class="btn btn-primary" type="submit">${ico("fa-floppy-disk")} ${t("save_med")}</button>
          <p class="muted small">${ico("fa-circle-info")} ${t("meds_disclaimer")}</p>
        </form>
      </div></section>`;
    },
    mount() { drawMeds(); }
  };

  function drawMeds() {
    if (!$("#med-today")) return;
    $("#med-date").textContent = App.fmtDate(new Date());
    const items = todayItems(), hm = nowHM();
    const doneN = items.filter((i) => i.done).length;
    const pct = items.length ? Math.round((doneN / items.length) * 100) : 0;
    $("#med-today").innerHTML = items.length ? `
      <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>
      <p class="small"><b>${doneN}/${items.length}</b> ${t("doses_taken")}</p>
      <ul class="dose-list">${items.map((i) => {
        const st = i.done ? "done" : i.tm < hm ? "late" : "soon";
        return `<li class="dose ${st}"><span class="dose-time" dir="ltr">${i.tm}</span>
          <span class="dose-info"><b>${esc(i.m.name)}</b><small class="muted">${esc(i.m.dose)}${i.m.notes ? " · " + esc(i.m.notes) : ""}</small></span>
          <span class="chip sm st-${st}">${t("st_" + st)}</span>
          <button class="btn ${i.done ? "btn-ghost" : "btn-primary"} sm" data-act="dose" data-k="${esc(i.k)}">${i.done ? ico("fa-rotate-left") + " " + t("undo") : ico("fa-check") + " " + t("mark_taken")}</button></li>`;
      }).join("")}</ul>` : App.empty("fa-pills", "no_doses");
    const all = meds();
    $("#med-all").innerHTML = all.length ? `<ul class="med-all">${all.map((m) => `<li><div><b>${esc(m.name)}</b> <span class="muted">— ${esc(m.dose)}</span><br>
      <small class="muted"><span dir="ltr">${m.times.join(" · ")}</span> · ${m.days.length === 7 ? t("every_day") : m.days.map((d) => t("day_" + d)).join("، ")}</small></div>
      <button class="icon-btn sm danger" data-act="del-med" data-id="${m.id}" aria-label="${t("delete")}">${ico("fa-trash")}</button></li>`).join("")}</ul>` : `<p class="muted">${t("no_meds")}</p>`;
  }
  actions["add-time"] = () => { $("#time-list").insertAdjacentHTML("beforeend", timeRow("12:00")); };
  actions["rm-time"] = (el) => { if ($$("#time-list .time-row").length > 1) el.closest(".time-row").remove(); };
  actions.dose = (el) => {
    const all = taken(), key = App.todayKey(); all[key] = all[key] || {};
    if (all[key][el.dataset.k]) delete all[key][el.dataset.k]; else all[key][el.dataset.k] = true;
    // keep only the last 60 days
    Object.keys(all).sort().slice(0, -60).forEach((k) => delete all[k]);
    store.set("taken", all); drawMeds();
  };
  actions["del-med"] = (el) => { if (!confirm(t("confirm_delete"))) return; store.set("meds", meds().filter((m) => m.id !== el.dataset.id)); drawMeds(); };
  actions.notif = async () => {
    try { const p = await Notification.requestPermission(); App.toast(p === "granted" ? t("notif_on") : t("notif_off"), p === "granted" ? "ok" : "warn"); } catch (e) {}
  };
  forms.med = (f) => {
    const d = new FormData(f);
    const times = [...new Set(d.getAll("time").filter(Boolean))].sort();
    const days = d.getAll("day").map(Number);
    if (!times.length || !days.length) { App.toast(t("pick_time_day"), "warn"); return; }
    const list = meds();
    list.push({ id: uid(), name: d.get("name").trim(), dose: d.get("dose").trim(), times, days, notes: (d.get("notes") || "").trim() });
    store.set("meds", list);
    f.reset(); $("#time-list").innerHTML = timeRow();
    App.toast(t("med_saved")); drawMeds();
  };

  /* reminder engine — runs while the site is open */
  const notified = new Set();
  function beep() {
    try { const AC = window.AudioContext || window.webkitAudioContext; const c = new AC(); const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 784; g.gain.value = 0.12; o.connect(g); g.connect(c.destination); o.start(); setTimeout(() => { o.stop(); c.close(); }, 350); } catch (e) {}
  }
  function tick() {
    const hm = nowHM(), day = App.todayKey();
    todayItems().forEach((it) => {
      if (it.done || it.tm !== hm) return;
      const nk = day + it.k; if (notified.has(nk)) return; notified.add(nk);
      const msg = `${t("time_for")}: ${it.m.name} — ${it.m.dose}`;
      App.toast("💊 " + msg, "warn"); beep();
      if ("Notification" in window && Notification.permission === "granted") { try { new Notification(App.L(C.brand), { body: msg }); } catch (e) {} }
    });
    if (curRoute() === "meds") drawMeds();
  }
  setInterval(tick, 20000);

  /* ===================== HEALTH TRACKER ===================== */
  const TYPES = {
    bp: { icon: "fa-heart-pulse", unit: "mmHg" },
    glucose: { icon: "fa-droplet", unit: "mg/dL" },
    temp: { icon: "fa-temperature-half", unit: "°C" },
    weight: { icon: "fa-weight-scale", unit: "kg" }
  };
  const trk = { type: "bp", range: 30 };
  const readings = () => store.get("readings", []);

  function statusOf(r) {
    if (r.type === "bp") {
      const s = r.a, d = r.b;
      if (s < 90 || d < 60) return ["warn", "bp_low"];
      if (s >= 180 || d >= 120) return ["danger", "bp_crisis"];
      if (s >= 140 || d >= 90) return ["danger", "bp_high2"];
      if (s >= 130 || d >= 80) return ["warn", "bp_high1"];
      if (s >= 120) return ["info", "bp_elevated"];
      return ["ok", "bp_normal"];
    }
    if (r.type === "glucose") {
      const v = r.a, c = r.ctx || "random";
      if (v < 54) return ["danger", "glu_vlow"];
      if (v < 70) return ["warn", "glu_low"];
      if (c === "fasting") return v < 100 ? ["ok", "glu_ok"] : v < 126 ? ["warn", "glu_above"] : ["danger", "glu_high"];
      return v < 140 ? ["ok", "glu_ok"] : v < 200 ? ["warn", "glu_above"] : ["danger", "glu_high"];
    }
    if (r.type === "temp") {
      const v = r.a;
      if (v >= 38) return ["danger", "temp_fever"];
      if (v >= 37.3) return ["warn", "temp_mild"];
      if (v < 35.5) return ["danger", "temp_low"];
      if (v < 36) return ["warn", "temp_low"];
      return ["ok", "temp_ok"];
    }
    return null;
  }
  const valText = (r) => (r.type === "bp" ? `${r.a}/${r.b}${r.p ? " · " + r.p + " " + t("bpm") : ""}` : `${r.a}`);

  function fieldsFor(type) {
    const ph = (x) => `placeholder="${x}"`;
    if (type === "bp") return `<div class="row3"><label>${t("sys")}<input name="a" type="number" inputmode="numeric" min="50" max="260" required ${ph(120)}></label>
      <label>${t("dia")}<input name="b" type="number" inputmode="numeric" min="30" max="160" required ${ph(80)}></label>
      <label>${t("pulse")}<input name="p" type="number" inputmode="numeric" min="30" max="220" ${ph(72)}></label></div>`;
    if (type === "glucose") return `<div class="row2"><label>${t("glucose")} (mg/dL)<input name="a" type="number" inputmode="numeric" min="20" max="700" required ${ph(95)}></label>
      <label>${t("ctx")}<select name="ctx">${["fasting", "after_meal", "random", "bedtime"].map((c) => `<option value="${c}">${t("ctx_" + c)}</option>`).join("")}</select></label></div>`;
    if (type === "temp") return `<label>${t("temp")} (°C)<input name="a" type="number" inputmode="decimal" step="0.1" min="30" max="43" required ${ph("36.8")}></label>`;
    return `<label>${t("weight")} (kg)<input name="a" type="number" inputmode="decimal" step="0.1" min="20" max="350" required ${ph("70")}></label>`;
  }

  routes.tracker = {
    title: () => t("nav_tracker"),
    render() {
      return `${App.pageHead("fa-chart-line", "nav_tracker", "trk_sub")}
      <section class="section"><div class="container">
        <div class="tabs" role="tablist">${Object.keys(TYPES).map((k) => `<button role="tab" class="tab ${trk.type === k ? "on" : ""}" aria-selected="${trk.type === k}" data-act="trk-type" data-type="${k}">${ico(TYPES[k].icon)} <span>${t("m_" + k)}</span></button>`).join("")}</div>
        <div class="two-col top">
          <form class="card form" data-form="reading" id="trk-form"></form>
          <div class="card" id="trk-stats"></div>
        </div>
        <div class="card"><div class="card-h"><h2 id="trk-title"></h2>
          <div class="chips">${[7, 30, 90, 0].map((r) => `<button class="chip btn-chip sm ${trk.range === r ? "on" : ""}" data-act="trk-range" data-r="${r}">${r ? r + " " + t("days") : t("all_time")}</button>`).join("")}</div></div>
          <div id="trk-chart" class="chart" dir="ltr"></div></div>
        <div class="card"><div class="card-h"><h2>${ico("fa-table")} ${t("history")}</h2>
          <div class="btns"><button class="btn btn-ghost sm" data-act="trk-csv">${ico("fa-file-csv")} ${t("export_csv")}</button><button class="btn btn-ghost sm" data-act="print">${ico("fa-print")} ${t("print")}</button></div></div>
          <div id="trk-table"></div></div>
        <div id="trk-demo"></div>
        ${App.disclaimerBox("trk_disclaimer")}
      </div></section>`;
    },
    mount() { drawTracker(); }
  };

  function drawTracker() {
    const type = trk.type, all = readings().filter((r) => r.type === type).sort((a, b) => new Date(a.ts) - new Date(b.ts));
    const from = trk.range ? Date.now() - trk.range * 864e5 : 0;
    const list = all.filter((r) => new Date(r.ts).getTime() >= from);
    $("#trk-form").innerHTML = `<h2>${ico("fa-circle-plus")} ${t("add_reading")}: ${t("m_" + type)}</h2>
      <label>${t("when")}<input type="datetime-local" name="ts" required value="${App.nowLocalInput()}" max="${App.nowLocalInput()}" dir="ltr"></label>
      ${fieldsFor(type)}
      <label>${t("note")}<input name="note" maxlength="120" placeholder="${t("note_ph")}"></label>
      <button class="btn btn-primary" type="submit">${ico("fa-floppy-disk")} ${t("save_reading")}</button>`;
    $("#trk-title").innerHTML = `${ico(TYPES[type].icon)} ${t("m_" + type)} <small class="muted">(${TYPES[type].unit})</small>`;

    // stats
    const last = all[all.length - 1];
    const nums = list.map((r) => r.a), nums2 = list.map((r) => r.b);
    const avg = (a) => (a.reduce((x, y) => x + y, 0) / a.length);
    const f1 = (n) => (type === "temp" || type === "weight" ? n.toFixed(1) : Math.round(n));
    let stats = "";
    if (last) {
      const st = statusOf(last);
      const p = store.get("profile", {});
      const bmi = type === "weight" && p.height ? App.bmiInfo(parseFloat(p.height), last.a) : null;
      const prev = all[all.length - 2];
      const delta = type === "weight" && prev ? (last.a - prev.a) : null;
      stats = `<h2>${ico("fa-gauge-high")} ${t("summary")}</h2>
        <div class="stat-main"><span class="muted small">${t("latest")} · ${App.fmtDate(last.ts, true)}</span><b dir="ltr">${valText(last)}</b>
          ${st ? `<span class="badge ${st[0]}">${t(st[1])}</span>` : ""}
          ${delta != null ? `<span class="muted small">${delta > 0 ? "▲" : delta < 0 ? "▼" : "•"} ${Math.abs(delta).toFixed(1)} kg</span>` : ""}
          ${bmi ? `<span class="muted small">BMI ${bmi.v} — ${t(bmi.k)}</span>` : ""}</div>
        ${list.length ? `<div class="stat-grid"><div><small>${t("average")}</small><b dir="ltr">${type === "bp" ? f1(avg(nums)) + "/" + f1(avg(nums2)) : f1(avg(nums))}</b></div>
          <div><small>${t("lowest")}</small><b dir="ltr">${f1(Math.min(...nums))}${type === "bp" ? "/" + f1(Math.min(...nums2)) : ""}</b></div>
          <div><small>${t("highest")}</small><b dir="ltr">${f1(Math.max(...nums))}${type === "bp" ? "/" + f1(Math.max(...nums2)) : ""}</b></div>
          <div><small>${t("count")}</small><b>${list.length}</b></div></div>` : ""}
        ${st && st[0] === "danger" ? `<div class="callout danger">${ico("fa-triangle-exclamation")}<p>${t("trk_danger")}</p></div>` : ""}`;
    } else stats = `<h2>${ico("fa-gauge-high")} ${t("summary")}</h2>${App.empty("fa-chart-line", "no_readings")}`;
    $("#trk-stats").innerHTML = stats;

    // chart
    const series = [{ name: type === "bp" ? t("sys") : t("m_" + type), cls: "s1", data: list.map((r) => ({ x: new Date(r.ts).getTime(), y: r.a, label: valText(r) })) }];
    if (type === "bp") series.push({ name: t("dia"), cls: "s2", data: list.map((r) => ({ x: new Date(r.ts).getTime(), y: r.b, label: valText(r) })) });
    $("#trk-chart").innerHTML = list.length ? chartSvg(series, type === "temp" ? [36.1, 37.2] : null) + `<div class="legend">${series.map((s) => `<span><i class="dot ${s.cls}"></i>${esc(s.name)}</span>`).join("")}${type === "temp" ? `<span><i class="dot band"></i>${t("typical_range")}</span>` : ""}</div>` : App.empty("fa-chart-line", "no_readings");

    // table
    const rows = list.slice().reverse().slice(0, 40);
    $("#trk-table").innerHTML = rows.length ? `<div class="table-wrap"><table><thead><tr><th>${t("when")}</th><th>${t("value")}</th>${type === "glucose" ? `<th>${t("ctx")}</th>` : ""}<th>${t("status")}</th><th>${t("note")}</th><th></th></tr></thead><tbody>${rows.map((r) => {
      const st = statusOf(r);
      return `<tr><td>${App.fmtDate(r.ts, true)}</td><td dir="ltr"><b>${valText(r)}</b></td>${type === "glucose" ? `<td>${t("ctx_" + (r.ctx || "random"))}</td>` : ""}<td>${st ? `<span class="badge ${st[0]}">${t(st[1])}</span>` : "—"}</td><td>${esc(r.note || "")}</td>
        <td><button class="icon-btn sm danger" data-act="del-reading" data-id="${r.id}" aria-label="${t("delete")}">${ico("fa-trash")}</button></td></tr>`;
    }).join("")}</tbody></table></div>${type === "glucose" ? `<p class="muted small">${t("glu_note")}</p>` : ""}` : App.empty("fa-table", "no_readings");

    // demo data
    const hasDemo = readings().some((r) => r.demo);
    $("#trk-demo").innerHTML = hasDemo ? `<p class="center"><button class="link-btn" data-act="demo-off">${t("demo_off")}</button></p>` : !readings().length ? `<p class="center"><button class="btn btn-ghost" data-act="demo-on">${ico("fa-wand-magic-sparkles")} ${t("demo_on")}</button></p>` : "";
  }

  function chartSvg(series, band) {
    const W = 640, H = 260, pl = 46, pr = 16, pt = 16, pb = 34;
    const pts = series.flatMap((s) => s.data);
    let xmin = Math.min(...pts.map((p) => p.x)), xmax = Math.max(...pts.map((p) => p.x));
    if (xmin === xmax) { xmin -= 864e5; xmax += 864e5; }
    let ymin = Math.min(...pts.map((p) => p.y)), ymax = Math.max(...pts.map((p) => p.y));
    if (band) { ymin = Math.min(ymin, band[0]); ymax = Math.max(ymax, band[1]); }
    const padY = (ymax - ymin) * 0.18 || 2; ymin -= padY; ymax += padY;
    const X = (x) => pl + ((x - xmin) / (xmax - xmin)) * (W - pl - pr);
    const Y = (y) => pt + (1 - (y - ymin) / (ymax - ymin)) * (H - pt - pb);
    const dec = ymax - ymin < 8 ? 1 : 0;
    let g = "";
    for (let i = 0; i <= 4; i++) {
      const v = ymin + ((ymax - ymin) * i) / 4, y = Y(v);
      g += `<line class="gl" x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}"/><text class="ax" x="${pl - 8}" y="${y + 4}" text-anchor="end">${v.toFixed(dec)}</text>`;
    }
    const bandEl = band ? `<rect class="band" x="${pl}" width="${W - pl - pr}" y="${Y(band[1])}" height="${Y(band[0]) - Y(band[1])}"/>` : "";
    const sh = (v) => new Date(v).toLocaleDateString(App.locale(), { day: "numeric", month: "short" });
    const lines = series.map((s) => {
      const d = s.data.map((p, i) => `${i ? "L" : "M"}${X(p.x).toFixed(1)} ${Y(p.y).toFixed(1)}`).join(" ");
      return `<path class="ln ${s.cls}" d="${d}"/>` + s.data.map((p) => `<circle class="pt ${s.cls}" cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="4"><title>${esc(p.label)} — ${App.fmtDate(p.x, true)}</title></circle>`).join("");
    }).join("");
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t("chart_label")}">${g}${bandEl}${lines}
      <text class="ax" x="${pl}" y="${H - 8}" text-anchor="start">${sh(xmin)}</text><text class="ax" x="${W - pr}" y="${H - 8}" text-anchor="end">${sh(xmax)}</text></svg>`;
  }

  actions["trk-type"] = (el) => { trk.type = el.dataset.type; $$("[data-act='trk-type']").forEach((b) => { const on = b === el; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); }); drawTracker(); };
  actions["trk-range"] = (el) => { trk.range = +el.dataset.r; $$("[data-act='trk-range']").forEach((b) => b.classList.toggle("on", b === el)); drawTracker(); };
  actions["del-reading"] = (el) => { if (!confirm(t("confirm_delete"))) return; store.set("readings", readings().filter((r) => r.id !== el.dataset.id)); drawTracker(); };
  actions["trk-csv"] = () => {
    const q = (s) => `"${String(s == null ? "" : s).replace(/"/g, '""')}"`;
    const rows = readings().sort((a, b) => new Date(a.ts) - new Date(b.ts)).map((r) => [r.ts, r.type, r.a, r.b, r.p, r.ctx, r.note].map(q).join(","));
    App.download("health-log.csv", "\ufeff" + ["time,type,value,value2,pulse,context,note"].concat(rows).join("\n"), "text/csv;charset=utf-8");
  };
  actions["demo-on"] = () => {
    const out = [], now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now); d.setDate(d.getDate() - i); d.setHours(8, rnd(0, 30), 0, 0); const ts = d.toISOString();
      out.push({ id: uid(), demo: 1, type: "bp", ts, a: rnd(112, 128), b: rnd(72, 82), p: rnd(64, 78) });
      out.push({ id: uid(), demo: 1, type: "glucose", ts, a: rnd(86, 112), ctx: "fasting" });
      out.push({ id: uid(), demo: 1, type: "temp", ts, a: +(36.4 + rnd(0, 6) / 10).toFixed(1) });
      out.push({ id: uid(), demo: 1, type: "weight", ts, a: +(72.4 - i * 0.05 + rnd(-2, 2) / 10).toFixed(1) });
    }
    store.set("readings", out); App.toast(t("demo_loaded")); drawTracker();
  };
  actions["demo-off"] = () => { store.set("readings", readings().filter((r) => !r.demo)); drawTracker(); };
  forms.reading = (f) => {
    const d = new FormData(f), type = trk.type;
    const r = { id: uid(), type, ts: new Date(d.get("ts")).toISOString(), a: parseFloat(d.get("a")), note: (d.get("note") || "").trim() };
    if (isNaN(r.a)) return;
    if (type === "bp") { r.b = parseFloat(d.get("b")); if (d.get("p")) r.p = parseFloat(d.get("p")); if (r.b >= r.a) { App.toast(t("bp_invalid"), "warn"); return; } }
    if (type === "glucose") r.ctx = d.get("ctx");
    const all = readings(); all.push(r); store.set("readings", all);
    const st = statusOf(r);
    App.toast(`${t("saved")}${st ? " — " + t(st[1]) : ""}`, st && st[0] === "danger" ? "warn" : "ok");
    drawTracker();
  };

  /* ===================== NURSING VISIT REPORTS ===================== */
  const reports = () => store.get("reports", []);
  routes.reports = {
    title: () => t("nav_reports"),
    render() {
      return `${App.pageHead("fa-file-medical", "nav_reports", "rep_sub")}
      <section class="section"><div class="container narrow">
        <div class="callout info">${ico("fa-circle-info")}<p>${t("rep_note")}</p></div>
        <details class="card form-details"><summary>${ico("fa-circle-plus")} ${t("rep_add")}</summary>
          <form class="form" data-form="report">
            <div class="row2"><label>${t("rep_date")}<input type="date" name="date" required value="${App.todayKey()}" max="${App.todayKey()}" dir="ltr"></label>
              <label>${t("rep_nurse")}<input name="nurse" required maxlength="80"></label></div>
            <div class="row3"><label>${t("sys")}/${t("dia")}<input name="bp" placeholder="120/80" pattern="\\d{2,3}/\\d{2,3}" dir="ltr"></label>
              <label>${t("pulse")}<input name="pulse" type="number" min="30" max="220"></label>
              <label>${t("temp")} (°C)<input name="temp" type="number" step="0.1" min="30" max="43"></label></div>
            <div class="row3"><label>${t("glucose")} (mg/dL)<input name="glucose" type="number" min="20" max="700"></label>
              <label>${t("weight")} (kg)<input name="weight" type="number" step="0.1" min="20" max="350"></label>
              <label>${t("rep_next")}<input type="date" name="next" dir="ltr"></label></div>
            <label>${t("rep_notes")}<textarea name="notes" rows="4" maxlength="1500" required></textarea></label>
            <button class="btn btn-primary" type="submit">${ico("fa-floppy-disk")} ${t("rep_save")}</button>
          </form></details>
        <div id="rep-list" class="stack"></div>
      </div></section>`;
    },
    mount() { drawReports(); }
  };
  function repText(r) {
    const lines = [`${t("rep_title")} — ${App.fmtDate(r.date)}`, `${t("rep_nurse")}: ${r.nurse}`];
    if (r.bp) lines.push(`${t("m_bp")}: ${r.bp}`); if (r.pulse) lines.push(`${t("pulse")}: ${r.pulse}`);
    if (r.temp) lines.push(`${t("temp")}: ${r.temp} °C`); if (r.glucose) lines.push(`${t("glucose")}: ${r.glucose} mg/dL`);
    if (r.weight) lines.push(`${t("weight")}: ${r.weight} kg`); lines.push(`${t("rep_notes")}: ${r.notes}`);
    if (r.next) lines.push(`${t("rep_next")}: ${App.fmtDate(r.next)}`);
    return lines.join("\n");
  }
  function drawReports() {
    const list = reports().sort((a, b) => b.date.localeCompare(a.date));
    $("#rep-list").innerHTML = list.length ? list.map((r) => {
      const m = [[r.bp, "fa-heart-pulse", t("m_bp"), "mmHg"], [r.pulse, "fa-wave-square", t("pulse"), t("bpm")], [r.temp, "fa-temperature-half", t("temp"), "°C"], [r.glucose, "fa-droplet", t("glucose"), "mg/dL"], [r.weight, "fa-weight-scale", t("weight"), "kg"]].filter((x) => x[0]);
      return `<article class="card rep">
        <div class="card-h"><div><h3>${ico("fa-user-nurse")} ${esc(r.nurse)}</h3><span class="muted small">${App.fmtDate(r.date)}</span></div>
          <div class="btns"><button class="icon-btn sm" data-act="copy-rep" data-id="${r.id}" aria-label="${t("copy")}" title="${t("copy")}">${ico("fa-copy")}</button><button class="icon-btn sm" data-act="print" aria-label="${t("print")}" title="${t("print")}">${ico("fa-print")}</button><button class="icon-btn sm danger" data-act="del-rep" data-id="${r.id}" aria-label="${t("delete")}">${ico("fa-trash")}</button></div></div>
        ${m.length ? `<div class="metrics">${m.map(([v, ic, lb, u]) => `<div class="metric">${ico(ic)}<small>${lb}</small><b dir="ltr">${esc(v)} <em>${u}</em></b></div>`).join("")}</div>` : ""}
        <p>${esc(r.notes)}</p>${r.next ? `<p class="small">${ico("fa-calendar-check")} ${t("rep_next")}: <b>${App.fmtDate(r.next)}</b></p>` : ""}</article>`;
    }).join("") : App.empty("fa-file-medical", "no_reports");
  }
  forms.report = (f) => {
    const d = Object.fromEntries(new FormData(f));
    const r = { id: uid(), date: d.date, nurse: d.nurse.trim(), bp: (d.bp || "").trim(), pulse: d.pulse, temp: d.temp, glucose: d.glucose, weight: d.weight, notes: d.notes.trim(), next: d.next };
    const all = reports(); all.push(r); store.set("reports", all);
    f.reset(); f.closest("details").open = false; App.toast(t("saved")); drawReports();
  };
  actions["del-rep"] = (el) => { if (!confirm(t("confirm_delete"))) return; store.set("reports", reports().filter((r) => r.id !== el.dataset.id)); drawReports(); };
  actions["copy-rep"] = async (el) => {
    const r = reports().find((x) => x.id === el.dataset.id); if (!r) return;
    try { await navigator.clipboard.writeText(repText(r)); App.toast(t("copied")); } catch (e) { App.toast(t("copy_fail"), "warn"); }
  };

  /* ===================== ASK A NURSE (-> Google Sheet) ===================== */
  const questions = () => store.get("questions", []);
  const profileData = () => store.get("profile", {});
  const sheetOn = () => !!(C.sheetEndpoint && C.sheetEndpoint.trim());
  const REQUIRED = ["name", "age", "gender", "phone"];
  const missing = (p) => REQUIRED.filter((k) => !p[k] || !String(p[k]).trim());
  const toLatin = (x) => String(x == null ? "" : x).replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632);
  function normPhone(raw) {
    let p = toLatin(raw).replace(/[\s\-().]/g, "");
    if (!p) return "";
    if (p.startsWith("00")) p = "+" + p.slice(2);
    if (!p.startsWith("+")) { const cc = C.defaultCountry || "+20"; p = p.startsWith("0") ? cc + p.slice(1) : cc + p; }
    return /^\+[1-9]\d{7,14}$/.test(p) ? p : "";
  }
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) => b.toString(16).padStart(2, "0")).join("");
  const URGENT = /chest pain|can'?t breathe|cannot breathe|short(ness)? of breath|unconscious|passed out|severe bleeding|heavy bleeding|stroke|seizure|suicid|overdose|ألم (في )?الصدر|لا أستطيع التنفس|ضيق (شديد )?(في )?التنفس|فقد(ان)? الوعي|أغمي|نزيف (شديد|غزير)|جلطة|سكتة|تشنج|انتحار|جرعة زائدة/i;

  routes.ask = {
    title: () => t("nav_ask"),
    render() {
      return `${App.pageHead("fa-user-nurse", "nav_ask", "ask_sub")}
      <section class="section"><div class="container two-col top">
        <div class="stack">
          <div class="callout danger">${ico("fa-phone-volume")}<p>${t("ask_urgent")}</p></div>
          <form class="card form" data-form="ask" id="ask-form">
            <h2>${t("ask_form")}</h2>
            ${sheetOn() ? "" : `<div class="callout warn">${ico("fa-plug-circle-exclamation")}<p>${t("ask_not_connected")}</p></div>`}
            <div id="ask-person"></div>
            <label>${t("ask_topic")}<select name="topic">${["wound", "bp", "diabetes", "home", "meds", "elderly", "other"].map((k) => `<option value="${k}">${t("topic_" + k)}</option>`).join("")}</select></label>
            <label>${t("ask_q")}<textarea name="question" rows="5" required minlength="15" maxlength="1500" placeholder="${t("ask_q_ph")}"></textarea></label>
            <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
            <label class="check"><input type="checkbox" name="ack" required><span>${t("ask_ack")}</span></label>
            <label class="check"><input type="checkbox" name="consent" required><span>${t("ask_consent")}</span></label>
            <button class="btn btn-primary" type="submit" id="ask-send">${ico("fa-paper-plane")} ${t("send")}</button>
            <p class="muted small">${t("ask_privacy")}</p>
          </form>
          <div class="card" id="my-q"></div>
        </div>
        <div class="card faq reveal"><h2>${ico("fa-circle-question")} ${t("faq")}</h2>
          ${window.FAQ.map((f) => `<details><summary>${esc(L(f.q))}${ico("fa-chevron-down", "chev")}</summary><p>${esc(L(f.a))}</p></details>`).join("")}</div>
      </div></section>`;
    },
    mount() { drawPerson(); drawQuestions(); checkReplies(false); }
  };

  /* the person block: automatic from the saved profile, or required fields when nothing is saved */
  function drawPerson() {
    const box = $("#ask-person"); if (!box) return;
    const p = profileData(), miss = missing(p);
    if (!miss.length) {
      const g = p.gender === "m" ? t("male") : p.gender === "f" ? t("female") : "";
      box.innerHTML = `<div class="data-summary">
        <div class="ds-head"><b>${ico("fa-id-card")} ${t("ask_your_data")}</b><a class="link small" href="#/profile">${ico("fa-pen")} ${t("ask_edit_data")}</a></div>
        <ul>
          <li>${ico("fa-user")} <span>${esc(p.name)}</span></li>
          <li>${ico("fa-cake-candles")} <span>${esc(p.age)} · ${esc(g)}</span></li>
          <li>${ico("fa-phone")} <span dir="ltr">${esc(p.phone)}</span></li>
          ${p.email ? `<li>${ico("fa-envelope")} <span dir="ltr">${esc(p.email)}</span></li>` : ""}
          ${p.conditions ? `<li>${ico("fa-notes-medical")} <span>${esc(p.conditions)}</span></li>` : ""}
          ${p.allergies ? `<li>${ico("fa-triangle-exclamation")} <span>${esc(p.allergies)}</span></li>` : ""}
        </ul>
        <p class="muted small">${t("ask_data_auto")}</p></div>`;
      return;
    }
    const v = (k) => esc(p[k] || "");
    box.innerHTML = `<div class="callout info">${ico("fa-id-card")}<div><b>${t("ask_register_title")}</b><p>${t("ask_register_note")}</p></div></div>
      <div class="row2"><label>${t("f_name")} <span class="req">*</span><input name="p_name" required maxlength="80" autocomplete="name" value="${v("name")}"></label>
        <label>${t("age")} <span class="req">*</span><input name="p_age" type="number" required min="0" max="120" inputmode="numeric" value="${v("age")}"></label></div>
      <div class="row2"><label>${t("gender")} <span class="req">*</span><select name="p_gender" required><option value=""></option><option value="m" ${p.gender === "m" ? "selected" : ""}>${t("male")}</option><option value="f" ${p.gender === "f" ? "selected" : ""}>${t("female")}</option></select></label>
        <label>${t("f_phone")} <span class="req">*</span><input name="p_phone" type="tel" required maxlength="30" dir="ltr" autocomplete="tel" placeholder="+20 100 123 4567" value="${v("phone")}"></label></div>
      <label>${t("f_email")} <small class="muted">(${t("optional")})</small><input name="p_email" type="email" maxlength="120" dir="ltr" autocomplete="email" value="${v("email")}"></label>
      <div class="row2"><label>${t("conditions")} <small class="muted">(${t("optional")})</small><input name="p_conditions" maxlength="200" placeholder="${t("conditions_ph")}" value="${v("conditions")}"></label>
        <label>${t("allergies")} <small class="muted">(${t("optional")})</small><input name="p_allergies" maxlength="200" value="${v("allergies")}"></label></div>`;
  }

  const ST = { Answered: ["st-done", "q_status_answered"], "In progress": ["st-soon", "q_status_progress"] };
  function drawQuestions() {
    const box = $("#my-q"); if (!box) return;
    const list = questions().sort((a, b) => b.ts.localeCompare(a.ts));
    const hasSent = list.some((q) => q.status === "sent");
    box.innerHTML = `<div class="card-h"><h2>${ico("fa-inbox")} ${t("my_q")}</h2>${sheetOn() && hasSent ? `<button class="btn btn-ghost sm" data-act="ask-check">${ico("fa-rotate")} ${t("ask_check")}</button>` : ""}</div>` +
      (list.length ? `<ul class="q-list">${list.map((q) => {
        const st = q.status === "sent" ? ST[q.serverStatus] || ["", "q_status_new"] : ["warn", "q_local"];
        return `<li><div><span class="chip sm">${t("topic_" + q.topic)}</span> <span class="chip sm ${st[0]}">${t(st[1])}</span>${q.ref ? ` <span class="muted small" dir="ltr">${esc(q.ref)}</span>` : ""}
          <p>${esc(q.question)}</p><small class="muted">${App.fmtDate(q.ts, true)}</small>
          ${q.reply ? `<div class="reply-box"><b>${ico("fa-user-nurse")} ${t("ask_reply")}</b><p>${esc(q.reply)}</p>${q.repliedAt ? `<small class="muted">${App.fmtDate(q.repliedAt, true)}</small>` : ""}</div>` : ""}</div>
          <button class="icon-btn sm danger" data-act="del-q" data-id="${q.id}" aria-label="${t("delete")}">${ico("fa-trash")}</button></li>`;
      }).join("")}</ul>${list.some((q) => q.status !== "sent") ? `<p class="muted small">${ico("fa-circle-info")} ${t("q_local_note")}</p>` : ""}` : `<p class="muted">${t("no_q")}</p>`);
  }

  async function sheetPost(payload) {
    let r, j;
    try {
      r = await fetch(C.sheetEndpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
      j = await r.json();
    } catch (e) { throw Object.assign(new Error("network"), { code: "network" }); }
    if (!j || !j.ok) throw Object.assign(new Error((j && j.error) || "error"), { code: (j && j.error) || "error" });
    return j;
  }
  const askErr = (e) => { const k = "ask_err_" + (e && e.code); const s = t(k); return s === k ? t("sent_err") : s; };

  forms.ask = async (f) => {
    const d = Object.fromEntries(new FormData(f));
    if (d.website) return; // honeypot: bots only
    let p = profileData();
    if (missing(p).length) {                         // not registered: the data is mandatory, then saved in the profile
      const phone = normPhone(d.p_phone);
      if (!phone) { App.toast(t("al_bad_phone_ask"), "warn"); return; }
      p = Object.assign({}, p, { name: (d.p_name || "").trim(), age: (d.p_age || "").trim(), gender: d.p_gender || "", phone, email: (d.p_email || "").trim(), conditions: (d.p_conditions || "").trim() || p.conditions || "", allergies: (d.p_allergies || "").trim() || p.allergies || "" });
      if (missing(p).length) { App.toast(t("ask_need_data"), "warn"); return; }
      store.set("profile", p);
    }
    if (URGENT.test(d.question) && !confirm(t("ask_urgent_confirm"))) return;
    const id = newId(), ts = new Date().toISOString(), btn = $("#ask-send");
    const payload = { id, ts, lang: App.state.lang, name: p.name, age: Number(p.age), gender: p.gender, phone: p.phone, email: p.email || "", conditions: p.conditions || "", allergies: p.allergies || "", blood: p.blood || "", topic: t("topic_" + d.topic), question: d.question.trim(), consent: true, source: "afiya-web" };
    let ref = "", status = "local";
    if (sheetOn()) {
      if (btn) btn.disabled = true;
      try { const j = await sheetPost(payload); ref = j.ref || ""; status = "sent"; }
      catch (e) { App.toast(askErr(e), "warn"); if (btn) btn.disabled = false; return; }
      if (btn) btn.disabled = false;
    }
    const all = questions(); all.push({ id, ts, topic: d.topic, question: payload.question, status, ref }); store.set("questions", all);
    f.reset(); drawPerson(); drawQuestions();
    App.toast(status === "sent" ? `${t("ask_sent")}${ref ? " " + ref : ""}` : t("q_saved_local"));
  };

  /* fetch replies the team wrote in the sheet */
  async function checkReplies(silent) {
    if (!sheetOn()) return;
    const open = questions().filter((q) => q.status === "sent" && q.serverStatus !== "Answered").slice(-20);
    if (!open.length) return;
    try {
      const r = await fetch(`${C.sheetEndpoint}${C.sheetEndpoint.includes("?") ? "&" : "?"}action=status&ids=${open.map((q) => q.id).join(",")}`);
      const j = await r.json(); if (!j || !j.ok) throw new Error("bad");
      let n = 0; const all = questions();
      all.forEach((q) => { const it = j.items && j.items[q.id]; if (!it) return; if (it.ref) q.ref = it.ref; if (it.status) q.serverStatus = it.status; if (it.reply && it.reply !== q.reply) { q.reply = it.reply; q.repliedAt = it.repliedAt || ""; n++; } });
      store.set("questions", all); drawQuestions();
      if (n) App.toast(t("ask_new_reply"));
      else if (!silent) App.toast(t("ask_no_new"));
    } catch (e) { if (!silent) App.toast(t("sent_err"), "warn"); }
  }
  actions["ask-check"] = (el) => { el.disabled = true; checkReplies(false).finally(() => { el.disabled = false; }); };
  actions["del-q"] = (el) => { if (!confirm(t("confirm_delete"))) return; store.set("questions", questions().filter((q) => q.id !== el.dataset.id)); drawQuestions(); };

  /* ===================== PROFILE ===================== */
  const BACKUP_KEYS = ["meds", "taken", "readings", "reports", "questions", "profile", "bookmarks", "checklist"];
  routes.profile = {
    title: () => t("nav_profile"),
    render() {
      const p = store.get("profile", {});
      const v = (k) => esc(p[k] || "");
      const bt = ["", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
      return `${App.pageHead("fa-id-card", "nav_profile", "prof_sub")}
      <section class="section"><div class="container two-col top">
        <form class="card form no-card" data-form="profile">
          <h2>${ico("fa-user-pen")} ${t("prof_basic")}</h2>
          <div class="row2"><label>${t("f_name")}<input name="name" maxlength="80" value="${v("name")}" autocomplete="name"></label>
            <label>${t("age")}<input name="age" type="number" min="0" max="120" value="${v("age")}"></label></div>
          <div class="row2"><label>${t("f_phone")}<input name="phone" type="tel" maxlength="30" dir="ltr" autocomplete="tel" placeholder="+20 100 123 4567" value="${v("phone")}"></label>
            <label>${t("f_email")} <small class="muted">(${t("optional")})</small><input name="email" type="email" maxlength="120" dir="ltr" autocomplete="email" value="${v("email")}"></label></div>
          <p class="muted small">${t("prof_contact_note")}</p>
          <div class="row3"><label>${t("gender")}<select name="gender"><option value=""></option><option value="m" ${p.gender === "m" ? "selected" : ""}>${t("male")}</option><option value="f" ${p.gender === "f" ? "selected" : ""}>${t("female")}</option></select></label>
            <label>${t("height_cm")}<input name="height" type="number" step="0.1" min="90" max="250" value="${v("height")}"></label>
            <label>${t("weight_kg")}<input name="weight" type="number" step="0.1" min="20" max="350" value="${v("weight")}"></label></div>
          <label>${t("blood")}<select name="blood">${bt.map((b) => `<option ${p.blood === b ? "selected" : ""}>${b}</option>`).join("")}</select></label>
          <label>${t("conditions")}<input name="conditions" maxlength="200" value="${v("conditions")}" placeholder="${t("conditions_ph")}"></label>
          <label>${t("allergies")}<input name="allergies" maxlength="200" value="${v("allergies")}"></label>
          <div class="row2"><label>${t("ec_name")}<input name="ecName" maxlength="80" value="${v("ecName")}"></label>
            <label>${t("ec_phone")}<input name="ecPhone" type="tel" maxlength="30" dir="ltr" value="${v("ecPhone")}"></label></div>
          <div class="row2"><label>${t("doctor")}<input name="doctor" maxlength="80" value="${v("doctor")}"></label>
            <label>${t("doctor_phone")}<input name="docPhone" type="tel" maxlength="30" dir="ltr" value="${v("docPhone")}"></label></div>
          <button class="btn btn-primary" type="submit">${ico("fa-floppy-disk")} ${t("save_profile")}</button>
        </form>
        <div class="stack">
          <div class="card wallet" id="wallet"></div>
          <div class="card no-card"><h2>${ico("fa-database")} ${t("backup")}</h2><p class="muted">${t("backup_text")}</p>
            <div class="btns"><button class="btn btn-ghost sm" data-act="export-all">${ico("fa-file-export")} ${t("export_json")}</button>
              <label class="btn btn-ghost sm file-btn">${ico("fa-file-import")} ${t("import_json")}<input type="file" accept="application/json,.json" id="import-file" hidden></label>
              <button class="btn btn-ghost sm danger-t" data-act="reset-data">${ico("fa-trash")} ${t("clear_data")}</button></div></div>
          <div class="callout warn no-card">${ico("fa-user-shield")}<p>${t("privacy_note")}</p></div>
        </div>
      </div></section>`;
    },
    mount() {
      drawWallet();
      $("#import-file").addEventListener("change", (e) => {
        const file = e.target.files[0]; if (!file) return;
        const rd = new FileReader();
        rd.onload = () => {
          try {
            const obj = JSON.parse(rd.result); let n = 0;
            BACKUP_KEYS.forEach((k) => { if (obj[k] != null) { store.set(k, obj[k]); n++; } });
            App.toast(n ? t("import_ok") : t("import_bad"), n ? "ok" : "warn"); App.render(true);
          } catch (err) { App.toast(t("import_bad"), "warn"); }
        };
        rd.readAsText(file);
      });
    }
  };
  function drawWallet() {
    const p = store.get("profile", {});
    const bmi = p.height && p.weight ? App.bmiInfo(parseFloat(p.height), parseFloat(p.weight)) : null;
    const row = (ic, k, v) => v ? `<li>${ico(ic)}<span><small>${t(k)}</small><b>${esc(v)}</b></span></li>` : "";
    const any = p.name || p.age || p.blood || p.conditions || p.allergies || p.ecName;
    $("#wallet").innerHTML = `<div class="wallet-h">${ico("fa-heart-pulse")}<div><b>${t("wallet_title")}</b><small>${App.L(C.brand)}</small></div></div>
      ${any ? `<ul class="wallet-list">${row("fa-user", "f_name", p.name)}${row("fa-cake-candles", "age", p.age)}${row("fa-droplet", "blood", p.blood)}${row("fa-notes-medical", "conditions", p.conditions)}${row("fa-triangle-exclamation", "allergies", p.allergies)}${row("fa-phone", "ec_name", p.ecName ? p.ecName + (p.ecPhone ? " — " + p.ecPhone : "") : "")}${row("fa-user-doctor", "doctor", p.doctor ? p.doctor + (p.docPhone ? " — " + p.docPhone : "") : "")}
        ${bmi ? `<li>${ico("fa-weight-scale")}<span><small>BMI</small><b>${bmi.v} — ${t(bmi.k)}</b></span></li>` : ""}</ul>` : `<p class="muted">${t("wallet_empty")}</p>`}
      <button class="btn btn-ghost sm no-print" data-act="print-card">${ico("fa-print")} ${t("print_card")}</button>`;
  }
  forms.profile = (f) => {
    const d = Object.fromEntries(new FormData(f));
    Object.keys(d).forEach((k) => (d[k] = String(d[k]).trim()));
    if (d.phone) { const ph = normPhone(d.phone); if (!ph) { App.toast(t("al_bad_phone_ask"), "warn"); return; } d.phone = ph; }
    store.set("profile", d); App.toast(t("saved")); drawWallet();
  };
  actions["print-card"] = () => { document.body.classList.add("printing-card"); window.print(); setTimeout(() => document.body.classList.remove("printing-card"), 500); };
  actions["export-all"] = () => {
    const out = { app: "afiya", exported: new Date().toISOString() };
    BACKUP_KEYS.forEach((k) => { const v = store.get(k, null); if (v != null) out[k] = v; });
    App.download("afiya-backup.json", JSON.stringify(out, null, 2), "application/json");
  };
})();
