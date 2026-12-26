/* Mental wellness self-checks — educational, non-diagnostic, no answers are stored. */
(function () {
  "use strict";
  const { t, routes, actions, esc, ico } = App;
  const tests = {
    anxiety: {
      icon:"fa-wind", title:{ar:"تقييم القلق",en:"Anxiety check-in"},
      intro:{ar:"راجع مدى تكرار الأعراض خلال الأسبوعين الماضيين. هذا التقييم لا يشخّص اضطراب القلق.",en:"Reflect on how often these experiences occurred over the last two weeks. This check-in cannot diagnose an anxiety disorder."},
      qs:[
        ["شعرت بالتوتر أو القلق أو أنك على أعصابك.","Feeling nervous, anxious or on edge."],
        ["وجدت صعوبة في إيقاف القلق أو التحكم فيه.","Not being able to stop or control worrying."],
        ["قلقت كثيرًا بشأن أمور مختلفة.","Worrying too much about different things."],
        ["وجدت صعوبة في الاسترخاء.","Having trouble relaxing."],
        ["شعرت بالخوف وكأن شيئًا سيئًا قد يحدث.","Feeling afraid as if something awful might happen."]
      ]
    },
    mood: {
      icon:"fa-cloud", title:{ar:"تقييم المزاج",en:"Mood check-in"},
      intro:{ar:"يساعدك على ملاحظة مؤشرات انخفاض المزاج خلال الأسبوعين الماضيين، وليس تشخيص الاكتئاب.",en:"This helps you notice signs of low mood over the last two weeks; it is not a depression diagnosis."},
      qs:[
        ["شعرت بالحزن أو الإحباط أو فقدان الأمل.","Feeling down, depressed or hopeless."],
        ["قلت رغبتك أو متعتك في الأنشطة التي تحبها.","Having little interest or pleasure in doing things."],
        ["واجهت صعوبة في النوم أو نمت أكثر من المعتاد.","Having trouble sleeping or sleeping too much."],
        ["شعرت بالتعب أو انخفاض الطاقة.","Feeling tired or having little energy."],
        ["شعرت بالسوء تجاه نفسك أو أنك خذلت نفسك أو أسرتك.","Feeling bad about yourself or that you have let yourself or your family down."]
      ],
      safety:true
    },
    stress: {
      icon:"fa-gauge-high", title:{ar:"تقييم الضغط النفسي",en:"Stress check-in"},
      intro:{ar:"أسئلة للتفكير في أثر الضغوط اليومية عليك خلال الأسبوعين الماضيين. النتيجة ليست مقياسًا طبيًا معتمدًا.",en:"Reflect on how everyday pressures have affected you over the last two weeks. This is not a validated clinical scale."},
      qs:[
        ["شعرت أن متطلبات الحياة أكثر من قدرتك على التعامل معها.","Feeling that life's demands were more than you could manage."],
        ["وجدت صعوبة في تهدئة نفسك بعد موقف ضاغط.","Finding it hard to calm down after a stressful situation."],
        ["أثّر الضغط على تركيزك أو إنجاز مهامك.","Stress affecting your concentration or ability to complete tasks."],
        ["شعرت بالتوتر الجسدي مثل شد العضلات أو الصداع.","Experiencing physical tension such as tight muscles or headaches."],
        ["لم تجد وقتًا كافيًا للراحة أو الأنشطة التي تساعدك.","Not having enough time to rest or do things that help you recharge."]
      ]
    },
    sleep: {
      icon:"fa-moon", title:{ar:"تقييم جودة النوم",en:"Sleep quality check-in"},
      intro:{ar:"راجع نمط نومك خلال الأسبوعين الماضيين. لا يحدد هذا الاختبار وجود اضطراب نوم.",en:"Reflect on your sleep over the last two weeks. This check-in does not identify a sleep disorder."},
      qs:[
        ["استغرقت وقتًا طويلًا حتى تغفو.","Taking a long time to fall asleep."],
        ["استيقظت أثناء الليل وصعب عليك العودة للنوم.","Waking during the night and finding it hard to fall back asleep."],
        ["استيقظت مبكرًا ولم تستطع العودة للنوم.","Waking too early and being unable to get back to sleep."],
        ["استيقظت وأنت غير مرتاح أو غير منتعش.","Waking up feeling unrefreshed."],
        ["أثّر النعاس أو التعب خلال النهار على نشاطك.","Daytime sleepiness or tiredness affecting your activities."]
      ]
    }
  };
  const choices = [
    {v:0,ar:"أبدًا",en:"Not at all"},
    {v:1,ar:"عدة أيام",en:"Several days"},
    {v:2,ar:"أكثر من نصف الأيام",en:"More than half the days"},
    {v:3,ar:"تقريبًا كل يوم",en:"Nearly every day"}
  ];
  let active=null, answers=[], step=0, safetyAnswer=null;
  const lang=()=>App.state.lang;
  const txt=o=>o[lang()]||o.en;
  const tr=(ar,en)=>lang()==="ar"?ar:en;
  const total=()=>answers.reduce((a,b)=>a+(b||0),0);
  function card(id){
    const x=tests[id], q=x.qs[step], progress=Math.round((step/x.qs.length)*100);
    return `<section class="section"><div class="container mental-wrap">
      <button class="link-btn" data-act="mental-back">← ${tr("كل الاختبارات","All check-ins")}</button>
      <article class="card mental-card">
        <div class="mental-test-head"><span class="ph-ic">${ico(x.icon)}</span><div><span class="chip">${tr("تقييم ذاتي","Self check-in")}</span><h1>${txt(x.title)}</h1></div></div>
        <p class="muted">${txt(x.intro)}</p>
        <div class="mental-progress"><span style="width:${progress}%"></span></div>
        <p class="small muted">${tr("السؤال","Question")} ${step+1} ${tr("من","of")} ${x.qs.length}</p>
        <h2 class="mental-question">${txt({ar:q[0],en:q[1]})}</h2>
        <div class="mental-options">${choices.map(c=>`<button class="mental-option ${answers[step]===c.v?"selected":""}" data-act="mental-answer" data-value="${c.v}">${tr(c.ar,c.en)}</button>`).join("")}</div>
        <div class="mental-controls">${step? `<button class="btn btn-ghost" data-act="mental-prev">${tr("السابق","Back")}</button>`:""}
        <button class="btn btn-primary" data-act="mental-next" ${answers[step]===undefined?"disabled":""}>${step===x.qs.length-1?tr("عرض النتيجة","See result"):tr("التالي","Next")}</button></div>
        <p class="small muted">${tr("إجاباتك لا تُحفظ ولا تُرسل إلى أي جهة.","Your answers are not saved or sent anywhere.")}</p>
      </article></div></section>`;
  }
  function result(id){
    const x=tests[id], score=total(), max=x.qs.length*3, pct=Math.round(score/max*100);
    const level=score<=4?0:score<=9?1:2;
    const labels=[
      ["مؤشرات قليلة","Few reported symptoms"],
      ["مؤشرات متوسطة","Some symptoms reported"],
      ["مؤشرات مرتفعة","More frequent symptoms reported"]
    ];
    const advice={
      anxiety:["جرّب التنفس الهادئ، وتقليل الكافيين، وتنظيم النوم. إذا استمر القلق أو عطّل حياتك فتحدث مع مختص.","Try calm breathing, reduce caffeine and keep a regular sleep routine. If anxiety persists or disrupts daily life, speak with a professional."],
      mood:["حاول التواصل مع شخص تثق به، والحفاظ على روتين بسيط ونشاط لطيف. إذا استمر انخفاض المزاج أو أثّر على حياتك فاطلب تقييمًا متخصصًا.","Reach out to someone you trust and maintain a simple routine with gentle activity. If low mood persists or affects daily life, seek a professional assessment."],
      stress:["قسّم المهام، وخذ فترات راحة، واطلب الدعم. إذا أصبح الضغط مستمرًا أو شديدًا فتحدث مع مختص.","Break tasks into smaller steps, take breaks and ask for support. If stress is severe or ongoing, speak with a professional."],
      sleep:["حافظ على وقت ثابت للنوم والاستيقاظ، وقلّل الكافيين والشاشات قبل النوم. راجع طبيبًا إذا استمرت المشكلة أو أثرت على يومك.","Keep consistent sleep and wake times, and reduce caffeine and screens before bed. See a clinician if the problem persists or affects your day."]
    };
    return `<section class="section"><div class="container mental-wrap"><article class="card mental-result">
      <span class="ph-ic">${ico(x.icon)}</span><h1>${tr("نتيجتك: ","Your result: ")}${txt(x.title)}</h1>
      <div class="mental-score"><strong>${score}</strong><span>/ ${max}</span></div>
      <h2>${tr(labels[level][0],labels[level][1])}</h2>
      <p>${tr("هذه النتيجة تلخص إجاباتك على أسئلة هذا التقييم الذاتي فقط. لا تمثل احتمال إصابتك بمرض ولا تُستخدم للتشخيص.","This score only summarises your answers to this self-check. It does not estimate the likelihood of a disorder and must not be used for diagnosis.")}</p>
      <div class="mental-meter"><span style="width:${pct}%"></span></div>
      <div class="callout info"><p>${txt({ar:advice[id][0],en:advice[id][1]})}</p></div>
      ${x.safety? safetyCard(): ""}
      <p class="small muted">${tr("إذا كنت قلقًا بشأن صحتك النفسية، تواصل مع طبيب أو أخصائي نفسي حتى لو كانت النتيجة منخفضة.","If you are concerned about your mental health, contact a doctor or mental-health professional even if your score is low.")}</p>
      <div class="mental-controls"><button class="btn btn-primary" data-act="mental-restart">${tr("إعادة الاختبار","Retake check-in")}</button><a class="btn btn-ghost" href="#/library/mental-health-anxiety">${tr("اقرأ عن الصحة النفسية","Read about mental health")}</a></div>
      </article></div></section>`;
  }
  function safetyCard(){
    return `<div class="callout danger mental-safety"><h3>${tr("سؤال مهم للسلامة","An important safety question")}</h3><p>${tr("هل تراودك الآن أفكار بإيذاء نفسك أو إنهاء حياتك؟","Are you currently having thoughts of harming yourself or ending your life?")}</p>
    <div class="mental-controls"><button class="btn btn-ghost" data-act="mental-safe" data-value="no">${tr("لا","No")}</button><button class="btn btn-danger" data-act="mental-safe" data-value="yes">${tr("نعم","Yes")}</button></div>
    ${safetyAnswer==="yes"?`<p><b>${tr("من فضلك لا تبقَ وحدك الآن. أخبر شخصًا تثق به واطلب مساعدة عاجلة. إذا كنت في خطر مباشر فاتصل بالإسعاف في مصر 123 أو توجّه إلى أقرب طوارئ.","Please do not stay alone right now. Tell someone you trust and seek urgent help. If you are in immediate danger, call Egypt ambulance 123 or go to the nearest emergency department.")}</b></p>`:safetyAnswer==="no"?`<p>${tr("شكرًا لتوضيح ذلك. إذا تغيّر شعورك أو لم تعد تشعر بالأمان، اطلب المساعدة فورًا.","Thank you for clarifying. If this changes or you no longer feel safe, seek help immediately.")}</p>`:""}
    </div>`;
  }
  function render(){
    if(!active) return `<section class="section"><div class="container mental-wrap">
      ${App.pageHead("fa-brain","nav_mental","mental_sub")}
      <div class="callout info mental-intro"><p>${tr("هذه أدوات للتأمل والتوعية وليست تشخيصًا طبيًا أو بديلًا عن المختص. لا تحفظ عافية إجاباتك ولا ترسلها لأي جهة.","These tools are for reflection and awareness, not medical diagnosis or a substitute for professional care. Afiya does not save or transmit your answers.")}</p></div>
      <div class="mental-grid">${Object.entries(tests).map(([id,x])=>`<button class="card mental-tile" data-act="mental-start" data-test="${id}"><span class="ph-ic">${ico(x.icon)}</span><h2>${txt(x.title)}</h2><p class="muted">${txt(x.intro)}</p><span class="more">${tr("ابدأ التقييم","Start check-in")} ←</span></button>`).join("")}</div>
      <div class="callout warn"><p>${tr("إذا كنت في خطر فوري أو قد تؤذي نفسك أو شخصًا آخر، لا تنتظر نتيجة الاختبار. اطلب مساعدة طارئة الآن. في مصر اتصل بالإسعاف 123.","If you are in immediate danger or may harm yourself or someone else, do not wait for a test result. Get emergency help now. In Egypt call ambulance 123.")}</p></div>
    </div></section>`;
    return step<tests[active].qs.length?card(active):result(active);
  }
  routes.mental={title:()=>t("nav_mental"),render};
  function redraw(){const m=App.$("#main"); if(m)m.innerHTML=render();}
  actions["mental-start"]=(el)=>{active=el.dataset.test;answers=[];step=0;safetyAnswer=null;redraw();window.scrollTo(0,0);};
  actions["mental-answer"]=(el)=>{answers[step]=Number(el.dataset.value);redraw();};
  actions["mental-next"]=()=>{if(answers[step]===undefined)return;if(step<tests[active].qs.length-1){step++;redraw();}else{step++;redraw();window.scrollTo(0,0);}};
  actions["mental-prev"]=()=>{step=Math.max(0,step-1);redraw();};
  actions["mental-back"]=()=>{active=null;answers=[];step=0;safetyAnswer=null;redraw();};
  actions["mental-restart"]=()=>{answers=[];step=0;safetyAnswer=null;redraw();};
  actions["mental-safe"]=(el)=>{safetyAnswer=el.dataset.value;redraw();};
})();