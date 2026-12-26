/* Afiya Assistant — frontend chat widget. The AI key is NEVER stored here. */
(function () {
  "use strict";
  const API_URL = "https://afiya-chat-api.afiya-nursing.workers.dev/chat";
  const HISTORY_KEY = "afiya_chat_history_v1", MAX_HISTORY = 12, App = window.App;
  if (!App) return;
  const copy = {
    ar: { title:"مساعد عافية", subtitle:"مساعدك للتوعية الصحية", welcome:"أهلاً بك! أنا مساعد عافية. أقدر أساعدك بمعلومات صحية عامة وإرشادات موثوقة. كيف أقدر أساعدك؟", placeholder:"اكتب سؤالك الصحي هنا...", send:"إرسال", close:"إغلاق المحادثة", clear:"محادثة جديدة", typing:"جاري التفكير...", error:"حصلت مشكلة أثناء الاتصال. حاول مرة أخرى بعد قليل.", limit:"وصل المساعد إلى حد الاستخدام المجاني مؤقتاً. حاول مرة أخرى لاحقاً.", config:"المساعد غير متصل حالياً. يرجى إعداد خدمة المحادثة أولاً.", disclaimer:"للتوعية فقط، وليس للتشخيص أو العلاج. لا ترسل اسمك أو بياناتك الطبية أو الشخصية. للطوارئ اتصل بالإسعاف 123.", suggestions:["ما أعراض الجفاف؟","إزاي أقيس ضغط الدم؟","إسعافات الحروق البسيطة","نصائح لمريض السكري"] },
    en: { title:"Afiya Assistant", subtitle:"Your health awareness companion", welcome:"Hello! I'm Afiya Assistant. I can help with general health information and trusted guidance. How can I help?", placeholder:"Type your health question...", send:"Send", close:"Close chat", clear:"New chat", typing:"Thinking...", error:"Something went wrong. Please try again shortly.", config:"The assistant is not connected yet. Please configure the chat service first.", disclaimer:"For education only—not diagnosis or treatment. Do not share your name or personal/medical details. For emergencies in Egypt call 123.", suggestions:["What are signs of dehydration?","How do I measure blood pressure?","First aid for minor burns","Diabetes care tips"] }
  };
  let history = [];
  try { history = JSON.parse(sessionStorage.getItem(HISTORY_KEY) || "[]"); } catch (_) {}
  if (!Array.isArray(history)) history = [];
  history = history.filter(m => m && ["user","assistant"].includes(m.role) && typeof m.content === "string").slice(-MAX_HISTORY);
  const lang = () => App.state && App.state.lang === "en" ? "en" : "ar";
  const t = key => copy[lang()][key];
  const esc = s => App.esc(String(s || ""));
  const save = () => { try { sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch (_) {} };

  // Safely render common Markdown returned by the language model.
  function renderMarkdown(markdown) {
    const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    }[ch]));
    function inline(value) {
      let s = escapeHtml(value);
      s = s.replace(/&lt;br\s*\/?&gt;/gi, "<br>");
      s = s.replace(/\x60([^\x60]+)\x60/g, "<code>$1</code>");
      s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");
      return s;
    }
    const lines = String(markdown || "").replace(/\r\n?/g, "\n").split("\n");
    const out = [];
    let i = 0;
    const isTableDivider = line => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
    const cells = line => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(x => x.trim());
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      if (i + 1 < lines.length && line.includes("|") && isTableDivider(lines[i + 1])) {
        const headers = cells(line); i += 2; const rows = [];
        while (i < lines.length && lines[i].trim() && lines[i].includes("|")) { rows.push(cells(lines[i])); i++; }
        out.push('<div class="afiya-chat-table-wrap"><table class="afiya-chat-table"><thead><tr>' +
          headers.map(c => "<th>" + inline(c) + "</th>").join("") + "</tr></thead><tbody>" +
          rows.map(row => "<tr>" + headers.map((_, n) => "<td>" + inline(row[n] || "") + "</td>").join("") + "</tr>").join("") +
          "</tbody></table></div>");
        continue;
      }
      const heading = line.match(/^\s{0,3}(#{1,4})\s+(.+)$/);
      if (heading) { const level = Math.min(heading[1].length + 1, 5); out.push("<h" + level + ">" + inline(heading[2]) + "</h" + level + ">"); i++; continue; }
      if (/^\s{0,3}([-*_]\s*){3,}$/.test(line)) { out.push("<hr>"); i++; continue; }
      if (/^\s*>\s?/.test(line)) {
        const quote = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) quote.push(inline(lines[i++].replace(/^\s*>\s?/, "")));
        out.push("<blockquote>" + quote.join("<br>") + "</blockquote>"); continue;
      }
      if (/^\s*[-*+]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) items.push("<li>" + inline(lines[i++].replace(/^\s*[-*+]\s+/, "")) + "</li>");
        out.push("<ul>" + items.join("") + "</ul>"); continue;
      }
      if (/^\s*\d+[.)]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push("<li>" + inline(lines[i++].replace(/^\s*\d+[.)]\s+/, "")) + "</li>");
        out.push("<ol>" + items.join("") + "</ol>"); continue;
      }
      const paragraph = [inline(line.trim())]; i++;
      while (i < lines.length && lines[i].trim() &&
        !/^\s{0,3}#{1,4}\s+/.test(lines[i]) && !/^\s*[-*+]\s+/.test(lines[i]) &&
        !/^\s*\d+[.)]\s+/.test(lines[i]) && !/^\s*>\s?/.test(lines[i]) &&
        !/^\s{0,3}([-*_]\s*){3,}$/.test(lines[i]) &&
        !(i + 1 < lines.length && lines[i].includes("|") && isTableDivider(lines[i + 1]))) {
        paragraph.push(inline(lines[i].trim())); i++;
      }
      out.push("<p>" + paragraph.join("<br>") + "</p>");
    }
    return out.join("");
  }

  function getTextDirection(value) {
    const text = String(value || "");
    const arabic = (text.match(/[\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF]/g) || []).length;
    const latin = (text.match(/[A-Za-z]/g) || []).length;
    return arabic > latin ? "rtl" : "ltr";
  }

  function addMessage(role, content, sources) {
    const log = document.getElementById("afiya-chat-log"); if (!log) return;
    const item = document.createElement("div"); item.className = "afiya-chat-message " + role;
    const bubble = document.createElement("div"); bubble.className = "afiya-chat-bubble";
    bubble.dir = getTextDirection(content);
    bubble.innerHTML = role === "assistant" ? renderMarkdown(content) : esc(content).replace(/\n/g, "<br>");
    // Keep mixed-language paragraphs, list items, and table cells readable independently.
    bubble.querySelectorAll("p, li, th, td, blockquote, h2, h3, h4, h5").forEach(node => {
      node.dir = getTextDirection(node.textContent || "");
    });
    item.appendChild(bubble);
    if (Array.isArray(sources) && sources.length) {
      const links = document.createElement("div"); links.className = "afiya-chat-sources";
      const label = document.createElement("strong"); label.textContent = lang() === "ar" ? "المصادر:" : "Sources:"; links.appendChild(label);
      sources.slice(0,5).forEach(source => {
        if (!source || typeof source.url !== "string" || !/^https?:\/\//i.test(source.url)) return;
        const a = document.createElement("a"); a.href = source.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = source.title || source.url; links.appendChild(a);
      });
      item.appendChild(links);
    }
    log.appendChild(item);
    requestAnimationFrame(() => {
      if (role === "assistant") {
        log.scrollTop = Math.max(0, item.offsetTop - log.offsetTop - 12);
      } else {
        log.scrollTop = log.scrollHeight;
      }
    });
  }

  function showWelcome() {
    addMessage("assistant", t("welcome"));
    const log = document.getElementById("afiya-chat-log"), suggestions = document.createElement("div");
    suggestions.className = "afiya-chat-suggestions";
    t("suggestions").forEach(text => {
      const button = document.createElement("button"); button.type = "button"; button.textContent = text;
      button.addEventListener("click", () => { document.getElementById("afiya-chat-input").value = text; document.getElementById("afiya-chat-form").requestSubmit(); });
      suggestions.appendChild(button);
    });
    log.appendChild(suggestions);
  }

  function render() {
    if (document.getElementById("afiya-chat-widget")) return;
    const root = document.createElement("div"); root.id = "afiya-chat-widget";
    root.innerHTML = `
      <button type="button" class="afiya-chat-launcher" id="afiya-chat-open" aria-label="${lang()==="ar"?"افتح مساعد عافية":"Open Afiya Assistant"}"><i class="fa-solid fa-comment-medical" aria-hidden="true"></i><span class="afiya-chat-launcher-label">${lang()==="ar"?"اسأل عافية":"Ask Afiya"}</span></button>
      <section class="afiya-chat-panel" id="afiya-chat-panel" dir="${lang()==="ar"?"rtl":"ltr"}" role="dialog" aria-label="${t("title")}" aria-modal="false" hidden>
        <header class="afiya-chat-header"><div class="afiya-chat-avatar"><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i></div>
          <div class="afiya-chat-heading"><strong>${t("title")}</strong><small>${t("subtitle")}</small></div>
          <button type="button" class="afiya-chat-icon" id="afiya-chat-clear" aria-label="${t("clear")}" title="${t("clear")}"><i class="fa-solid fa-rotate-left"></i></button>
          <button type="button" class="afiya-chat-icon" id="afiya-chat-close" aria-label="${t("close")}" title="${t("close")}"><i class="fa-solid fa-xmark"></i></button>
        </header>
        <div class="afiya-chat-log" id="afiya-chat-log" aria-live="polite"></div>
        <div class="afiya-chat-disclaimer">${t("disclaimer")}</div>
        <form class="afiya-chat-form" id="afiya-chat-form"><textarea id="afiya-chat-input" dir="auto" rows="1" maxlength="1500" placeholder="${t("placeholder")}" aria-label="${t("placeholder")}" required></textarea><button type="submit" id="afiya-chat-send" aria-label="${t("send")}"><i class="fa-solid fa-paper-plane"></i></button></form>
      </section>`;
    document.body.appendChild(root);
    root.querySelector("#afiya-chat-open").addEventListener("click", () => { root.querySelector("#afiya-chat-panel").hidden = false; root.querySelector("#afiya-chat-open").hidden = true; root.querySelector("#afiya-chat-input").focus(); if (!history.length) showWelcome(); });
    root.querySelector("#afiya-chat-close").addEventListener("click", () => { root.querySelector("#afiya-chat-panel").hidden = true; root.querySelector("#afiya-chat-open").hidden = false; });
    root.querySelector("#afiya-chat-clear").addEventListener("click", () => { history=[]; save(); root.querySelector("#afiya-chat-log").innerHTML=""; showWelcome(); });
    root.querySelector("#afiya-chat-form").addEventListener("submit", submit);
    if (history.length) history.forEach(m => addMessage(m.role,m.content,m.sources)); 
    root.querySelector("#afiya-chat-panel").hidden = true;
  }

  async function submit(event) {
    event.preventDefault();
    const input=document.getElementById("afiya-chat-input"), send=document.getElementById("afiya-chat-send"), question=input.value.trim();
    if (!question || send.disabled) return;
    input.value=""; addMessage("user",question); history.push({role:"user",content:question}); history=history.slice(-MAX_HISTORY); save(); send.disabled=true;
    const pending=document.createElement("div"); pending.className="afiya-chat-message assistant"; pending.id="afiya-chat-pending";
    pending.innerHTML=`<div class="afiya-chat-bubble">${esc(t("typing"))}<span class="afiya-chat-dots">•••</span></div>`;
    document.getElementById("afiya-chat-log").appendChild(pending); pending.scrollIntoView({block:"end"});
    try {
      const response=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:history,language:lang()})});
      const data=await response.json().catch(()=>({}));
      if (!response.ok) { const err = new Error(data.error || "Request failed"); err.status = response.status; throw err; }
      const answer=typeof data.reply==="string"?data.reply:t("error"), sources=Array.isArray(data.sources)?data.sources:[];
      history.push({role:"assistant",content:answer,sources}); history=history.slice(-MAX_HISTORY); save(); addMessage("assistant",answer,sources);
    } catch(error) { const message=error.status===429?t("limit"):(error.status===503?t("config"):(error.message==="Failed to fetch"?t("config"):t("error"))); addMessage("assistant",message); console.error("Afiya Assistant:",error); }
    finally { const p=document.getElementById("afiya-chat-pending"); if(p)p.remove(); send.disabled=false; input.focus(); }
  }

  function init(){ render(); }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
  const originalLangAction=App.actions.lang;
  App.actions.lang=function(){ originalLangAction.apply(this,arguments); const old=document.getElementById("afiya-chat-widget"); if(old)old.remove(); render(); };
})();