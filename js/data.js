/* ==========================================================
   Afiya | عافية — content & configuration
   All medical text is educational and based on public guidance
   from WHO, CDC, NHS, Red Cross, ADA and AHA. It must be reviewed
   by a qualified clinician before the site is published.
   ========================================================== */
window.SITE_CONFIG = {
  brand: { ar: "عافية", en: "Afiya" },
  tagline: {
    ar: "للتوعية الصحية ورعاية المرضى",
    en: "Health Awareness & Patient Care",
  },
  // Egypt emergency numbers — change for another country
  emergency: [
    { id: "amb", num: "123", ar: "الإسعاف", en: "Ambulance" },
    { id: "fire", num: "180", ar: "الإطفاء", en: "Fire" },
    { id: "pol", num: "122", ar: "الشرطة", en: "Police" },
  ],
  // Replace with the real details of the organisation
  contact: {
    email: "info@example.com",
    phone: "+20 100 000 0000",
    address: {
      ar: "القاهرة، جمهورية مصر العربية",
      en: "Cairo, Arab Republic of Egypt",
    },
    hours: { ar: "السبت – الخميس، 9 ص – 5 م", en: "Sat – Thu, 9 AM – 5 PM" },
  },
  // Optional: paste a Formspree / EmailJS-compatible endpoint to send forms to a real inbox
  formEndpoint: "",
  // "Ask a Nurse" -> Google Sheet. Paste the Web App URL created from google-sheet/Code.gs (ends with /exec)
  sheetEndpoint:
    "https://script.google.com/macros/s/AKfycby3i_mbpba71sBbfd8_Iv-4DgYa3Xv9-zrcSgEHq3p9zwaj9aMzD1bWYpCWVmiRWJYEaQ/exec",
  // Country code added when a phone number is typed without one (Egypt)
  defaultCountry: "+20",
};

window.SOURCES = {
  WHO: { name: "WHO", url: "https://www.who.int" },
  NIMH: { name: "NIMH", url: "https://www.nimh.nih.gov/health/topics" },
  MedlinePlus: { name: "MedlinePlus", url: "https://medlineplus.gov/mentalhealth.html" },
  Healthdirect: { name: "Healthdirect", url: "https://www.healthdirect.gov.au/mental-health" },
  CDC: { name: "CDC", url: "https://www.cdc.gov" },
  NHS: { name: "NHS", url: "https://www.nhs.uk" },
  RC: { name: "Red Cross", url: "https://www.redcross.org" },
  ADA: { name: "American Diabetes Association", url: "https://diabetes.org" },
  AHA: { name: "American Heart Association", url: "https://www.heart.org" },
};

/* ---------- Helpers to keep the data compact ---------- */
const H = (ar, en) => ({ type: "h", ar, en });
const P = (ar, en) => ({ type: "p", ar, en });
const UL = (ar, en) => ({ type: "ul", ar, en });
const WARN = (ar, en) => ({ type: "warn", ar, en });
const TIP = (ar, en) => ({ type: "tip", ar, en });

/* ---------- Daily tips ---------- */
window.TIPS = [
  {
    ar: "اشرب الماء بانتظام على مدار اليوم؛ فالعطش علامة متأخرة على الجفاف.",
    en: "Sip water regularly through the day; thirst is a late sign of dehydration.",
  },
  {
    ar: "المشي 30 دقيقة معظم أيام الأسبوع يفيد القلب والمزاج — ويكفي أن تبدأ بـ 10 دقائق.",
    en: "Walking 30 minutes most days helps your heart and mood — starting with 10 minutes is fine.",
  },
  {
    ar: "اجعل الملح أقل من 5 جرامات يوميًا (نحو ملعقة صغيرة)، مع الانتباه للجبن المالح والمخللات.",
    en: "Keep salt under 5 g a day (about one teaspoon) — watch salty cheese and pickles.",
  },
  {
    ar: "اغسل يديك بالماء والصابون قبل الأكل وبعد استخدام الحمّام.",
    en: "Wash your hands with soap and water before eating and after using the toilet.",
  },
  {
    ar: "ينام البالغون عادةً من 7 إلى 9 ساعات؛ والنوم الكافي يدعم المناعة وضغط الدم.",
    en: "Most adults need 7–9 hours of sleep; enough sleep supports immunity and blood pressure.",
  },
  {
    ar: "قِس ضغطك بعد 5 دقائق من الراحة وأنت جالس، وسجّل القراءة في دفتر المؤشرات.",
    en: "Measure blood pressure after 5 minutes of seated rest and log the reading.",
  },
  {
    ar: "لا توقف أي دواء ولا تغيّر جرعته دون استشارة الطبيب أو الصيدلي.",
    en: "Never stop a medicine or change its dose without asking your doctor or pharmacist.",
  },
  {
    ar: "إذا كنت مصابًا بالسكري فافحص قدميك يوميًا بحثًا عن جروح أو احمرار أو تشققات.",
    en: "If you have diabetes, check your feet daily for cuts, redness or cracks.",
  },
  {
    ar: "أزِل السجاد المنزلق وأضِف إضاءة كافية في الممرات للوقاية من سقوط كبار السن.",
    en: "Remove loose rugs and add good lighting in hallways to prevent falls in older adults.",
  },
  {
    ar: "احرص على 5 حصص من الخضروات والفاكهة يوميًا (400 جرام على الأقل).",
    en: "Aim for 5 portions of fruit and vegetables a day (at least 400 g).",
  },
  {
    ar: "احتفظ في محفظتك بقائمة بأدويتك وأي حساسية لديك لتفيدك في الطوارئ.",
    en: "Keep a list of your medicines and allergies in your wallet for emergencies.",
  },
  {
    ar: "إذا كان عملك جلوسًا طويلًا فقم وتحرّك لدقائق كل ساعة.",
    en: "If you sit a lot, stand up and move for a few minutes every hour.",
  },
];

/* ---------- Health library articles ---------- */
window.ARTICLES = [

  {
    id: "mental-health-anxiety",
    cat: "prevention", icon: "fa-brain", min: 7,
    title: { ar: "القلق واضطرابات القلق: الأعراض وطرق التعامل", en: "Anxiety and Anxiety Disorders: Symptoms & Coping" },
    summary: { ar: "فهم القلق الطبيعي والقلق المستمر ونوبات الهلع ومتى تحتاج إلى مساعدة متخصصة.", en: "Understand everyday anxiety, persistent anxiety and panic attacks, and when to seek professional support." },
    body: [
      H("ما هو القلق؟", "What is anxiety?"),
      P("القلق استجابة طبيعية للتوتر أو الخطر. يصبح اضطرابًا محتملًا عندما يكون مفرطًا أو مستمرًا ويؤثر في النوم أو الدراسة أو العمل أو العلاقات. لا يمكن تأكيد التشخيص من الأعراض وحدها.", "Anxiety is a normal response to stress or perceived danger. It may indicate a disorder when it is excessive, persistent and interferes with sleep, work, study or relationships. Symptoms alone cannot confirm a diagnosis."),
      H("أعراض شائعة", "Common symptoms"),
      UL(["قلق أو خوف يصعب التحكم فيه وتوقع الأسوأ باستمرار.","تململ وتوتر عضلي ورجفة أو تعرّق وخفقان.","صعوبة التركيز أو النوم وسرعة الانفعال.","تجنب مواقف أو أماكن بسبب الخوف.","نوبات هلع مفاجئة قد يصاحبها ضيق نفس أو دوخة أو إحساس بفقدان السيطرة."], ["Excessive, hard-to-control worry and expecting the worst.","Restlessness, muscle tension, trembling, sweating or a racing heart.","Difficulty concentrating or sleeping and irritability.","Avoiding situations or places because of fear.","Sudden panic episodes, sometimes with breathlessness, dizziness or fear of losing control."]),
      H("ما الذي قد يساعد؟", "What may help?"),
      UL(["تنفّس ببطء وهدوء، واجعل الزفير أطول قليلًا من الشهيق دون إجبار النفس.","جرّب تمرين التأريض 5-4-3-2-1: لاحظ 5 أشياء تراها، و4 تلمسها، و3 تسمعها، و2 تشمها، وشيئًا تتذوقه.","حافظ على مواعيد نوم منتظمة، وقلّل الكافيين ومشروبات الطاقة.","قسّم المهام الكبيرة إلى خطوات صغيرة، ودوّن ما يقلقك وما يمكنك فعله الآن.","تحدث مع شخص تثق به، وفكّر في العلاج النفسي مثل العلاج المعرفي السلوكي (CBT)."], ["Try slow, comfortable breathing, allowing the exhale to be slightly longer than the inhale.","Try 5-4-3-2-1 grounding: notice 5 things you see, 4 you feel, 3 you hear, 2 you smell and 1 you taste.","Keep a regular sleep routine and reduce caffeine and energy drinks.","Break large tasks into small steps; write down worries and one action you can take now.","Talk with someone you trust and consider psychotherapy such as cognitive behavioural therapy (CBT)."]),
      H("متى تطلب المساعدة؟", "When to seek help"),
      P("اطلب تقييمًا من طبيب أو أخصائي نفسي إذا استمرت الأعراض أو زادت أو عطّلت حياتك اليومية، أو إذا بدأت تستخدم الكحول أو الأدوية دون وصفة للتعامل معها. اطلب مساعدة طارئة فورًا عند خطر إيذاء النفس أو عدم القدرة على البقاء آمنًا.", "Arrange an assessment with a doctor or mental-health professional if symptoms persist, worsen or disrupt daily life, or if you use alcohol or non-prescribed medicines to cope. Seek emergency help immediately if there is a risk of self-harm or you cannot stay safe."),
      WARN("إذا وُجدت أفكار انتحارية أو خطر مباشر: لا تترك الشخص وحده، أبعد وسائل الأذى إن أمكن بأمان، واطلب الطوارئ فورًا (الإسعاف في مصر 123).", "If there are suicidal thoughts or immediate danger: stay with the person, safely reduce access to means of harm if possible, and seek emergency help immediately (Egypt ambulance: 123).")
    ],
    sources: ["WHO", "NIMH", "NHS"]
  },
  {
    id: "mental-health-stress",
    cat: "prevention", icon: "fa-cloud", min: 6,
    title: { ar: "الضغط النفسي والتوتر والإجهاد", en: "Stress, Pressure and Emotional Strain" },
    summary: { ar: "علامات التوتر الجسدية والنفسية، وأساليب عملية للتعامل معه ومنع تفاقمه.", en: "Physical and emotional signs of stress, practical coping skills and ways to prevent it from escalating." },
    body: [
      H("ما هو الضغط النفسي؟", "What is stress?"),
      P("هو استجابة الجسم والعقل لمطالب أو تحديات. قد يكون قصير المدى، لكن استمراره دون تعافٍ قد يؤثر في الصحة والنوم والمزاج.", "Stress is the body and mind's response to demands or challenges. It can be short-term, but ongoing stress without recovery can affect health, sleep and mood."),
      H("علامات التوتر", "Signs of stress"),
      UL(["صداع أو شد عضلي أو اضطراب المعدة.","سرعة ضربات القلب أو التعرّق أو الإرهاق.","العصبية وسرعة الانفعال أو البكاء.","صعوبة النوم أو التركيز أو اتخاذ القرار.","الانسحاب من الآخرين أو تغير الشهية."], ["Headaches, muscle tension or stomach upset.","A racing heart, sweating or fatigue.","Irritability, emotional sensitivity or tearfulness.","Difficulty sleeping, concentrating or making decisions.","Withdrawing from others or changes in appetite."]),
      H("خطوات عملية", "Practical steps"),
      UL(["حدّد مصدر الضغط واكتب ما يقع تحت سيطرتك وما لا يقع.","استخدم فترات راحة قصيرة، وتمدد أو امشِ بانتظام.","حافظ على الطعام والماء والنوم، وقلّل الكافيين خاصة مساءً.","اطلب الدعم ووزّع المسؤوليات بدل محاولة فعل كل شيء وحدك.","تدرّب على الاسترخاء أو التأمل أو التنفس الهادئ."], ["Identify the source and separate what you can control from what you cannot.","Take short breaks, stretch and walk regularly.","Maintain meals, hydration and sleep; limit caffeine, especially in the evening.","Ask for support and share responsibilities rather than doing everything alone.","Practise relaxation, mindfulness or calm breathing."]),
      P("إذا أصبح التوتر شديدًا أو مستمرًا أو صاحبه اكتئاب أو نوبات هلع أو تعطل واضح للحياة، تحدث مع مختص. لا تعتمد على المهدئات أو الكحول دون توجيه طبي.", "If stress becomes severe or persistent, or is accompanied by depression, panic attacks or major disruption to daily life, speak with a professional. Do not rely on sedatives or alcohol without medical guidance."),
      WARN("ألم الصدر الشديد أو ضيق التنفس الجديد أو الإغماء لا تفترض أنه توتر؛ اطلب تقييمًا طبيًا عاجلًا.", "Do not assume severe chest pain, new breathlessness or fainting is stress; seek urgent medical assessment.")
    ],
    sources: ["WHO", "NHS", "NIMH"]
  },
  {
    id: "mental-health-mood",
    cat: "prevention", icon: "fa-face-smile", min: 6,
    title: { ar: "تقلبات المزاج والصحة النفسية اليومية", en: "Mood Changes and Everyday Mental Wellbeing" },
    summary: { ar: "الفرق بين تغير المزاج الطبيعي والتغيرات المستمرة التي تحتاج تقييمًا.", en: "Learn the difference between normal mood changes and persistent changes that deserve assessment." },
    body: [
      H("فهم المزاج", "Understanding mood"),
      P("يتغير المزاج مع النوم والضغوط والظروف الصحية والحياتية. يصبح التغير أكثر أهمية عندما يكون شديدًا أو يستمر أو يؤثر في الأداء والعلاقات.", "Mood naturally changes with sleep, stress, health and life events. A change deserves attention when it is intense, persistent or affects functioning and relationships."),
      H("راقب هذه العلامات", "Signs to notice"),
      UL(["حزن أو فراغ أو فقدان المتعة معظم الأيام.","قلق أو عصبية غير معتادة.","تغير واضح في النوم أو الشهية والطاقة.","اندفاع أو نشاط غير معتاد مع قلة الحاجة للنوم أو أفكار متسارعة.","صعوبة أداء المسؤوليات أو الانعزال."], ["Sadness, emptiness or loss of interest most days.","Unusual anxiety or irritability.","Marked changes in sleep, appetite or energy.","Unusual impulsivity or high activity with little need for sleep or racing thoughts.","Difficulty meeting responsibilities or social withdrawal."]),
      H("ماذا تفعل؟", "What can you do?"),
      UL(["سجّل المزاج والنوم والطاقة والأحداث لمدة أسبوعين لملاحظة الأنماط.","حافظ على روتين يومي ونشاط بدني مناسب وتواصل اجتماعي.","تجنب تشخيص نفسك من اختبار قصير أو منشور على الإنترنت.","اطلب تقييمًا طبيًا إذا استمرت التغيرات أو أثرت في حياتك."], ["Track mood, sleep, energy and events for two weeks to notice patterns.","Keep a daily routine, suitable physical activity and social contact.","Do not self-diagnose from a short quiz or online post.","Seek clinical assessment if changes persist or affect daily life."]),
      WARN("قلة النوم الشديدة مع نشاط أو اندفاع غير معتاد، أو أفكار إيذاء النفس، تستلزم تواصلًا عاجلًا مع مختص أو الطوارئ حسب درجة الخطر.", "Severely reduced sleep with unusual energy or impulsivity, or thoughts of self-harm, require prompt professional help or emergency care depending on risk.")
    ],
    sources: ["NIMH", "WHO", "NHS"]
  },
  {
    id: "depression-guide",
    cat: "prevention", icon: "fa-cloud-rain", min: 8,
    title: { ar: "الاكتئاب: الأعراض والدعم والعلاج", en: "Depression: Symptoms, Support and Treatment" },
    summary: { ar: "الاكتئاب حالة صحية قابلة للعلاج وليست ضعفًا أو مجرد حزن عابر.", en: "Depression is a treatable health condition, not weakness or simply a passing sadness." },
    body: [
      H("الأعراض المحتملة", "Possible symptoms"),
      UL(["حزن أو فراغ أو فقدان اهتمام ومتعة.","تعب أو بطء أو تهيج مستمر.","تغير النوم أو الشهية أو الوزن.","الشعور بالذنب أو انعدام القيمة أو اليأس.","ضعف التركيز وصعوبة اتخاذ القرار.","أفكار عن الموت أو إيذاء النفس."], ["Persistent sadness, emptiness or loss of interest and pleasure.","Fatigue, slowing down or persistent irritability.","Changes in sleep, appetite or weight.","Guilt, worthlessness or hopelessness.","Poor concentration and difficulty making decisions.","Thoughts about death or self-harm."]),
      P("عادةً ينظر المختص إلى استمرار الأعراض أسبوعين أو أكثر وتأثيرها في الحياة، مع استبعاد أسباب صحية أو دوائية أخرى. التشخيص للمختص فقط.", "A professional generally considers symptoms lasting two weeks or more and their impact on life, while checking for other medical or medication-related causes. Diagnosis belongs to a qualified clinician."),
      H("العلاج والدعم", "Treatment and support"),
      UL(["قد يشمل العلاج النفسي، أو الأدوية، أو الجمع بينهما حسب التقييم.","ساعد الشخص بالاستماع دون لوم أو تقليل من مشاعره.","شجّع على خطوات يومية صغيرة وطلب المساعدة المهنية.","لا توقف مضاد الاكتئاب أو تغيّر جرعته دون الطبيب."], ["Treatment may include psychotherapy, medication or both, based on assessment.","Listen without blame or minimising the person's feelings.","Encourage small daily steps and professional support.","Never stop or change an antidepressant dose without the prescriber."]),
      WARN("إذا كان الشخص لديه خطة أو نية لإيذاء نفسه، أو لا يستطيع الحفاظ على سلامته، فلا تتركه وحده واطلب الطوارئ فورًا.", "If someone has a plan or intent to harm themselves, or cannot stay safe, do not leave them alone and seek emergency help immediately.")
    ],
    sources: ["WHO", "NIMH", "NHS"]
  },
  {
    id: "panic-attack",
    cat: "prevention", icon: "fa-heart-pulse", min: 6,
    title: { ar: "نوبة الهلع: كيف تتصرف بأمان؟", en: "Panic Attacks: How to Respond Safely" },
    summary: { ar: "التعرف على نوبة الهلع وخطوات مساعدة الشخص مع الانتباه للأعراض الطبية الخطيرة.", en: "Recognise a panic attack, support someone calmly and watch for medical warning signs." },
    body: [
      P("نوبة الهلع موجة مفاجئة من الخوف الشديد قد يصاحبها خفقان ورجفة وتعرق وضيق نفس ودوخة أو خوف من الموت. الأعراض قد تشبه حالات طبية أخرى، لذلك لا تفترض أنها هلع خاصة إذا كانت أول مرة.", "A panic attack is a sudden wave of intense fear that may include palpitations, trembling, sweating, breathlessness, dizziness or fear of dying. Symptoms can resemble medical emergencies, so do not assume it is panic, especially for a first episode."),
      H("كيف تساعد؟", "How to help"),
      UL(["ابقَ هادئًا وتحدث بصوت مطمئن وبجمل قصيرة.","اسأل الشخص ما الذي يساعده، وامنحه مساحة ومكانًا هادئًا وآمنًا.","شجعه على تنفس لطيف وبطيء دون إجباره على أخذ أنفاس عميقة.","وجّهه للتركيز على أشياء يراها أو يلمسها حوله.","ابقَ معه حتى تهدأ الأعراض، ثم شجعه على طلب تقييم إذا تكررت."], ["Stay calm and speak reassuringly in short sentences.","Ask what would help; offer a quiet, safe space.","Encourage gentle, slow breathing without forcing deep breaths.","Help them focus on things they can see or touch around them.","Stay until symptoms settle, then encourage assessment if episodes recur."]),
      WARN("اتصل بالإسعاف عند ألم صدر جديد أو شديد، إغماء، صعوبة تنفس شديدة، ضعف مفاجئ، أو إذا لم تكن متأكدًا من السبب.", "Call emergency services for new or severe chest pain, fainting, severe breathing difficulty, sudden weakness, or when the cause is uncertain.")
    ],
    sources: ["NHS", "NIMH"]
  },
  {
    id: "sleep-mental-health",
    cat: "prevention", icon: "fa-moon", min: 5,
    title: { ar: "النوم والصحة النفسية", en: "Sleep and Mental Health" },
    summary: { ar: "عادات نوم تدعم المزاج والتركيز وتساعد على تقليل التوتر.", en: "Sleep habits that support mood and concentration and help reduce stress." },
    body: [
      UL(["حاول الاستيقاظ والنوم في مواعيد متقاربة يوميًا.","اجعل غرفة النوم هادئة ومظلمة ومريحة.","قلّل الشاشات والضوء القوي قبل النوم.","تجنب الكافيين في الساعات المتأخرة، والوجبات الثقيلة قرب النوم.","إذا لم تستطع النوم، مارس نشاطًا هادئًا ثم عد للفراش عند الشعور بالنعاس."], ["Keep sleep and wake times consistent each day.","Make the bedroom quiet, dark and comfortable.","Reduce screens and bright light before bedtime.","Avoid late caffeine and heavy meals close to bedtime.","If unable to sleep, do a quiet activity and return to bed when sleepy."]),
      P("اطلب تقييمًا إذا استمر الأرق أو أثر في يومك، أو وُجد شخير شديد مع اختناق أثناء النوم أو نعاس خطير نهارًا. لا تستخدم منومات دون استشارة.", "Seek assessment if insomnia persists or affects your day, or if there is loud snoring with choking during sleep or dangerous daytime sleepiness. Do not use sleeping pills without advice."),
    ],
    sources: ["NHS", "NIMH"]
  },
  {
    id: "antidepressant-side-effects",
    cat: "prevention", icon: "fa-pills", min: 8,
    title: { ar: "الآثار الجانبية لمضادات الاكتئاب", en: "Side Effects of Antidepressants" },
    summary: { ar: "الأعراض الشائعة والخطيرة المحتملة لمضادات الاكتئاب ومتى تتواصل مع الطبيب.", en: "Common and serious possible effects of antidepressants and when to contact a clinician." },
    body: [
      P("تختلف الآثار حسب الدواء والجرعة والشخص. كثير من الأعراض المبكرة قد تتحسن خلال أسابيع، لكن لا يمكن ضمان ذلك ولا ينبغي تجاهل الأعراض المزعجة.", "Effects vary by medicine, dose and individual. Many early effects may improve over weeks, but this is not guaranteed and troublesome symptoms should not be ignored."),
      H("آثار شائعة محتملة", "Possible common effects"),
      UL(["غثيان أو اضطراب المعدة أو إسهال أو إمساك.","صداع أو دوخة أو تعرّق وجفاف الفم.","نعاس أو أرق أو أحلام مزعجة.","تغير الشهية أو الوزن.","قلق أو تململ أو رجفة في بداية العلاج.","انخفاض الرغبة الجنسية أو صعوبة الوصول للنشوة أو مشكلات الانتصاب."], ["Nausea, stomach upset, diarrhoea or constipation.","Headache, dizziness, sweating or dry mouth.","Sleepiness, insomnia or vivid dreams.","Changes in appetite or weight.","Anxiety, restlessness or tremor when starting treatment.","Reduced libido, difficulty reaching orgasm or erectile problems."]),
      H("علامات تستدعي مساعدة عاجلة", "Warning signs needing urgent help"),
      UL(["أفكار انتحارية جديدة أو متزايدة أو تغير سلوكي شديد، خصوصًا عند بدء العلاج أو تعديل الجرعة.","هياج شديد مع حمى وتعرق وارتباك ورعشة أو نفضات عضلية؛ قد تشير إلى متلازمة السيروتونين.","نشاط ومزاج مرتفعان بشكل غير معتاد مع قلة الحاجة للنوم أو سلوك اندفاعي.","تورم الوجه أو اللسان أو صعوبة التنفس: احتمال حساسية شديدة."], ["New or worsening suicidal thoughts or severe behavioural changes, especially after starting or changing a dose.","Severe agitation with fever, sweating, confusion, tremor or muscle jerks may indicate serotonin syndrome.","Unusually elevated energy or mood with little need for sleep or impulsive behaviour.","Face or tongue swelling or difficulty breathing: possible severe allergic reaction."]),
      H("نصائح السلامة", "Safety advice"),
      UL(["لا توقف الدواء فجأة ولا تغيّر الجرعة بنفسك؛ قد يسبب التوقف أعراض انسحاب أو عودة الأعراض.","أخبر الطبيب والصيدلي بكل الأدوية والمكملات والأعشاب لتجنب التداخلات.","اسأل عن المدة المتوقعة لبدء التحسن وخطة المتابعة وما يجب فعله عند نسيان جرعة.","راقب التغيرات المزاجية واطلب المساعدة مبكرًا."], ["Do not stop suddenly or change the dose yourself; withdrawal symptoms or relapse may occur.","Tell your prescriber and pharmacist about all medicines, supplements and herbs to check interactions.","Ask how long improvement may take, when follow-up is due and what to do after a missed dose.","Monitor mood changes and seek help early."]),
      WARN("صعوبة التنفس أو تورم اللسان/الحلق أو خطر إيذاء النفس أو أعراض شديدة مفاجئة: اطلب الطوارئ فورًا.", "Breathing difficulty, tongue/throat swelling, risk of self-harm or sudden severe symptoms require emergency help.")
    ],
    sources: ["NHS", "MedlinePlus", "NIMH"]
  },
  {
    id: "antianxiety-side-effects",
    cat: "prevention", icon: "fa-capsules", min: 8,
    title: { ar: "الآثار الجانبية لأدوية القلق ومضادات القلق", en: "Side Effects of Anti-Anxiety Medicines" },
    summary: { ar: "الفرق بين مضادات القلق المختلفة ومخاطر النعاس والاعتماد والتداخلات.", en: "Differences between anti-anxiety medicines and the risks of sedation, dependence and interactions." },
    body: [
      P("مصطلح أدوية القلق يشمل مجموعات مختلفة. قد تُستخدم بعض مضادات الاكتئاب للقلق، بينما قد توصف البنزوديازيبينات لفترات قصيرة في حالات محددة. اختيار الدواء قرار طبي.", "Anti-anxiety medicines include different classes. Some antidepressants are used for anxiety, while benzodiazepines may be prescribed short-term in selected situations. Medicine choice is a clinical decision."),
      H("آثار محتملة حسب المجموعة", "Possible effects by class"),
      UL(["SSRIs/SNRIs: غثيان، صداع، دوخة، تعرّق، اضطراب النوم، تغيرات جنسية، وأحيانًا زيادة القلق مؤقتًا عند البداية.","البنزوديازيبينات: نعاس ودوخة وضعف التركيز والذاكرة وبطء رد الفعل وعدم اتزان.","بوسبيرون: دوخة أو صداع أو غثيان أو تململ لدى بعض الأشخاص.","حاصرات بيتا التي قد تستخدم لبعض الأعراض الجسدية: تعب أو برودة الأطراف أو دوخة؛ لا تناسب بعض مرضى الربو أو بطء القلب."], ["SSRIs/SNRIs: nausea, headache, dizziness, sweating, sleep changes, sexual effects and sometimes temporary increased anxiety at first.","Benzodiazepines: drowsiness, dizziness, impaired concentration and memory, slower reactions and poor coordination.","Buspirone: dizziness, headache, nausea or restlessness in some people.","Beta-blockers sometimes used for physical symptoms: fatigue, cold extremities or dizziness; they may be unsuitable for some people with asthma or a slow heart rate."]),
      H("مخاطر مهمة", "Important risks"),
      UL(["البنزوديازيبينات قد تسبب التحمل والاعتماد وأعراض انسحاب، خاصة مع الاستخدام المنتظم أو المطوّل.","الجمع بينها وبين الكحول أو الأفيونات أو المهدئات قد يسبب تثبيطًا خطيرًا للتنفس.","قد تتأثر القدرة على القيادة أو تشغيل الآلات؛ تجنب ذلك إذا شعرت بالنعاس أو بطء الاستجابة.","لا توقف البنزوديازيبين فجأة بعد الاستخدام المنتظم؛ يجب أن يضع الطبيب خطة خفض تدريجي."], ["Benzodiazepines can cause tolerance, dependence and withdrawal, especially with regular or prolonged use.","Combining them with alcohol, opioids or other sedatives can dangerously suppress breathing.","Driving or operating machinery may be unsafe if drowsy or slowed.","Do not abruptly stop a benzodiazepine after regular use; a clinician should plan any gradual reduction."]),
      WARN("بطء أو صعوبة التنفس، صعوبة الإيقاظ، أو فقدان الوعي بعد مهدئ: حالة طارئة. اطلب الإسعاف فورًا.", "Slow or difficult breathing, inability to wake, or unconsciousness after a sedative is an emergency. Call emergency services.")
    ],
    sources: ["NIMH", "NHS", "Healthdirect"]
  },
  {
    id: "antipsychotic-side-effects",
    cat: "prevention", icon: "fa-prescription-bottle-medical", min: 8,
    title: { ar: "الآثار الجانبية لمضادات الذهان", en: "Side Effects of Antipsychotic Medicines" },
    summary: { ar: "الآثار الحركية والتمثيل الغذائي والهرمونية والعلامات النادرة الخطيرة.", en: "Movement, metabolic and hormonal effects, plus rare serious warning signs." },
    body: [
      P("تُستخدم مضادات الذهان لحالات محددة مثل الذهان والفصام وبعض نوبات اضطراب ثنائي القطب. تختلف آثارها كثيرًا بين الأدوية والأشخاص، وتحتاج متابعة منتظمة.", "Antipsychotics are used for conditions such as psychosis, schizophrenia and some bipolar episodes. Effects vary considerably by medicine and person and require regular monitoring."),
      H("آثار شائعة محتملة", "Possible common effects"),
      UL(["النعاس أو الدوخة أو انخفاض ضغط الدم عند الوقوف.","زيادة الشهية والوزن، وقد ترتفع مستويات السكر والدهون.","جفاف الفم أو الإمساك أو تشوش الرؤية.","تململ داخلي وصعوبة الجلوس ساكنًا (أكاثيزيا).","تيبس أو رجفة أو بطء الحركة أو حركات لا إرادية.","تغيرات هرمونية أو جنسية أو اضطراب الدورة حسب الدواء."], ["Sleepiness, dizziness or low blood pressure on standing.","Increased appetite and weight; blood glucose and lipids may rise.","Dry mouth, constipation or blurred vision.","Inner restlessness and inability to sit still (akathisia).","Stiffness, tremor, slowed movement or involuntary movements.","Hormonal, sexual or menstrual changes depending on the medicine."]),
      H("علامات نادرة وخطيرة", "Rare but serious warning signs"),
      UL(["حمّى شديدة مع تيبس عضلي وارتباك وتعرق أو تغير الوعي: احتمال المتلازمة الخبيثة للدواء المضاد للذهان.","حركات لا إرادية جديدة أو متزايدة في الوجه أو اللسان أو الأطراف.","إغماء أو خفقان شديد أو ألم صدر.","عطش وتبول شديدان مع قيء أو ارتباك قد يشيران لارتفاع خطير في السكر."], ["High fever with severe muscle stiffness, confusion, sweating or altered consciousness may indicate neuroleptic malignant syndrome.","New or worsening involuntary movements of the face, tongue or limbs.","Fainting, severe palpitations or chest pain.","Extreme thirst and urination with vomiting or confusion may indicate dangerously high blood sugar."]),
      H("المتابعة والسلامة", "Monitoring and safety"),
      UL(["لا توقف الدواء ولا تعدّل الجرعة دون الطبيب.","قد يطلب الطبيب متابعة الوزن والضغط والسكر والدهون والحركة، وأحيانًا تخطيط القلب أو تحاليل أخرى.","أبلغ الطبيب عن الحمل أو التخطيط له أو الرضاعة وكل الأدوية الأخرى.","اسأل عن أي أثر جانبي؛ توجد أحيانًا بدائل أو طرق للتعامل معه."], ["Do not stop or adjust the medicine without your prescriber.","Your clinician may monitor weight, blood pressure, glucose, lipids and movement, and sometimes ECG or other tests.","Tell your clinician about pregnancy, plans for pregnancy, breastfeeding and all other medicines.","Report side effects; alternatives or ways to manage them may be available."]),
      WARN("حمّى مع تيبس شديد أو اضطراب وعي، أو صعوبة تنفس/تورم الوجه، أو إغماء: اطلب الطوارئ فورًا.", "Fever with severe rigidity or altered consciousness, breathing difficulty/facial swelling, or fainting requires emergency care.")
    ],
    sources: ["NHS", "NIMH", "MedlinePlus"]
  },
  {
    id: "mood-stabilizer-safety",
    cat: "prevention", icon: "fa-scale-balanced", min: 7,
    title: { ar: "مثبتات المزاج: الاستخدام الآمن والمتابعة", en: "Mood Stabilizers: Safe Use and Monitoring" },
    summary: { ar: "معلومات عامة عن الليثيوم وبعض مثبتات المزاج والتحاليل والتحذيرات.", en: "General information about lithium and other mood stabilizers, monitoring and precautions." },
    body: [
      P("تُستخدم مثبتات المزاج في حالات مثل اضطراب ثنائي القطب. تختلف المتابعة والآثار حسب الدواء، ولا يجوز بدء العلاج أو إيقافه ذاتيًا.", "Mood stabilizers are used in conditions such as bipolar disorder. Monitoring and effects differ by medicine; never start or stop treatment on your own."),
      UL(["الليثيوم يحتاج متابعة مستوى الدواء بالدم ووظائف الكلى والغدة الدرقية وفق جدول الطبيب.","الجفاف أو القيء أو الإسهال أو تغير كمية الملح قد يؤثر في مستوى الليثيوم؛ اطلب نصيحة طبية عند حدوثها.","قد تسبب بعض الأدوية الأخرى مثل فالبروات أو لاموتريجين آثارًا مختلفة، ومنها اضطرابات المعدة أو الدوخة أو طفح جلدي.","طفح جلدي جديد أو متفاقم أثناء لاموتريجين يحتاج تواصلًا طبيًا عاجلًا، خاصة مع فقاعات أو تقرحات أو حمى."], ["Lithium requires scheduled blood-level checks and kidney and thyroid monitoring.","Dehydration, vomiting, diarrhoea or changes in salt intake can affect lithium levels; seek medical advice if these occur.","Other medicines such as valproate or lamotrigine have different effects, including stomach upset, dizziness or rash.","A new or worsening rash while taking lamotrigine needs urgent medical advice, especially with blisters, sores or fever."]),
      WARN("قيء أو إسهال شديد، رجفة قوية، ترنح، كلام متثاقل أو ارتباك أثناء تناول الليثيوم قد يدل على سمية: اطلب تقييمًا عاجلًا ولا تأخذ جرعة إضافية قبل التوجيه الطبي.", "Severe vomiting or diarrhoea, marked tremor, unsteadiness, slurred speech or confusion while taking lithium may indicate toxicity: seek urgent assessment and do not take another dose until medically advised.")
    ],
    sources: ["NHS", "NIMH", "MedlinePlus"]
  },
  {
    id: "ptsd-guide",
    cat: "prevention", icon: "fa-shield-heart", min: 7,
    title: { ar: "اضطراب ما بعد الصدمة (PTSD)", en: "Post-Traumatic Stress Disorder (PTSD)" },
    summary: { ar: "أعراض قد تظهر بعد تجربة صادمة وطرق العلاج والدعم دون لوم أو ضغط.", en: "Symptoms that may follow trauma and ways to offer support without blame or pressure." },
    body: [
      UL(["ذكريات أو كوابيس متكررة مرتبطة بالحدث.","تجنب الأماكن أو الأشخاص أو الأفكار التي تذكّر بالصدمة.","الشعور المستمر بالتأهب أو الفزع وصعوبة النوم.","خدر عاطفي أو شعور بالذنب أو الانفصال عن الآخرين."], ["Recurring memories or nightmares related to the event.","Avoiding places, people or thoughts that remind the person of the trauma.","Feeling constantly on guard or easily startled, with sleep difficulties.","Emotional numbness, guilt or feeling detached from others."]),
      P("ليس كل من يمر بصدمة يصاب باضطراب ما بعد الصدمة. العلاج النفسي المتخصص قد يساعد، وقد تُستخدم أدوية وفق تقييم الطبيب. لا تجبر الشخص على سرد تفاصيل التجربة؛ استمع واحترم اختياراته.", "Not everyone who experiences trauma develops PTSD. Specialist psychotherapy can help, and medication may be considered after clinical assessment. Do not pressure someone to describe the trauma; listen and respect their choices."),
      WARN("إذا كان الشخص في خطر مباشر أو يفكر في إيذاء نفسه، اطلب مساعدة طارئة فورًا.", "If the person is in immediate danger or thinking of self-harm, seek emergency help immediately.")
    ],
    sources: ["WHO", "NIMH", "NHS"]
  },
  {
    id: "ocd-guide",
    cat: "prevention", icon: "fa-arrows-rotate", min: 7,
    title: { ar: "الوسواس القهري (OCD)", en: "Obsessive-Compulsive Disorder (OCD)" },
    summary: { ar: "فهم الأفكار الاقتحامية والطقوس المتكررة والعلاج الفعّال.", en: "Understand intrusive thoughts, repetitive rituals and evidence-based treatment." },
    body: [
      P("يتضمن الوسواس القهري أفكارًا أو صورًا أو اندفاعات متكررة وغير مرغوبة (وساوس)، وسلوكيات أو أفعالًا ذهنية متكررة يشعر الشخص أنه مضطر لفعلها لتخفيف القلق (أفعال قهرية).", "OCD involves repeated unwanted thoughts, images or urges (obsessions) and repeated behaviours or mental acts a person feels driven to perform to reduce distress (compulsions)."),
      UL(["الخوف المفرط من التلوث أو إيذاء الآخرين دون قصد.","التحقق أو الغسل أو الترتيب أو العد بصورة متكررة.","استهلاك وقت طويل أو تعطيل الدراسة والعمل والعلاقات.","الشعور بالضيق عند مقاومة الطقوس."], ["Excessive fears of contamination or accidentally harming others.","Repeated checking, washing, arranging or counting.","Time-consuming symptoms that disrupt work, study or relationships.","Distress when trying to resist rituals."]),
      P("العلاج المعرفي السلوكي المتخصص، وخاصة التعرض ومنع الاستجابة (ERP)، من العلاجات الفعالة. قد يوصي الطبيب بدواء في بعض الحالات. لا تحكم على الشخص أو تسخر من الأعراض.", "Specialist CBT, particularly exposure and response prevention (ERP), is an effective treatment. A clinician may recommend medication in some cases. Do not judge or ridicule the person."),
    ],
    sources: ["NIMH", "NHS"]
  },
  {
    id: "bipolar-guide",
    cat: "prevention", icon: "fa-wave-square", min: 8,
    title: { ar: "اضطراب ثنائي القطب وتقلبات نوبات المزاج", en: "Bipolar Disorder and Mood Episodes" },
    summary: { ar: "التعرف على نوبات الهوس والاكتئاب وأهمية التشخيص والمتابعة.", en: "Recognise manic and depressive episodes and understand the importance of assessment and follow-up." },
    body: [
      P("اضطراب ثنائي القطب يتضمن نوبات تغير واضحة في المزاج والطاقة والنشاط، وليس مجرد تقلبات يومية عادية. التشخيص يحتاج تقييمًا متخصصًا للتاريخ والأعراض.", "Bipolar disorder involves distinct episodes of changes in mood, energy and activity; it is not simply everyday mood swings. Diagnosis requires specialist assessment of symptoms and history."),
      H("علامات نوبة الهوس أو الهوس الخفيف", "Signs of mania or hypomania"),
      UL(["طاقة أو نشاط مرتفع بشكل غير معتاد.","قلة الحاجة للنوم دون الشعور بالتعب.","كلام سريع أو أفكار متسارعة.","ثقة مفرطة أو اندفاع ومخاطرة أو إنفاق غير معتاد.","تشتت وصعوبة إكمال المهام."], ["Unusually high energy or activity.","Needing much less sleep without feeling tired.","Rapid speech or racing thoughts.","Overconfidence, impulsivity, risk-taking or unusual spending.","Distractibility and difficulty completing tasks."]),
      H("علامات نوبة اكتئاب", "Signs of a depressive episode"),
      UL(["حزن أو فقدان متعة مستمر.","انخفاض الطاقة وتغير النوم أو الشهية.","الشعور باليأس أو الذنب وصعوبة التركيز.","أفكار عن الموت أو إيذاء النفس."], ["Persistent sadness or loss of pleasure.","Low energy and changes in sleep or appetite.","Hopelessness, guilt or difficulty concentrating.","Thoughts of death or self-harm."]),
      P("العلاج قد يشمل مثبتات المزاج أو أدوية أخرى وعلاجًا نفسيًا وروتين نوم ومتابعة منتظمة. لا تستخدم مضاد اكتئاب وحده أو تغيّر أي علاج دون الطبيب؛ بعض الخطط قد تحتاج احتياطات خاصة لتجنب تحفيز الهوس.", "Treatment may include mood stabilisers or other medicines, psychotherapy, a sleep routine and regular follow-up. Do not use an antidepressant alone or change treatment without a clinician; some plans need special precautions to avoid triggering mania."),
      WARN("هوس شديد مع سلوك خطر أو ذهان أو عجز عن العناية بالنفس، أو خطر إيذاء النفس، يتطلب مساعدة عاجلة.", "Severe mania with dangerous behaviour, psychosis or inability to care for oneself, or risk of self-harm, requires urgent help.")
    ],
    sources: ["NIMH", "NHS"]
  },
  {
    id: "psychosis-guide",
    cat: "prevention", icon: "fa-brain", min: 7,
    title: { ar: "الذهان والهلوسة والأوهام: متى نطلب المساعدة؟", en: "Psychosis, Hallucinations and Delusions: When to Seek Help" },
    summary: { ar: "معلومات مبسطة عن تغير إدراك الواقع وأهمية التقييم المبكر.", en: "An introduction to changes in perception of reality and the importance of early assessment." },
    body: [
      P("الذهان وصف لمجموعة أعراض قد تؤثر في إدراك الواقع، مثل سماع أو رؤية أشياء لا يدركها الآخرون أو اعتقادات ثابتة غير متوافقة مع الأدلة. قد ترتبط أسباب متعددة نفسية أو طبية أو دوائية أو مرتبطة بمواد.", "Psychosis describes symptoms that can affect a person's sense of reality, such as hearing or seeing things others do not, or holding fixed beliefs inconsistent with evidence. Causes can be psychiatric, medical, medication-related or substance-related."),
      UL(["سماع أصوات أو رؤية أشياء غير موجودة للآخرين.","شكوك أو اعتقادات قوية غير معتادة.","كلام أو تفكير مشوش وصعوبة تنظيم الأفكار.","انسحاب اجتماعي أو تراجع واضح في الأداء."], ["Hearing voices or seeing things others do not.","Unusual, strongly held suspicious beliefs.","Confused speech or difficulty organising thoughts.","Social withdrawal or a marked decline in functioning."]),
      P("التقييم الطبي المبكر مهم لاستبعاد الأسباب الجسدية والدوائية وبدء العلاج المناسب. تحدث بهدوء ولا تجادل الشخص أو تسخر منه، وركّز على شعوره بالأمان.", "Early medical assessment is important to rule out physical or medication causes and begin appropriate care. Speak calmly, do not ridicule or argue, and focus on helping the person feel safe."),
      WARN("ارتباك مفاجئ، حمى، إصابة رأس، تسمم محتمل، أو أوامر صوتية بإيذاء النفس/الآخرين أو خطر مباشر: اطلب الطوارئ.", "Sudden confusion, fever, head injury, possible poisoning, voices commanding harm, or immediate danger require emergency care.")
    ],
    sources: ["NIMH", "NHS"]
  },
  {
    id: "eating-disorders",
    cat: "prevention", icon: "fa-utensils", min: 7,
    title: { ar: "اضطرابات الأكل وصورة الجسم", en: "Eating Disorders and Body Image" },
    summary: { ar: "علامات اضطرابات الأكل ومخاطرها الصحية وكيفية دعم الشخص.", en: "Warning signs of eating disorders, health risks and supportive ways to help." },
    body: [
      UL(["انشغال شديد بالوزن أو شكل الجسم أو السعرات.","تقييد الطعام أو نوبات أكل مع فقدان السيطرة.","التقيؤ المتعمد أو استخدام الملينات أو التمارين القهرية.","تجنب الوجبات أو الأكل سرًا أو تغير الوزن بسرعة.","دوخة أو إغماء أو ضعف أو اضطراب الدورة."], ["Intense preoccupation with weight, body shape or calories.","Restricting food or episodes of loss-of-control eating.","Self-induced vomiting, laxative misuse or compulsive exercise.","Skipping meals, eating secretly or rapid weight changes.","Dizziness, fainting, weakness or menstrual changes."]),
      P("اضطرابات الأكل حالات صحية جدية ويمكن علاجها. تجنب التعليقات عن الوزن أو اللوم، وشجع تقييمًا طبيًا ونفسيًا مبكرًا.", "Eating disorders are serious health conditions and are treatable. Avoid comments about weight or blame, and encourage early medical and psychological assessment."),
      WARN("الإغماء أو ألم الصدر أو الجفاف الشديد أو القيء الدموي أو الارتباك يستدعي الطوارئ.", "Fainting, chest pain, severe dehydration, vomiting blood or confusion require emergency care.")
    ],
    sources: ["NIMH", "NHS"]
  },
  {
    id: "mental-health-meds-general",
    cat: "prevention", icon: "fa-prescription-bottle", min: 7,
    title: { ar: "قواعد السلامة عند استخدام الأدوية النفسية", en: "Medication Safety for Mental Health Medicines" },
    summary: { ar: "قواعد مهمة للجرعات والمتابعة والتداخلات والتوقف الآمن.", en: "Key rules for dosing, monitoring, interactions and safe discontinuation." },
    body: [
      UL(["تناول الدواء كما وصفه الطبيب فقط، ولا تشارك دواءك مع أي شخص.","لا تضاعف الجرعة عند نسيانها؛ راجع النشرة أو اسأل الصيدلي لأن التعليمات تختلف.","لا توقف مضاد الاكتئاب أو مضاد الذهان أو مثبت المزاج أو البنزوديازيبين فجأة دون خطة طبية.","أخبر الطبيب بكل الأدوية والمكملات والأعشاب، وبالحمل أو الرضاعة إن انطبق.","تجنب الكحول والمخدرات، واسأل عن القيادة والنعاس والتداخلات.","احتفظ باسم الدواء والجرعة ووقت الاستخدام، واذهب للمتابعة والتحاليل المطلوبة.","أبلغ الطبيب عن أي تغير جديد في المزاج أو النوم أو السلوك أو أفكار إيذاء النفس."], ["Take medicines only as prescribed and never share them.","Do not double a missed dose; check the leaflet or ask a pharmacist because instructions differ.","Do not abruptly stop antidepressants, antipsychotics, mood stabilisers or benzodiazepines without a clinical plan.","Tell your clinician about all medicines, supplements, herbs, pregnancy or breastfeeding where relevant.","Avoid alcohol and recreational drugs; ask about driving, sedation and interactions.","Keep a record of medicine names, doses and timing, and attend recommended reviews and tests.","Report new changes in mood, sleep, behaviour or thoughts of self-harm."]),
      WARN("اشتباه جرعة زائدة أو صعوبة تنفس أو فقدان وعي أو تشنج أو حساسية شديدة: اتصل بالإسعاف 123 في مصر فورًا.", "Suspected overdose, breathing difficulty, unconsciousness, seizure or severe allergic reaction: call Egypt ambulance 123 immediately.")
    ],
    sources: ["NHS", "MedlinePlus", "NIMH"]
  },

  {
    id: "wound-care",
    cat: "homecare",
    icon: "fa-bandage",
    min: 4,
    title: {
      ar: "العناية بالجروح البسيطة في المنزل",
      en: "Caring for Minor Wounds at Home",
    },
    summary: {
      ar: "خطوات واضحة لتنظيف الجرح وحمايته، وعلامات الالتهاب التي تستدعي مراجعة الطبيب.",
      en: "Clear steps to clean and protect a wound, plus the infection signs that mean you should see a doctor.",
    },
    body: [
      H("الخطوات الأساسية", "The basic steps"),
      UL(
        [
          "اغسل يديك بالماء والصابون قبل لمس الجرح.",
          "أوقف النزيف بالضغط المباشر بشاش أو قماش نظيف لمدة 10 دقائق تقريبًا.",
          "اغسل الجرح بماء جارٍ نظيف لإزالة الأتربة، ونظّف الجلد المحيط به بماء وصابون خفيف.",
          "تجنّب وضع الماء الأكسجيني أو اليود أو الكحول داخل الجرح مباشرة لأنها قد تؤذي الأنسجة السليمة.",
          "غطِّ الجرح بضمادة نظيفة، وغيّرها يوميًا أو عند تبلّلها أو اتساخها.",
        ],
        [
          "Wash your hands with soap and water before touching the wound.",
          "Stop bleeding with firm, direct pressure using clean gauze or cloth for about 10 minutes.",
          "Rinse the wound under clean running water to remove dirt, and clean the surrounding skin with mild soap and water.",
          "Avoid putting hydrogen peroxide, iodine or alcohol directly into the wound — they can damage healthy tissue.",
          "Cover with a clean dressing and change it daily, or sooner if it gets wet or dirty.",
        ],
      ),
      H("علامات الالتهاب", "Signs of infection"),
      UL(
        [
          "زيادة الاحمرار أو التورم أو الألم بعد اليومين الأولين.",
          "سخونة حول الجرح، أو صديد، أو رائحة كريهة.",
          "خطوط حمراء تمتد من الجرح، أو ارتفاع في درجة الحرارة.",
        ],
        [
          "Redness, swelling or pain that increases after the first two days.",
          "Warmth around the wound, pus or a bad smell.",
          "Red streaks spreading from the wound, or a fever.",
        ],
      ),
      H("متى تراجع الطبيب؟", "When to see a doctor"),
      UL(
        [
          "جرح عميق أو مفتوح الحواف وقد يحتاج إلى غُرز.",
          "نزيف لم يتوقف بعد 10 دقائق من الضغط المستمر.",
          "عضّة حيوان أو إنسان.",
          "جرح ملوث بالتراب أو بجسم صدئ، أو مرّت سنوات على آخر جرعة منشّطة للتيتانوس (عادةً كل 10 سنوات، أو 5 سنوات للجروح الملوثة).",
        ],
        [
          "A deep or gaping wound that may need stitches.",
          "Bleeding that has not stopped after 10 minutes of steady pressure.",
          "An animal or human bite.",
          "A wound contaminated with soil or rusty objects, or a tetanus booster that is overdue (usually every 10 years, or 5 years for dirty wounds).",
        ],
      ),
    ],
    sources: ["NHS", "CDC", "RC"],
  },
  {
    id: "blood-pressure",
    cat: "chronic",
    icon: "fa-heart-pulse",
    min: 5,
    title: {
      ar: "كيف تقيس ضغط الدم في المنزل بدقة",
      en: "How to Measure Blood Pressure Accurately at Home",
    },
    summary: {
      ar: "تعليمات القياس الصحيح، وكيف تفهم القراءة، ومتى تكون القراءة المرتفعة حالة طارئة.",
      en: "The right technique, how to read the numbers, and when a high reading is an emergency.",
    },
    body: [
      H("قبل القياس", "Before you measure"),
      UL(
        [
          "لا تدخّن ولا تشرب القهوة ولا تمارس الرياضة قبل القياس بـ 30 دقيقة.",
          "أفرغ المثانة، ثم اجلس هادئًا لمدة 5 دقائق.",
          "اجلس على كرسي بظهر مسنود وقدمين مستويتين على الأرض دون تشبيك الساقين.",
          "ضع الذراع على طاولة بحيث يكون الكفّ في مستوى القلب.",
        ],
        [
          "No smoking, caffeine or exercise for 30 minutes beforehand.",
          "Empty your bladder, then sit quietly for 5 minutes.",
          "Sit on a chair with back support and feet flat on the floor — do not cross your legs.",
          "Rest your arm on a table so the cuff is at heart level.",
        ],
      ),
      H("أثناء القياس", "During the measurement"),
      UL(
        [
          "ضع الكفة على ذراع عارية وليس فوق الملابس، واستخدم المقاس المناسب للذراع.",
          "لا تتحدث ولا تتحرك أثناء القياس.",
          "خذ قراءتين بينهما دقيقة واحدة، وسجّلهما، ويُفضّل القياس في الوقت نفسه كل يوم.",
        ],
        [
          "Place the cuff on a bare upper arm (not over clothing) and use the correct cuff size.",
          "Do not talk or move while it inflates.",
          "Take two readings one minute apart, record both, and measure at the same time each day if possible.",
        ],
      ),
      H("فهم القراءة (للبالغين)", "Understanding the numbers (adults)"),
      UL(
        [
          "طبيعي: أقل من 120 / 80 ملم زئبق.",
          "مرتفع قليلًا: 120–129 مع انبساطي أقل من 80.",
          "ارتفاع المرحلة الأولى: 130–139 أو 80–89.",
          "ارتفاع المرحلة الثانية: 140 / 90 أو أكثر.",
          "الهدف الشخصي يحدده طبيبك حسب حالتك.",
        ],
        [
          "Normal: below 120 / 80 mmHg.",
          "Elevated: 120–129 with diastolic below 80.",
          "Stage 1 high: 130–139 or 80–89.",
          "Stage 2 high: 140 / 90 or more.",
          "Your personal target is set by your doctor.",
        ],
      ),
      WARN(
        "قراءة 180/120 أو أعلى مع ألم في الصدر أو ضيق تنفس أو ضعف في أحد الجانبين أو تغيّر في الرؤية أو الكلام تستدعي الاتصال بالإسعاف فورًا. بدون أعراض: ارتح 5 دقائق وأعد القياس، وإن بقيت القراءة مرتفعة فاتصل بطبيبك في نفس اليوم.",
        "A reading of 180/120 or higher with chest pain, shortness of breath, weakness on one side, or vision or speech changes needs an ambulance immediately. Without symptoms: rest 5 minutes and re-measure; if still high, contact your doctor the same day.",
      ),
    ],
    sources: ["AHA", "WHO"],
  },
  {
    id: "diabetes-care",
    cat: "chronic",
    icon: "fa-droplet",
    min: 6,
    title: {
      ar: "رعاية مريض السكري اليومية",
      en: "Daily Care for People with Diabetes",
    },
    summary: {
      ar: "متابعة السكر، والتعامل مع الهبوط، والعناية بالقدمين، والفحوصات الدورية المهمة.",
      en: "Monitoring glucose, handling low blood sugar, foot care, and the check-ups that matter.",
    },
    body: [
      H("متابعة السكر", "Monitoring glucose"),
      P(
        "يحدد الطبيب عدد مرات القياس ومستواك المستهدف. بشكل عام فإن سكر الصيام الطبيعي لغير المصابين يتراوح بين 70 و99 ملجم/ديسيلتر. سجّل قراءاتك لتعرضها على طبيبك في كل زيارة.",
        "Your doctor decides how often to test and your personal target. In people without diabetes, a normal fasting glucose is 70–99 mg/dL. Log your readings and bring them to every visit.",
      ),
      H(
        "هبوط السكر (أقل من 70 ملجم/ديسيلتر)",
        "Low blood sugar (below 70 mg/dL)",
      ),
      P(
        "الأعراض: رجفة، تعرّق، خفقان، جوع شديد، دوخة، تشوش. اتبع «قاعدة 15»:",
        "Symptoms: shakiness, sweating, fast heartbeat, hunger, dizziness, confusion. Follow the “rule of 15”:",
      ),
      UL(
        [
          "تناول 15 جرامًا من سكر سريع الامتصاص (3–4 أقراص جلوكوز، أو نصف كوب عصير نحو 120 مل، أو ملعقة كبيرة من السكر أو العسل).",
          "انتظر 15 دقيقة ثم أعد القياس.",
          "كرّر إذا بقيت القراءة أقل من 70، ثم تناول وجبة خفيفة.",
          "إذا فقد المريض الوعي أو لم يستطع البلع: لا تعطه شيئًا بالفم واتصل بالإسعاف فورًا.",
        ],
        [
          "Take 15 g of fast-acting sugar (3–4 glucose tablets, half a cup / about 120 ml of juice, or a tablespoon of sugar or honey).",
          "Wait 15 minutes and re-check.",
          "Repeat if still below 70, then have a snack or meal.",
          "If the person is unconscious or cannot swallow: give nothing by mouth and call an ambulance immediately.",
        ],
      ),
      H("العناية بالقدمين", "Foot care"),
      UL(
        [
          "افحص قدميك يوميًا (استعن بمرآة أو بشخص آخر) بحثًا عن جروح أو فقاعات أو احمرار.",
          "اغسلهما وجفّفهما جيدًا خاصة بين الأصابع، وليّنهما بكريم مرطب (دون وضعه بين الأصابع).",
          "لا تمشِ حافيًا، واختر حذاءً مريحًا وجوارب قطنية.",
          "راجع الطبيب فورًا عند أي جرح لا يلتئم خلال أيام.",
        ],
        [
          "Check your feet daily (use a mirror or ask someone) for cuts, blisters or redness.",
          "Wash and dry them well, especially between the toes, and moisturise (but not between the toes).",
          "Never walk barefoot; wear comfortable shoes and cotton socks.",
          "See a doctor right away for any wound that does not start healing within a few days.",
        ],
      ),
      H("الفحوصات الدورية", "Regular check-ups"),
      P(
        "عادةً: السكر التراكمي (HbA1c) كل 3–6 أشهر، وفحص العين سنويًا، وفحوصات الكلى والدهون وضغط الدم وفحص القدم. لا تغيّر جرعات الأدوية أو الإنسولين دون استشارة الطبيب.",
        "Typically: HbA1c every 3–6 months, an eye exam yearly, plus kidney, cholesterol, blood pressure and foot checks. Never change medicine or insulin doses without your doctor’s advice.",
      ),
    ],
    sources: ["ADA", "WHO", "NHS"],
  },
  {
    id: "healthy-nutrition",
    cat: "nutrition",
    icon: "fa-apple-whole",
    min: 4,
    title: {
      ar: "التغذية الصحية: قواعد بسيطة لكل يوم",
      en: "Healthy Eating: Simple Rules for Every Day",
    },
    summary: {
      ar: "توصيات منظمة الصحة العالمية للخضروات والملح والسكر والدهون بأمثلة من المطبخ المصري.",
      en: "WHO recommendations for vegetables, salt, sugar and fats, with everyday examples.",
    },
    body: [
      UL(
        [
          "الخضروات والفاكهة: 400 جرام على الأقل يوميًا (نحو 5 حصص). مثال: طبق سلطة + حبتا فاكهة.",
          "الحبوب الكاملة والبقوليات: اختر الخبز البلدي الكامل، والعدس والفول والحمص بدل الأطعمة المكررة.",
          "الملح: أقل من 5 جرامات يوميًا (ملعقة صغيرة). الملح المخفي في الجبن القريش والمخللات والمرق الجاهز واللحوم المصنّعة.",
          "السكريات الحرة: أقل من 10% من الطاقة اليومية، والأفضل أقل من 5%. قلّل المشروبات الغازية والعصائر المحلّاة والحلويات.",
          "الدهون: لا تتجاوز 30% من الطاقة، وفضّل زيت الزيتون أو الزيوت النباتية على السمن والدهون المهدرجة، وتجنّب الدهون المتحولة.",
          "الماء: اجعله مشروبك الأساسي، ويحتاج معظم البالغين إلى نحو 6–8 أكواب يوميًا حسب النشاط والطقس.",
        ],
        [
          "Fruit and vegetables: at least 400 g a day (about 5 portions) — for example a plate of salad plus two pieces of fruit.",
          "Whole grains and legumes: choose whole-wheat baladi bread, lentils, fava beans and chickpeas over refined foods.",
          "Salt: under 5 g a day (one teaspoon). Hidden salt is in salty cheese, pickles, stock cubes and processed meats.",
          "Free sugars: under 10% of daily energy, ideally under 5%. Cut back on soft drinks, sweetened juices and sweets.",
          "Fats: no more than 30% of energy; prefer olive or vegetable oils over ghee and hydrogenated fats, and avoid trans fats.",
          "Water: make it your main drink — most adults need about 6–8 cups a day depending on activity and weather.",
        ],
      ),
      TIP(
        "طبق متوازن: نصفه خضروات، وربعه بروتين (سمك، دجاج، بقوليات، بيض)، وربعه نشويات كاملة.",
        "A balanced plate: half vegetables, a quarter protein (fish, poultry, legumes, eggs) and a quarter whole-grain starch.",
      ),
      P(
        "إذا كان لديك مرض مزمن (سكري، كلى، ضغط) فاسأل طبيبك أو اختصاصي التغذية عن نظام يناسب حالتك.",
        "If you have a chronic condition (diabetes, kidney disease, high blood pressure), ask your doctor or dietitian for a plan that suits you.",
      ),
    ],
    sources: ["WHO", "NHS"],
  },
  {
    id: "after-surgery",
    cat: "recovery",
    icon: "fa-hospital-user",
    min: 5,
    title: {
      ar: "الرعاية في المنزل بعد العمليات الجراحية",
      en: "Home Care After Surgery",
    },
    summary: {
      ar: "كيف تدعم التعافي، وما علامات الخطر التي تتطلب الاتصال بالطبيب أو الإسعاف.",
      en: "How to support recovery and the warning signs that need a call to your doctor or an ambulance.",
    },
    body: [
      P(
        "اتبع دائمًا تعليمات الخروج من المستشفى المكتوبة من الجراح، فهي تتقدّم على أي إرشادات عامة.",
        "Always follow the written discharge instructions from your surgeon — they override any general advice.",
      ),
      H("لتعافٍ أفضل", "To recover well"),
      UL(
        [
          "حافظ على الجرح نظيفًا وجافًا وغيّر الضمادة كما أُرشدت، ولا تستحم بما يبل الجرح إلا إذا سُمح لك.",
          "تناول مسكنات الألم في مواعيدها كما وصفها الطبيب ولا تنتظر حتى يشتد الألم.",
          "تحرّك مبكرًا: المشي القصير المتكرر (بإذن الجراح) يقلل خطر الجلطات والتهاب الرئة.",
          "تنفّس بعمق وأسعل برفق مع ضم وسادة على موضع الجرح، خاصة بعد جراحات البطن والصدر.",
          "اشرب سوائل كافية وتناول بروتينًا (بيض، سمك، دجاج، بقوليات) لدعم التئام الجرح.",
          "تجنّب التدخين، ولا ترفع أوزانًا ثقيلة ولا تقد السيارة قبل أن يسمح لك الطبيب.",
        ],
        [
          "Keep the wound clean and dry, change dressings as instructed, and do not soak it unless you are told you can.",
          "Take pain medicine on schedule as prescribed — do not wait until pain becomes severe.",
          "Move early: short, frequent walks (with your surgeon’s approval) reduce the risk of clots and chest infection.",
          "Breathe deeply and cough gently while holding a pillow over the incision, especially after abdominal or chest surgery.",
          "Drink enough fluids and eat protein (eggs, fish, chicken, legumes) to support healing.",
          "Avoid smoking, heavy lifting and driving until your doctor clears you.",
        ],
      ),
      H("اتصل بالطبيب إذا ظهر", "Call your doctor if you notice"),
      UL(
        [
          "حرارة 38 درجة مئوية أو أكثر، أو قشعريرة.",
          "احمرار أو تورم أو صديد أو رائحة كريهة من الجرح، أو انفتاح حواف الجرح.",
          "نزيف يبلل الضمادة، أو ألم شديد لا تسيطر عليه المسكنات.",
          "تورم أو ألم أو احمرار في الساق (قد يدل على جلطة).",
          "قيء متكرر لا تستطيع معه شرب السوائل، أو عدم التبول لمدة طويلة.",
        ],
        [
          "A temperature of 38 °C or higher, or chills.",
          "Redness, swelling, pus or a bad smell from the wound, or edges that open up.",
          "Bleeding that soaks the dressing, or severe pain not controlled by medicine.",
          "Swelling, pain or redness in a leg (could be a clot).",
          "Repeated vomiting so you cannot keep fluids down, or not passing urine for a long time.",
        ],
      ),
      WARN(
        "ألم في الصدر أو ضيق مفاجئ في التنفس أو سعال مصحوب بدم: اتصل بالإسعاف فورًا.",
        "Chest pain, sudden shortness of breath or coughing up blood: call an ambulance immediately.",
      ),
    ],
    sources: ["NHS", "WHO"],
  },
  {
    id: "medication-safety",
    cat: "prevention",
    icon: "fa-pills",
    min: 4,
    title: { ar: "استخدام الأدوية بأمان", en: "Using Medicines Safely" },
    summary: {
      ar: "عادات بسيطة تقلل الأخطاء الدوائية وتحمي المريض وأسرته.",
      en: "Simple habits that reduce medication errors and protect you and your family.",
    },
    body: [
      UL(
        [
          "خذ الدواء بالجرعة والمواعيد التي حدّدها الطبيب، واقرأ النشرة الداخلية.",
          "احتفظ بقائمة محدثة بكل أدويتك (بما فيها الأعشاب والمكملات) وأحضرها في كل زيارة طبية.",
          "اسأل الصيدلي عن التداخلات الدوائية قبل إضافة أي دواء جديد أو عشب.",
          "لا تشارك أدويتك مع غيرك ولا تستعمل دواءً وُصف لشخص آخر.",
          "إذا نسيت جرعة فراجع النشرة أو الصيدلي؛ لا تضاعف الجرعة التالية دون نصيحة.",
          "أتمّ المضاد الحيوي كما وصفه الطبيب ولا تستخدمه من تلقاء نفسك لنزلات البرد.",
          "لا توقف أدوية الضغط أو السكر أو القلب فجأة حتى لو تحسنت حالتك دون استشارة الطبيب.",
          "احفظ الأدوية في مكان جاف وبارد بعيدًا عن متناول الأطفال، وتحقق من تاريخ الصلاحية.",
          "استخدم علبة تنظيم الأدوية الأسبوعية وتذكيرات الموقع لتجنب النسيان.",
        ],
        [
          "Take medicines at the dose and times your doctor set, and read the leaflet.",
          "Keep an up-to-date list of every medicine (including herbs and supplements) and bring it to each appointment.",
          "Ask your pharmacist about interactions before adding any new medicine or herb.",
          "Never share your medicines or use ones prescribed for someone else.",
          "If you miss a dose, check the leaflet or ask a pharmacist; do not double the next dose without advice.",
          "Finish antibiotics as prescribed and never use them on your own for colds.",
          "Do not suddenly stop blood pressure, diabetes or heart medicines, even if you feel better, without your doctor’s advice.",
          "Store medicines somewhere cool and dry, out of children’s reach, and check expiry dates.",
          "Use a weekly pill organiser and the reminder tool on this site to avoid missed doses.",
        ],
      ),
    ],
    sources: ["WHO", "NHS"],
  },
  {
    id: "stay-active",
    cat: "nutrition",
    icon: "fa-person-walking",
    min: 3,
    title: {
      ar: "النشاط البدني الآمن لكل الأعمار",
      en: "Staying Physically Active Safely",
    },
    summary: {
      ar: "كم تحتاج من الحركة أسبوعيًا؟ وكيف تبدأ بأمان حتى لو كنت مريضًا أو كبيرًا في السن.",
      en: "How much movement you need each week and how to start safely, even with health conditions or in older age.",
    },
    body: [
      H(
        "توصيات منظمة الصحة العالمية للبالغين (18–64 سنة)",
        "WHO recommendations for adults (18–64)",
      ),
      UL(
        [
          "من 150 إلى 300 دقيقة أسبوعيًا من نشاط متوسط الشدة (مثل المشي السريع)، أو 75–150 دقيقة من نشاط شديد.",
          "تمارين تقوية العضلات يومين أو أكثر في الأسبوع.",
          "قلّل الجلوس الطويل واستبدله بحركة خفيفة.",
        ],
        [
          "150–300 minutes a week of moderate activity (such as brisk walking), or 75–150 minutes of vigorous activity.",
          "Muscle-strengthening exercises on 2 or more days a week.",
          "Reduce long periods of sitting and replace them with light movement.",
        ],
      ),
      H("كبار السن (65 سنة فأكثر)", "Older adults (65+)"),
      P(
        "نفس التوصيات تقريبًا مع إضافة تمارين التوازن والتنسيق 3 أيام أسبوعيًا للوقاية من السقوط، ومع التكيّف حسب القدرة.",
        "The same targets apply, plus balance and coordination exercises on 3 days a week to prevent falls, adapted to ability.",
      ),
      H("ابدأ بأمان", "Start safely"),
      UL(
        [
          "ابدأ ببطء وزد المدة تدريجيًا؛ أي حركة أفضل من لا شيء.",
          "اختبار الكلام: يجب أن تقدر على الحديث أثناء النشاط المتوسط.",
          "استشر طبيبك أولًا إذا كنت مصابًا بمرض قلب أو سكري أو ضغط أو بعد عملية.",
          "توقف فورًا واطلب المساعدة عند ألم أو ضغط في الصدر أو دوخة شديدة أو ضيق تنفس غير معتاد.",
        ],
        [
          "Start slowly and build up gradually; any movement is better than none.",
          "Talk test: you should be able to talk during moderate activity.",
          "Check with your doctor first if you have heart disease, diabetes, high blood pressure or recent surgery.",
          "Stop immediately and seek help for chest pain or pressure, severe dizziness or unusual breathlessness.",
        ],
      ),
    ],
    sources: ["WHO"],
  },
  {
    id: "pressure-sores",
    cat: "homecare",
    icon: "fa-bed-pulse",
    min: 4,
    title: {
      ar: "الوقاية من قرح الفراش لدى المريض طريح الفراش",
      en: "Preventing Pressure Sores in Bedridden Patients",
    },
    summary: {
      ar: "تغيير الوضعية وفحص الجلد والتغذية: أهم خطوات حماية الجلد أثناء الرعاية المنزلية.",
      en: "Repositioning, skin checks and nutrition: the key steps to protect skin during home care.",
    },
    body: [
      P(
        "تظهر قرح الفراش عندما يستمر الضغط على منطقة من الجلد لفترة طويلة، وأكثر الأماكن عرضة لها: أسفل الظهر وعظمة الذيل والكعبان والوركان ولوحا الكتف والمرفقان.",
        "Pressure sores develop when pressure stays on one area of skin for too long. The most common places are the lower back, tailbone, heels, hips, shoulder blades and elbows.",
      ),
      H("كيف تمنعها؟", "How to prevent them"),
      UL(
        [
          "غيّر وضعية المريض بانتظام (غالبًا كل ساعتين في السرير، وكل ساعة إذا كان جالسًا على كرسي)، ما لم يحدد الطبيب غير ذلك.",
          "ارفع المريض ولا تسحبه على الملاءة لتجنب الاحتكاك.",
          "ضع وسائد بين الركبتين وتحت الساقين بحيث لا تلامس الكعبان السرير.",
          "اجعل الجلد نظيفًا وجافًا، ونظّفه فورًا بعد البول أو البراز، وجفّفه برفق دون فرك.",
          "حافظ على ملاءات مشدودة خالية من الثنيات والفتات.",
          "قدّم تغذية كافية غنية بالبروتين وسوائل كافية؛ واسأل عن مرتبة هوائية مخففة للضغط.",
        ],
        [
          "Change the patient’s position regularly (often every 2 hours in bed and every hour if sitting), unless the doctor advises otherwise.",
          "Lift rather than drag the patient across the sheet to avoid friction.",
          "Place pillows between the knees and under the calves so the heels float off the bed.",
          "Keep skin clean and dry; clean right after urine or stool and pat dry without rubbing.",
          "Keep sheets tight and free from wrinkles and crumbs.",
          "Provide enough protein and fluids, and ask about a pressure-relieving mattress.",
        ],
      ),
      H("افحص الجلد يوميًا", "Check the skin daily"),
      P(
        "أول علامة منطقة حمراء لا يزول لونها عند الضغط عليها بالإصبع. عند ظهورها: أزل الضغط عنها فورًا وأبلغ الممرض أو الطبيب. إذا ظهر جلد مفتوح أو فقاعة أو لون داكن فاطلب رعاية تمريضية فورًا.",
        "The first sign is a red area that does not fade when pressed. If you see one, take pressure off it immediately and tell the nurse or doctor. Open skin, a blister or dark discolouration needs nursing care promptly.",
      ),
    ],
    sources: ["NHS", "WHO"],
  },
  {
    id: "hand-hygiene",
    cat: "prevention",
    icon: "fa-hands-bubbles",
    min: 3,
    title: {
      ar: "نظافة اليدين: أبسط وسيلة للوقاية من العدوى",
      en: "Hand Hygiene: The Simplest Way to Prevent Infection",
    },
    summary: {
      ar: "متى وكيف تغسل يديك أو تستخدم المطهر الكحولي بشكل صحيح.",
      en: "When and how to wash your hands or use alcohol rub correctly.",
    },
    body: [
      H("متى تغسل يديك؟", "When to clean your hands"),
      UL(
        [
          "قبل تحضير الطعام وقبل الأكل.",
          "بعد استخدام الحمّام أو تغيير الحفاضات.",
          "قبل وبعد رعاية مريض أو لمس جرح أو تغيير ضمادة.",
          "بعد السعال أو العطس أو مسح الأنف، وبعد لمس الحيوانات أو القمامة.",
        ],
        [
          "Before preparing food and before eating.",
          "After using the toilet or changing nappies.",
          "Before and after caring for a sick person or touching a wound or dressing.",
          "After coughing, sneezing or blowing your nose, and after touching animals or rubbish.",
        ],
      ),
      H("الطريقة الصحيحة", "The right technique"),
      UL(
        [
          "ابلّل اليدين وضع الصابون وافرك الكفّين وظهر اليد وبين الأصابع والإبهام والأظافر.",
          "استمر في الفرك والغسل مدة 40–60 ثانية تقريبًا، ثم اشطف وجفف بمنشفة نظيفة أو ورق.",
          "المطهر الكحولي (60% كحول على الأقل) يكفي 20–30 ثانية عندما لا تكون اليدان متسختين بشكل ظاهر.",
          "إذا كانت اليدان متسختين أو ملوثتين فاستخدم الماء والصابون.",
        ],
        [
          "Wet your hands, apply soap and rub palms, backs of hands, between fingers, thumbs and nails.",
          "Wash for about 40–60 seconds in total, rinse, and dry with a clean towel or paper.",
          "Alcohol-based rub (at least 60% alcohol) takes 20–30 seconds when hands are not visibly dirty.",
          "If hands are visibly dirty or soiled, use soap and water instead.",
        ],
      ),
    ],
    sources: ["WHO", "CDC"],
  },
  {
    id: "managing-fever",
    cat: "homecare",
    icon: "fa-temperature-half",
    min: 3,
    title: { ar: "التعامل مع الحمّى في المنزل", en: "Managing Fever at Home" },
    summary: {
      ar: "متى تعتبر الحرارة حمّى؟ وماذا تفعل، ومتى تطلب المساعدة الطبية؟",
      en: "When is a temperature a fever, what can you do, and when should you get medical help?",
    },
    body: [
      P(
        "تُعتبر الحمّى عادةً عند 38 درجة مئوية فأكثر. هي استجابة طبيعية للعدوى وليست مرضًا بحد ذاتها.",
        "A fever is generally a temperature of 38 °C or higher. It is a normal response to infection, not an illness in itself.",
      ),
      H("ما يمكنك فعله", "What you can do"),
      UL(
        [
          "ارتح واشرب سوائل بكثرة لتجنب الجفاف.",
          "ارتدِ ملابس خفيفة واحرص على غرفة معتدلة الحرارة.",
          "يمكن استخدام خافض حرارة مثل الباراسيتامول لراحة المريض، مع الالتزام بالجرعة المكتوبة على العبوة أو التي حددها الطبيب أو الصيدلي، خصوصًا للأطفال وكبار السن ومرضى الكبد والكلى.",
          "لا تستخدم الكمادات الباردة جدًا أو الكحول على الجلد.",
        ],
        [
          "Rest and drink plenty of fluids to avoid dehydration.",
          "Wear light clothing and keep the room comfortably cool.",
          "A fever reducer such as paracetamol may be used for comfort, following the dose on the label or from your doctor or pharmacist — especially for children, older adults and people with liver or kidney disease.",
          "Do not use ice-cold compresses or rubbing alcohol on the skin.",
        ],
      ),
      H("اطلب المساعدة الطبية إذا", "Get medical help if"),
      UL(
        [
          "كان عمر الطفل أقل من 3 أشهر وظهرت عليه أي حمّى (38° أو أكثر): فورًا.",
          "استمرت الحمّى أكثر من 3 أيام أو عادت بعد أن زالت.",
          "ترافقت مع تيبّس الرقبة أو صداع شديد أو طفح جلدي أو ارتباك أو نعاس شديد أو صعوبة في التنفس أو تشنجات.",
          "ظهرت علامات جفاف (قلة التبول، جفاف الفم، دوخة) أو كان المريض كبيرًا في السن أو مصابًا بمرض مزمن أو مناعة ضعيفة.",
        ],
        [
          "A baby younger than 3 months has any fever (38 °C or above): immediately.",
          "The fever lasts more than 3 days or returns after settling.",
          "It comes with a stiff neck, severe headache, rash, confusion, extreme drowsiness, difficulty breathing or seizures.",
          "There are signs of dehydration (little urine, dry mouth, dizziness), or the person is elderly, has a chronic illness or a weak immune system.",
        ],
      ),
    ],
    sources: ["NHS", "CDC"],
  },
];

/* ---------- Common diseases guide ---------- */
window.DISEASES = [

  {
    id: "anxiety-disorder", icon: "fa-brain",
    name: { ar: "اضطرابات القلق", en: "Anxiety Disorders" },
    overview: { ar: "مجموعة حالات قد تتضمن خوفًا أو قلقًا مفرطًا ومستمرًا يؤثر في الحياة اليومية. القلق الطبيعي لا يعني بالضرورة وجود اضطراب.", en: "A group of conditions involving excessive or persistent fear or worry that interferes with daily life. Everyday anxiety does not automatically mean a disorder." },
    symptoms: { ar: ["قلق يصعب التحكم فيه","تململ وتوتر عضلي","خفقان أو تعرّق أو رجفة","اضطراب النوم والتركيز","تجنب مواقف بسبب الخوف"], en: ["Hard-to-control worry","Restlessness and muscle tension","Palpitations, sweating or trembling","Sleep and concentration problems","Avoiding situations due to fear"] },
    risk: { ar: ["ضغوط أو تجارب صعبة","تاريخ عائلي أو عوامل بيولوجية","بعض الحالات الصحية أو الأدوية"], en: ["Stressful or difficult experiences","Family history or biological factors","Some health conditions or medicines"] },
    prevention: { ar: ["نوم منتظم ونشاط بدني","تقليل الكافيين والمنبهات","تعلم مهارات الاسترخاء","طلب دعم نفسي مبكر"], en: ["Regular sleep and physical activity","Reduce caffeine and stimulants","Learn relaxation skills","Seek early psychological support"] },
    seek: { ar: ["إذا استمر القلق أو عطّل الحياة، اطلب تقييمًا متخصصًا.","نوبة أولى مع ألم صدر أو إغماء أو ضيق نفس شديد تحتاج تقييمًا عاجلًا.","خطر إيذاء النفس حالة طارئة."], en: ["Seek professional assessment if anxiety persists or disrupts life.","A first episode with chest pain, fainting or severe breathlessness needs urgent assessment.","Risk of self-harm is an emergency."] }
  },
  {
    id: "depression", icon: "fa-cloud-rain",
    name: { ar: "الاكتئاب", en: "Depression" },
    overview: { ar: "حالة صحية تؤثر في المزاج والتفكير والطاقة والقدرة على أداء الأنشطة، ويمكن علاجها. ليست ضعفًا في الشخصية.", en: "A health condition affecting mood, thinking, energy and daily functioning. It is treatable and is not a character weakness." },
    symptoms: { ar: ["حزن أو فراغ مستمر","فقدان الاهتمام والمتعة","تعب واضطراب النوم أو الشهية","الشعور بالذنب أو اليأس","ضعف التركيز","أفكار الموت أو إيذاء النفس"], en: ["Persistent sadness or emptiness","Loss of interest or pleasure","Fatigue and sleep or appetite changes","Guilt or hopelessness","Poor concentration","Thoughts of death or self-harm"] },
    risk: { ar: ["تاريخ شخصي أو عائلي","ضغوط أو فقد أو صدمات","بعض الأمراض المزمنة أو الأدوية","العزلة وقلة الدعم"], en: ["Personal or family history","Stress, loss or trauma","Some chronic illnesses or medicines","Isolation and limited support"] },
    prevention: { ar: ["التواصل الاجتماعي والدعم","روتين نوم ونشاط منتظم","طلب المساعدة عند بداية الأعراض","تجنب الكحول والمواد المخدرة"], en: ["Social connection and support","Regular sleep and activity routine","Seek help when symptoms begin","Avoid alcohol and recreational substances"] },
    seek: { ar: ["أعراض مستمرة أسبوعين أو أكثر أو تؤثر في الحياة: راجع مختصًا.","أفكار أو خطة لإيذاء النفس: لا تبقَ وحدك واطلب الطوارئ فورًا."], en: ["Symptoms lasting two weeks or more or affecting daily life: consult a professional.","Thoughts or a plan to self-harm: do not stay alone and seek emergency help immediately."] }
  },
  {
    id: "bipolar-disorder", icon: "fa-wave-square",
    name: { ar: "اضطراب ثنائي القطب", en: "Bipolar Disorder" },
    overview: { ar: "اضطراب مزاجي يتضمن نوبات واضحة من تغير المزاج والطاقة والنشاط، وقد تشمل الهوس أو الهوس الخفيف والاكتئاب.", en: "A mood disorder involving distinct episodes of changes in mood, energy and activity, including mania or hypomania and depression." },
    symptoms: { ar: ["قلة الحاجة للنوم مع طاقة مرتفعة","أفكار متسارعة وكلام سريع","اندفاع أو مخاطرة غير معتادة","نوبات اكتئاب وفقدان المتعة","تغير واضح في الأداء اليومي"], en: ["Reduced need for sleep with high energy","Racing thoughts and rapid speech","Unusual impulsivity or risk-taking","Depressive episodes and loss of pleasure","Marked changes in daily functioning"] },
    risk: { ar: ["تاريخ عائلي","عوامل بيولوجية","الضغوط وقلة النوم قد تؤثر في النوبات"], en: ["Family history","Biological factors","Stress and sleep disruption may affect episodes"] },
    prevention: { ar: ["الالتزام بخطة الطبيب","تنظيم النوم وتجنب السهر","تسجيل المزاج والطاقة","عدم إيقاف العلاج ذاتيًا"], en: ["Follow the clinician's treatment plan","Keep a regular sleep schedule","Track mood and energy","Never stop treatment independently"] },
    seek: { ar: ["نشاط شديد مع قلة نوم وسلوك خطر أو ذهان: تقييم عاجل.","أفكار إيذاء النفس أو العجز عن الحفاظ على السلامة: طوارئ."], en: ["Severe high activity with little sleep, risky behaviour or psychosis: urgent assessment.","Self-harm thoughts or inability to stay safe: emergency care."] }
  },
  {
    id: "ptsd", icon: "fa-shield-heart",
    name: { ar: "اضطراب ما بعد الصدمة", en: "Post-Traumatic Stress Disorder (PTSD)" },
    overview: { ar: "قد يظهر بعد التعرض لحدث صادم، ويؤثر في الذاكرة والمشاعر والنوم والإحساس بالأمان. ليس كل من يمر بصدمة يصاب به.", en: "May develop after a traumatic event and affect memories, emotions, sleep and sense of safety. Not everyone exposed to trauma develops PTSD." },
    symptoms: { ar: ["كوابيس أو ذكريات اقتحامية","تجنب ما يذكّر بالحدث","فرط اليقظة والفزع","اضطراب النوم أو الانفصال العاطفي"], en: ["Nightmares or intrusive memories","Avoiding reminders of the event","Hypervigilance and being easily startled","Sleep problems or emotional detachment"] },
    risk: { ar: ["شدة أو تكرار الصدمة","غياب الدعم بعد الحدث","تاريخ سابق لصعوبات نفسية"], en: ["Severity or repeated trauma","Limited support after the event","Previous mental health difficulties"] },
    prevention: { ar: ["الدعم الآمن دون ضغط","طلب مساعدة متخصصة عند استمرار الأعراض","الحفاظ على الروتين والتواصل"], en: ["Safe support without pressure","Seek specialist help if symptoms persist","Maintain routines and connection"] },
    seek: { ar: ["أعراض مستمرة أو معطلة للحياة: تقييم نفسي.","خطر إيذاء النفس أو الآخرين: طوارئ."], en: ["Persistent or disabling symptoms: mental-health assessment.","Risk of harm to self or others: emergency care."] }
  },
  {
    id: "ocd", icon: "fa-arrows-rotate",
    name: { ar: "الوسواس القهري", en: "Obsessive-Compulsive Disorder (OCD)" },
    overview: { ar: "يتضمن وساوس متكررة غير مرغوبة وأفعالًا قهرية أو طقوسًا ذهنية لتخفيف الضيق، وقد تستهلك وقتًا وتعطل الحياة.", en: "Involves unwanted recurring obsessions and compulsions or mental rituals used to reduce distress, which can be time-consuming and disruptive." },
    symptoms: { ar: ["أفكار اقتحامية متكررة","غسل أو فحص أو عد متكرر","ضيق عند مقاومة الطقوس","تأثير في الدراسة أو العمل والعلاقات"], en: ["Recurring intrusive thoughts","Repeated washing, checking or counting","Distress when resisting rituals","Impact on work, study or relationships"] },
    risk: { ar: ["عوامل وراثية وبيولوجية","ضغوط قد تزيد الأعراض","قد يبدأ في مراحل عمرية مختلفة"], en: ["Genetic and biological factors","Stress may worsen symptoms","Can begin at different ages"] },
    prevention: { ar: ["طلب تقييم متخصص","العلاج المعرفي السلوكي المتخصص","الدعم دون لوم أو سخرية"], en: ["Seek specialist assessment","Specialist cognitive behavioural therapy","Support without blame or ridicule"] },
    seek: { ar: ["إذا استهلكت الأعراض وقتًا كبيرًا أو عطلت الحياة، اطلب المساعدة."], en: ["Seek help if symptoms take substantial time or disrupt daily life."] }
  },
  {
    id: "psychosis", icon: "fa-eye",
    name: { ar: "الذهان", en: "Psychosis" },
    overview: { ar: "مجموعة أعراض قد تؤثر في إدراك الواقع، مثل الهلوسة أو الأوهام أو التفكير والكلام المشوش. توجد أسباب نفسية وطبية ودوائية متعددة.", en: "A group of symptoms affecting perception of reality, such as hallucinations, delusions or disorganised thinking and speech. Psychiatric, medical and medication-related causes are possible." },
    symptoms: { ar: ["سماع أو رؤية أشياء لا يدركها الآخرون","اعتقادات غير معتادة وثابتة","كلام أو تفكير مشوش","انسحاب أو تراجع واضح في الأداء"], en: ["Hearing or seeing things others do not","Unusual fixed beliefs","Disorganised speech or thinking","Withdrawal or marked decline in functioning"] },
    risk: { ar: ["حالات نفسية معينة","بعض الأمراض أو الأدوية","مواد مخدرة أو حرمان شديد من النوم"], en: ["Certain mental-health conditions","Some illnesses or medicines","Substances or severe sleep deprivation"] },
    prevention: { ar: ["التقييم المبكر","تجنب المواد المخدرة","الالتزام بالعلاج والمتابعة"], en: ["Early assessment","Avoid recreational substances","Follow treatment and monitoring"] },
    seek: { ar: ["ظهور مفاجئ أو ارتباك مع حمى أو إصابة رأس: طوارئ.","أفكار أو أوامر بإيذاء النفس أو الآخرين: اطلب مساعدة عاجلة."], en: ["Sudden onset or confusion with fever or head injury: emergency care.","Thoughts or commands to harm self or others: seek urgent help."] }
  },
  {
    id: "eating-disorder", icon: "fa-utensils",
    name: { ar: "اضطرابات الأكل", en: "Eating Disorders" },
    overview: { ar: "حالات صحية خطيرة تتضمن اضطرابًا في سلوك الأكل أو صورة الجسم، ويمكن أن تؤثر في القلب والهضم والتغذية والصحة النفسية.", en: "Serious health conditions involving disturbed eating behaviours or body image that can affect the heart, digestion, nutrition and mental health." },
    symptoms: { ar: ["تقييد الطعام أو الخوف الشديد من زيادة الوزن","نوبات أكل مع فقدان السيطرة","التقيؤ المتعمد أو إساءة استخدام الملينات","دوخة أو إغماء أو تغير سريع في الوزن"], en: ["Food restriction or intense fear of weight gain","Binge eating with loss of control","Self-induced vomiting or laxative misuse","Dizziness, fainting or rapid weight change"] },
    risk: { ar: ["عوامل نفسية وبيولوجية واجتماعية","التنمر والضغط المرتبط بصورة الجسم"], en: ["Psychological, biological and social factors","Bullying and body-image pressure"] },
    prevention: { ar: ["لغة داعمة غير مرتبطة بالوزن","تقييم مبكر من فريق متخصص","تجنب الحميات القاسية غير الموصوفة"], en: ["Supportive language not focused on weight","Early assessment by a specialist team","Avoid extreme unsupervised diets"] },
    seek: { ar: ["إغماء أو ألم صدر أو جفاف شديد أو قيء دموي: طوارئ.","أي سلوك أكل مؤذٍ أو اضطراب مستمر يستحق تقييمًا طبيًا."], en: ["Fainting, chest pain, severe dehydration or vomiting blood: emergency care.","Any harmful eating behaviour or persistent disturbance deserves medical assessment."] }
  },

  {
    id: "diabetes",
    icon: "fa-droplet",
    name: { ar: "السكري من النوع الثاني", en: "Type 2 Diabetes" },
    overview: {
      ar: "حالة مزمنة يرتفع فيها سكر الدم لأن الجسم لا يستخدم الإنسولين بكفاءة. يمكن التحكم بها وتأخير مضاعفاتها بنمط الحياة والعلاج المنتظم.",
      en: "A long-term condition in which blood sugar is high because the body does not use insulin effectively. It can be controlled and complications delayed with lifestyle changes and regular treatment.",
    },
    symptoms: {
      ar: [
        "عطش شديد وكثرة التبول",
        "إرهاق وتعب",
        "تشوش الرؤية",
        "بطء التئام الجروح",
        "تنميل أو وخز في القدمين",
        "قد لا توجد أعراض في البداية",
      ],
      en: [
        "Increased thirst and frequent urination",
        "Fatigue",
        "Blurred vision",
        "Slow-healing wounds",
        "Tingling or numbness in the feet",
        "There may be no symptoms at first",
      ],
    },
    risk: {
      ar: [
        "زيادة الوزن وخاصة دهون البطن",
        "قلة الحركة",
        "تاريخ عائلي",
        "العمر فوق 45 سنة",
        "سكري الحمل سابقًا",
      ],
      en: [
        "Overweight, especially belly fat",
        "Physical inactivity",
        "Family history",
        "Age over 45",
        "Previous gestational diabetes",
      ],
    },
    prevention: {
      ar: [
        "الحفاظ على وزن صحي",
        "نشاط بدني منتظم",
        "غذاء متوازن قليل السكريات",
        "فحص السكر دوريًا بعد سن 40 أو عند وجود عوامل خطورة",
      ],
      en: [
        "Maintain a healthy weight",
        "Regular physical activity",
        "Balanced, low-sugar diet",
        "Regular glucose screening after 40 or with risk factors",
      ],
    },
    seek: {
      ar: [
        "أعراض السكري المذكورة أو قراءة سكر مرتفعة متكررة: راجع الطبيب لإجراء الفحوصات.",
        "طوارئ: قيء وعطش شديد مع نعاس أو ارتباك أو رائحة فاكهية للنفَس، أو هبوط سكر مع فقدان الوعي.",
      ],
      en: [
        "Diabetes symptoms or repeated high readings: see a doctor for testing.",
        "Emergency: vomiting and extreme thirst with drowsiness, confusion or fruity-smelling breath, or low blood sugar with loss of consciousness.",
      ],
    },
  },
  {
    id: "hypertension",
    icon: "fa-heart-pulse",
    name: { ar: "ارتفاع ضغط الدم", en: "High Blood Pressure (Hypertension)" },
    overview: {
      ar: "ارتفاع مستمر في قوة دفع الدم على جدران الشرايين. يُسمى «القاتل الصامت» لأنه غالبًا بلا أعراض، ويزيد خطر الجلطات والنوبات القلبية وأمراض الكلى.",
      en: "Persistently high force of blood against artery walls. Often called the “silent killer” because it usually has no symptoms, yet it raises the risk of stroke, heart attack and kidney disease.",
    },
    symptoms: {
      ar: [
        "غالبًا لا توجد أعراض",
        "قد يحدث صداع أو دوخة أو نزيف أنف في الارتفاع الشديد",
        "الطريقة الوحيدة للتأكد هي قياس الضغط",
      ],
      en: [
        "Usually no symptoms",
        "Severe elevation may cause headache, dizziness or nosebleeds",
        "The only way to know is to measure blood pressure",
      ],
    },
    risk: {
      ar: [
        "الإفراط في الملح",
        "السمنة وقلة الحركة",
        "التدخين والكحول",
        "التوتر المزمن",
        "التقدم في العمر والتاريخ العائلي",
      ],
      en: [
        "Too much salt",
        "Obesity and inactivity",
        "Smoking and alcohol",
        "Chronic stress",
        "Older age and family history",
      ],
    },
    prevention: {
      ar: [
        "ملح أقل من 5 جرامات يوميًا",
        "نشاط بدني منتظم",
        "الحفاظ على وزن صحي",
        "الإقلاع عن التدخين",
        "قياس الضغط دوريًا",
      ],
      en: [
        "Salt under 5 g a day",
        "Regular physical activity",
        "Healthy weight",
        "Quit smoking",
        "Check blood pressure regularly",
      ],
    },
    seek: {
      ar: [
        "قراءات متكررة 130/80 أو أعلى: راجع الطبيب.",
        "طوارئ: 180/120 أو أعلى مع ألم صدر أو ضيق تنفس أو ضعف في جانب من الجسم أو تلعثم أو تغيّر الرؤية.",
      ],
      en: [
        "Repeated readings of 130/80 or above: see your doctor.",
        "Emergency: 180/120 or higher with chest pain, breathlessness, one-sided weakness, slurred speech or vision changes.",
      ],
    },
  },
  {
    id: "asthma",
    icon: "fa-lungs",
    name: { ar: "الربو", en: "Asthma" },
    overview: {
      ar: "مرض مزمن يسبب التهابًا وضيقًا في الشعب الهوائية، فتأتي نوبات من الصفير وضيق التنفس. يمكن السيطرة عليه جيدًا بالعلاج الوقائي وتجنب المحفّزات.",
      en: "A long-term condition that inflames and narrows the airways, causing episodes of wheezing and breathlessness. It can be well controlled with preventive treatment and by avoiding triggers.",
    },
    symptoms: {
      ar: [
        "صفير عند التنفس",
        "سعال خاصة ليلًا أو فجرًا",
        "ضيق أو ثقل في الصدر",
        "ضيق تنفس",
      ],
      en: [
        "Wheezing when breathing",
        "Cough, especially at night or early morning",
        "Chest tightness",
        "Shortness of breath",
      ],
    },
    risk: {
      ar: [
        "الحساسية والأكزيما",
        "التدخين السلبي",
        "الغبار والعفن وشعر الحيوانات",
        "العدوى التنفسية",
        "الهواء البارد والجهد",
      ],
      en: [
        "Allergies and eczema",
        "Second-hand smoke",
        "Dust, mould and pet hair",
        "Respiratory infections",
        "Cold air and exercise",
      ],
    },
    prevention: {
      ar: [
        "تعرّف على محفّزاتك وتجنّبها",
        "استخدم البخاخ الوقائي يوميًا كما وصفه الطبيب",
        "تعلّم طريقة استخدام البخاخ الصحيحة",
        "ضع خطة عمل مكتوبة مع طبيبك",
        "لا تدخّن",
      ],
      en: [
        "Learn and avoid your triggers",
        "Use preventer inhalers daily as prescribed",
        "Learn the correct inhaler technique",
        "Keep a written action plan with your doctor",
        "Do not smoke",
      ],
    },
    seek: {
      ar: [
        "إذا احتجت البخاخ المسعف أكثر من المعتاد: راجع الطبيب.",
        "طوارئ: لا تستطيع إكمال جملة من شدة ضيق التنفس، أو ازرقاق الشفاه، أو عدم تحسن البخاخ المسعف.",
      ],
      en: [
        "Needing your reliever inhaler more than usual: see your doctor.",
        "Emergency: cannot speak a full sentence, blue lips, or the reliever inhaler is not helping.",
      ],
    },
  },
  {
    id: "flu",
    icon: "fa-head-side-cough",
    name: { ar: "الإنفلونزا الموسمية", en: "Seasonal Influenza" },
    overview: {
      ar: "عدوى فيروسية تنتشر في الجهاز التنفسي. تتحسن عادةً خلال أسبوع، لكنها قد تكون خطيرة لدى كبار السن والحوامل والأطفال الصغار والمصابين بأمراض مزمنة.",
      en: "A viral infection of the respiratory tract. It usually improves within a week but can be serious in older adults, pregnant women, young children and people with chronic illness.",
    },
    symptoms: {
      ar: [
        "حمّى وقشعريرة تبدأ فجأة",
        "سعال والتهاب حلق",
        "آلام في العضلات والجسم",
        "صداع وإرهاق",
        "سيلان أو انسداد الأنف",
      ],
      en: [
        "Sudden fever and chills",
        "Cough and sore throat",
        "Muscle and body aches",
        "Headache and fatigue",
        "Runny or blocked nose",
      ],
    },
    risk: {
      ar: [
        "عمر 65 سنة فأكثر أو أقل من 5 سنوات",
        "الحمل",
        "أمراض القلب والرئة والسكري",
        "ضعف المناعة",
      ],
      en: [
        "Age 65+ or under 5",
        "Pregnancy",
        "Heart, lung disease or diabetes",
        "Weakened immunity",
      ],
    },
    prevention: {
      ar: [
        "لقاح الإنفلونزا السنوي",
        "غسل اليدين المتكرر",
        "تغطية الفم والأنف عند السعال بالمرفق أو المنديل",
        "البقاء في المنزل أثناء المرض وتجنب مخالطة الآخرين",
      ],
      en: [
        "Annual flu vaccine",
        "Frequent hand washing",
        "Cover coughs and sneezes with a tissue or elbow",
        "Stay home while sick and avoid close contact",
      ],
    },
    seek: {
      ar: [
        "الراحة والسوائل تكفي غالبًا للحالات الخفيفة.",
        "اطلب الرعاية فورًا عند صعوبة التنفس أو ألم الصدر أو ارتباك أو جفاف شديد أو حمّى مرتفعة مستمرة أو تحسن ثم تدهور الأعراض.",
      ],
      en: [
        "Rest and fluids are often enough for mild cases.",
        "Seek care promptly for difficulty breathing, chest pain, confusion, severe dehydration, persistent high fever, or symptoms that improve then worsen.",
      ],
    },
  },
  {
    id: "anemia",
    icon: "fa-droplet-slash",
    name: { ar: "أنيميا نقص الحديد", en: "Iron-Deficiency Anaemia" },
    overview: {
      ar: "تحدث عندما لا يملك الجسم حديدًا كافيًا لتكوين الهيموجلوبين، فيقل وصول الأكسجين للأنسجة. هي أكثر أنواع الأنيميا شيوعًا.",
      en: "Occurs when the body lacks enough iron to make haemoglobin, so tissues receive less oxygen. It is the most common type of anaemia.",
    },
    symptoms: {
      ar: [
        "إرهاق وضعف عام",
        "شحوب الجلد",
        "دوخة وصداع",
        "ضيق نفس عند المجهود",
        "برودة الأطراف وهشاشة الأظافر",
      ],
      en: [
        "Tiredness and weakness",
        "Pale skin",
        "Dizziness and headaches",
        "Breathlessness on exertion",
        "Cold hands and brittle nails",
      ],
    },
    risk: {
      ar: [
        "غزارة الدورة الشهرية",
        "الحمل",
        "نظام غذائي فقير بالحديد",
        "نزيف في الجهاز الهضمي",
        "أمراض سوء الامتصاص",
      ],
      en: [
        "Heavy periods",
        "Pregnancy",
        "Diet low in iron",
        "Gastrointestinal bleeding",
        "Malabsorption conditions",
      ],
    },
    prevention: {
      ar: [
        "تناول الأطعمة الغنية بالحديد: اللحوم الحمراء والكبد والعدس والسبانخ",
        "أضف مصدر فيتامين C (ليمون، برتقال، طماطم) للوجبة",
        "قلّل الشاي والقهوة مع الوجبات لأنهما يقللان امتصاص الحديد",
      ],
      en: [
        "Eat iron-rich foods: red meat, liver, lentils, spinach",
        "Add a vitamin C source (lemon, orange, tomato) to meals",
        "Limit tea and coffee with meals as they reduce iron absorption",
      ],
    },
    seek: {
      ar: [
        "أجرِ تحليل دم قبل تناول مكملات الحديد وحدد السبب مع الطبيب.",
        "اطلب الرعاية العاجلة عند ألم الصدر أو الإغماء أو خفقان شديد أو وجود دم في البراز.",
      ],
      en: [
        "Get a blood test before taking iron supplements and find the cause with your doctor.",
        "Seek urgent care for chest pain, fainting, severe palpitations or blood in the stool.",
      ],
    },
  },
  {
    id: "gastroenteritis",
    icon: "fa-bacteria",
    name: {
      ar: "النزلات المعوية (التهاب المعدة والأمعاء)",
      en: "Gastroenteritis (Stomach Bug)",
    },
    overview: {
      ar: "التهاب في المعدة والأمعاء سببه عادةً فيروسات أو بكتيريا من طعام أو ماء ملوث. الخطر الأكبر هو الجفاف.",
      en: "Inflammation of the stomach and intestines, usually caused by viruses or bacteria from contaminated food or water. The main danger is dehydration.",
    },
    symptoms: {
      ar: ["إسهال مائي", "قيء وغثيان", "مغص في البطن", "حمّى خفيفة"],
      en: [
        "Watery diarrhoea",
        "Vomiting and nausea",
        "Stomach cramps",
        "Mild fever",
      ],
    },
    risk: {
      ar: [
        "الطعام أو الماء الملوث",
        "عدم غسل اليدين",
        "مخالطة المصابين",
        "الرضّع وكبار السن أكثر عرضة للجفاف",
      ],
      en: [
        "Contaminated food or water",
        "Poor hand hygiene",
        "Contact with infected people",
        "Infants and older adults dehydrate more easily",
      ],
    },
    prevention: {
      ar: [
        "غسل اليدين بالماء والصابون",
        "شرب مياه آمنة وغسل الخضروات",
        "طهي اللحوم جيدًا وتخزين الطعام في الثلاجة",
        "تطعيم الرضّع ضد فيروس الروتا",
      ],
      en: [
        "Wash hands with soap and water",
        "Drink safe water and wash produce",
        "Cook meat thoroughly and refrigerate food",
        "Rotavirus vaccine for infants",
      ],
    },
    seek: {
      ar: [
        "اشرب محلول الجفاف (ORS) على رشفات صغيرة متكررة، واستمر في الأكل بشكل معتاد عند الإمكان.",
        "اطلب الرعاية عند وجود دم في البراز أو علامات الجفاف (فم جاف، قلة التبول، دوخة) أو استمرار الأعراض أكثر من 2–3 أيام أو حمّى عالية، وبشكل أسرع للرضّع وكبار السن.",
      ],
      en: [
        "Sip oral rehydration solution (ORS) in small, frequent amounts, and keep eating normally if you can.",
        "Seek care for blood in stool, dehydration signs (dry mouth, little urine, dizziness), symptoms lasting over 2–3 days or high fever — and sooner for infants and older adults.",
      ],
    },
  },
  {
    id: "heart-disease",
    icon: "fa-heart-crack",
    name: {
      ar: "مرض الشريان التاجي (أمراض القلب)",
      en: "Coronary Heart Disease",
    },
    overview: {
      ar: "يحدث عند تضيّق الشرايين المغذية للقلب بترسّب الدهون، فيقل تدفق الدم والأكسجين للقلب، وقد يؤدي إلى الذبحة أو النوبة القلبية.",
      en: "Occurs when the arteries supplying the heart narrow due to fatty build-up, reducing blood and oxygen flow, and may lead to angina or a heart attack.",
    },
    symptoms: {
      ar: [
        "ضغط أو ثقل في الصدر عند المجهود",
        "ضيق تنفس وإرهاق",
        "ألم ينتشر إلى الذراع أو الفك أو الظهر",
        "لدى النساء وكبار السن ومرضى السكري قد تظهر أعراض غير نمطية مثل الغثيان والتعب",
      ],
      en: [
        "Chest pressure or heaviness on exertion",
        "Shortness of breath and fatigue",
        "Pain spreading to the arm, jaw or back",
        "In women, older adults and people with diabetes, symptoms may be atypical: nausea, unusual tiredness",
      ],
    },
    risk: {
      ar: [
        "ارتفاع ضغط الدم والكوليسترول",
        "التدخين",
        "السكري",
        "السمنة وقلة الحركة",
        "التاريخ العائلي",
      ],
      en: [
        "High blood pressure and cholesterol",
        "Smoking",
        "Diabetes",
        "Obesity and inactivity",
        "Family history",
      ],
    },
    prevention: {
      ar: [
        "الإقلاع عن التدخين",
        "غذاء صحي قليل الملح والدهون المشبعة",
        "نشاط بدني منتظم",
        "السيطرة على الضغط والسكر والكوليسترول",
        "الفحوصات الدورية",
      ],
      en: [
        "Quit smoking",
        "Healthy diet low in salt and saturated fat",
        "Regular physical activity",
        "Control blood pressure, sugar and cholesterol",
        "Regular check-ups",
      ],
    },
    seek: {
      ar: [
        "ألم صدر عند المجهود يزول بالراحة: راجع الطبيب قريبًا.",
        "طوارئ: ألم أو ضغط في الصدر يستمر أكثر من دقائق، أو مع تعرق وغثيان وضيق تنفس أو انتشار للذراع/الفك: اتصل بالإسعاف فورًا ولا تقد السيارة بنفسك.",
      ],
      en: [
        "Chest pain on exertion that settles with rest: see your doctor soon.",
        "Emergency: chest pain or pressure lasting more than a few minutes, or with sweating, nausea, breathlessness or spreading to the arm/jaw: call an ambulance immediately and do not drive yourself.",
      ],
    },
  },
  {
    id: "hepatitis-c",
    icon: "fa-notes-medical",
    name: { ar: "الالتهاب الكبدي الفيروسي (سي)", en: "Hepatitis C" },
    overview: {
      ar: "عدوى فيروسية تصيب الكبد وتنتقل عبر الدم. قد تبقى صامتة سنوات وتسبب تليفًا بالكبد. الأخبار الجيدة: الأدوية الحديثة المضادة للفيروس تشفي أكثر من 95% من المرضى خلال 8–12 أسبوعًا.",
      en: "A viral infection of the liver spread through blood. It can stay silent for years and cause cirrhosis. The good news: modern direct-acting antivirals cure more than 95% of patients within 8–12 weeks.",
    },
    symptoms: {
      ar: [
        "غالبًا لا توجد أعراض لسنوات",
        "إرهاق",
        "غثيان وفقدان الشهية",
        "اصفرار الجلد والعينين في المراحل المتأخرة",
      ],
      en: [
        "Often no symptoms for years",
        "Fatigue",
        "Nausea and loss of appetite",
        "Yellow skin and eyes in later stages",
      ],
    },
    risk: {
      ar: [
        "الحقن أو الأدوات الملوثة",
        "مشاركة الشفرات وأدوات الحلاقة",
        "نقل دم أو إجراءات طبية غير معقمة في الماضي",
        "الأدوات غير المعقمة في الوشم والحجامة وعيادات الأسنان",
      ],
      en: [
        "Contaminated needles or injections",
        "Sharing razors or shaving tools",
        "Past blood transfusion or non-sterile medical procedures",
        "Non-sterile tools for tattoos, cupping or dental work",
      ],
    },
    prevention: {
      ar: [
        "لا تشارك الشفرات وأدوات الحلاقة أو فرش الأسنان",
        "استخدم الحقن ذات الاستعمال الواحد فقط",
        "تأكد من تعقيم الأدوات عند الأسنان والوشم",
        "لا يوجد لقاح لفيروس سي، لذا الفحص المبكر مهم",
      ],
      en: [
        "Never share razors or toothbrushes",
        "Insist on single-use syringes",
        "Check that tools are sterilised at the dentist or tattoo studio",
        "There is no vaccine for hepatitis C, so early testing matters",
      ],
    },
    seek: {
      ar: [
        "أجرِ فحص الفيروس بتحليل دم بسيط إذا كان لديك أي عامل خطورة؛ نفذت مصر حملات قومية واسعة للفحص والعلاج.",
        "اطلب رعاية عاجلة عند اصفرار شديد أو قيء دموي أو تورم البطن أو ارتباك.",
      ],
      en: [
        "Get a simple blood test if you have any risk factor; Egypt has run large national screening and treatment programmes.",
        "Seek urgent care for deep jaundice, vomiting blood, a swollen abdomen or confusion.",
      ],
    },
  },
];

/* ---------- First-aid guide ---------- */
window.FIRSTAID = [

  {
    id: "panic-attack-support",
    icon: "fa-heart-pulse",
    urgent: false,
    title: { ar: "الإسعاف النفسي الأولي عند نوبة هلع", en: "Psychological First Aid During a Panic Attack" },
    when: { ar: "خوف شديد مفاجئ مع خفقان أو رجفة أو تعرّق أو إحساس بالاختناق. لا تفترض أنها نوبة هلع إذا كانت أول مرة أو توجد أعراض طبية خطيرة.", en: "Sudden intense fear with palpitations, trembling, sweating or a choking sensation. Do not assume it is panic if this is a first episode or serious medical symptoms are present." },
    steps: {
      ar: ["تأكد من أمان المكان وابقَ مع الشخص إذا كان ذلك آمنًا.","تحدث بهدوء وعرّف نفسك، واسأله كيف يمكنك مساعدته.","انقله إلى مكان هادئ مع تقليل الزحام والضوضاء.","شجعه على تنفس لطيف وبطيء دون إجباره أو استخدام كيس ورقي.","استخدم التأريض: اطلب منه تسمية أشياء يراها ويلمسها ويسمعها حوله.","لا تقلل من خوفه ولا تجادله؛ أخبره أن الموجة قد تهدأ وأنك ستبقى معه.","شجعه على تقييم طبي إذا تكررت النوبات أو أثرت في حياته."],
      en: ["Check that the setting is safe and stay with the person if it is safe to do so.","Speak calmly, introduce yourself and ask how you can help.","Move to a quieter place and reduce crowding and noise.","Encourage gentle, slow breathing without forcing it; never use a paper bag.","Try grounding: ask them to name things they can see, touch and hear.","Do not dismiss or argue with their fear; reassure them that the wave may settle and you will stay with them.","Encourage medical assessment if episodes recur or affect daily life."]
    },
    dont: {
      ar: ["لا تستخدم كيسًا ورقيًا للتنفس.","لا تجبر الشخص على التنفس العميق أو لمسِه دون إذنه.","لا تفترض أن ألم الصدر أو ضيق النفس الشديد سببه القلق."],
      en: ["Do not use a paper bag for breathing.","Do not force deep breathing or touch the person without consent.","Do not assume chest pain or severe breathlessness is caused by anxiety."]
    }
  },
  {
    id: "mental-health-crisis",
    icon: "fa-hand-holding-heart",
    urgent: true,
    title: { ar: "التعامل الأولي مع أزمة نفسية أو خطر إيذاء النفس", en: "First Response to a Mental Health Crisis or Self-Harm Risk" },
    when: { ar: "شخص يعبّر عن نية أو خطة لإيذاء نفسه أو غيره، أو يبدو غير قادر على الحفاظ على سلامته، أو يعاني ارتباكًا شديدًا أو هياجًا خطيرًا.", en: "A person expresses intent or a plan to harm themselves or someone else, cannot stay safe, or has severe confusion or dangerous agitation." },
    steps: {
      ar: ["إذا كان هناك خطر مباشر، اتصل بالإسعاف 123 في مصر أو توجّه للطوارئ فورًا.","ابقَ مع الشخص ولا تتركه وحده إذا كان ذلك آمنًا لك وله.","استمع دون حكم، وتحدث بهدوء وبأسئلة مباشرة وواضحة عن سلامته.","أبعد الأدوية أو الأدوات أو الأشياء الخطرة إذا أمكن ذلك دون تعريض أحد للخطر.","اطلب مساعدة شخص موثوق من الأسرة أو الأصدقاء، وشارك المعلومات الضرورية مع فريق الطوارئ.","إذا رفض المساعدة وكان الخطر وشيكًا، اتصل بالطوارئ بدل محاولة التعامل مع الموقف وحدك."],
      en: ["If there is immediate danger, call Egypt ambulance 123 or go to an emergency department now.","Stay with the person and do not leave them alone if it is safe for both of you.","Listen without judgement and speak calmly; ask clear, direct questions about their safety.","Move medicines, tools or other dangerous items away if this can be done without putting anyone at risk.","Involve a trusted family member or friend and share essential information with emergency responders.","If they refuse help and danger is imminent, contact emergency services rather than managing the crisis alone."]
    },
    dont: {
      ar: ["لا تعد الشخص بالسرية إذا كان معرضًا لخطر مباشر.","لا تلُمه أو تتحداه أو تقلل من معاناته.","لا تحاول تقييده أو مواجهته جسديًا؛ حافظ على مسافة آمنة واطلب المساعدة.","لا تؤخر طلب الطوارئ انتظارًا لرد الموقع أو الشات."],
      en: ["Do not promise secrecy when someone is in immediate danger.","Do not blame, challenge or minimise their distress.","Do not restrain or physically confront them; keep a safe distance and get help.","Do not delay emergency care while waiting for a website or chat reply."]
    }
  },


  {
    id: "severe-anxiety-support",
    icon: "fa-cloud",
    urgent: false,
    title: { ar: "التعامل مع القلق الشديد والتوتر الحاد", en: "Responding to Severe Anxiety and Acute Stress" },
    when: { ar: "خوف أو توتر شديد، بكاء، ارتجاف، صعوبة في التركيز أو شعور بالانهاك بعد ضغط نفسي.", en: "Intense fear or stress, crying, trembling, difficulty concentrating or feeling overwhelmed after a stressful event." },
    steps: {
      ar: ["تأكد أولًا من عدم وجود خطر جسدي أو أعراض طبية طارئة.","اقترب بهدوء وعرّف نفسك، واسأل الشخص إن كان يريد وجودك بجانبه.","قلل الضوضاء والزحام وساعده على الجلوس في مكان آمن وهادئ.","استمع دون مقاطعة أو إصدار أحكام، ولا تطلب منه حل كل شيء فورًا.","اعرض عليه شرب قليل من الماء إذا كان واعيًا وقادرًا على البلع.","ساعده في اختيار خطوة بسيطة الآن، مثل الاتصال بشخص يثق به.","شجعه على التواصل مع مختص إذا استمرت الأعراض أو عطلت حياته."],
      en: ["First check for physical danger or urgent medical symptoms.","Approach calmly, introduce yourself and ask whether they would like you to stay.","Reduce noise and crowding and help them sit somewhere safe and quiet.","Listen without interrupting or judging; do not expect them to solve everything immediately.","Offer a little water if they are fully alert and able to swallow.","Help them choose one small next step, such as contacting someone they trust.","Encourage professional support if symptoms persist or disrupt daily life."]
    },
    dont: {
      ar: ["لا تقل له إن الأمر تافه أو إنه يبالغ.","لا تجبره على الحديث أو ممارسة تمارين التنفس.","لا تفترض أن ألم الصدر أو ضيق التنفس الشديد مجرد قلق."],
      en: ["Do not tell them it is trivial or that they are overreacting.","Do not force them to talk or perform breathing exercises.","Never assume chest pain or severe breathlessness is only anxiety."]
    }
  },
  {
    id: "psychosis-first-response",
    icon: "fa-brain",
    urgent: true,
    title: { ar: "التعامل مع الهلاوس أو نوبة ذهانية", en: "First Response to Hallucinations or a Psychotic Episode" },
    when: { ar: "سماع أصوات أو رؤية أشياء لا يلاحظها الآخرون، ارتباك شديد، أو اعتقادات مخيفة تؤثر في شعور الشخص بالأمان.", en: "Hearing or seeing things others do not, severe confusion, or frightening beliefs that affect the person's sense of safety." },
    steps: {
      ar: ["حافظ على هدوئك وتأكد من وجود مساحة آمنة لك وللشخص.","تحدث بجمل قصيرة وبصوت هادئ، وقل له إنك تلاحظ أنه خائف أو متضايق.","اعترف بمشاعره دون تأكيد الهلاوس أو الدخول في جدال حولها.","قلل الأصوات والأشخاص والمثيرات، واترك له مساحة شخصية.","اسأله عما قد يجعله يشعر بأمان أكبر، واستعن بشخص موثوق إذا كان ذلك مناسبًا.","اطلب تقييمًا طبيًا عاجلًا، خاصة إذا كانت هذه أول مرة أو بدأت الأعراض فجأة.","اتصل بالإسعاف 123 فورًا عند خطر إيذاء النفس أو الآخرين، أو ارتباك مفاجئ شديد أو عدم القدرة على البقاء آمنًا."],
      en: ["Stay calm and make sure there is safe space for both of you.","Use a quiet voice and short sentences; acknowledge that the person seems frightened or distressed.","Validate their feelings without confirming hallucinations or arguing about them.","Reduce noise, crowds and stimulation, and respect personal space.","Ask what might help them feel safer; involve a trusted person if appropriate.","Arrange urgent medical assessment, especially for a first or sudden episode.","Call Egypt ambulance 123 immediately if there is risk of harm, severe sudden confusion or inability to stay safe."]
    },
    dont: {
      ar: ["لا تسخر أو تتحدى أو تحاول إثبات أن ما يراه أو يسمعه غير حقيقي.","لا تلمسه فجأة أو تحاصره أو تمنعه من الحركة بالقوة.","لا تتركه يقود السيارة أو يقترب من أماكن خطرة إذا كان مشوشًا.","لا تعطِه أدوية أو مهدئات غير موصوفة."],
      en: ["Do not ridicule, challenge or try to prove that what they perceive is unreal.","Do not touch suddenly, corner or physically restrain them.","Do not let them drive or approach hazards while confused.","Do not give unprescribed medicines or sedatives."]
    }
  },
  {
    id: "manic-episode-support",
    icon: "fa-bolt",
    urgent: true,
    title: { ar: "التعامل مع نوبة هوس أو نشاط واندفاع غير معتاد", en: "Responding to a Manic Episode or Unusual High Energy" },
    when: { ar: "نشاط أو طاقة مرتفعة بشكل غير معتاد، قلة شديدة في الحاجة للنوم، كلام سريع أو اندفاع ومخاطرة أو إنفاق غير مألوف.", en: "Unusually high energy, very little need for sleep, rapid speech, impulsive behaviour, risk-taking or unusual spending." },
    steps: {
      ar: ["تحدث بهدوء وبطريقة بسيطة، وتجنب المواجهة أو النقاش الحاد.","قلل الضوضاء والزحام والمحفزات وساعد على توفير مكان هادئ.","شجع الشخص على تأجيل القرارات الكبيرة والإنفاق والقيادة والسلوكيات الخطرة.","تواصل مع الطبيب المعالج أو خدمة الصحة النفسية في أقرب وقت.","اطلب مساعدة شخص موثوق لمساندته، مع احترام كرامته وخصوصيته.","اطلب الطوارئ فورًا إذا أصبح السلوك خطرًا، أو ظهرت هلاوس، أو تعذر عليه الاعتناء بنفسه أو الحفاظ على سلامته."],
      en: ["Speak calmly and simply; avoid confrontation or heated arguments.","Reduce noise, crowds and stimulation and offer a quiet environment.","Encourage postponing major decisions, spending, driving and risky activities.","Contact the person's treating clinician or mental-health service promptly.","Involve a trusted support person while respecting dignity and privacy.","Seek emergency care if behaviour becomes dangerous, hallucinations occur, or the person cannot care for themselves or stay safe."]
    },
    dont: {
      ar: ["لا تسخر من أفكاره أو تدخل في جدال لإثبات خطئه.","لا تشجعه على قرارات مالية أو تغييرات كبيرة أثناء النوبة.","لا توقف أدويته أو تغيّر جرعتها دون الطبيب."],
      en: ["Do not ridicule their ideas or argue to prove them wrong.","Do not encourage financial decisions or major life changes during an episode.","Do not stop or change prescribed medicines without the clinician."]
    }
  },
  {
    id: "trauma-support",
    icon: "fa-shield-heart",
    urgent: false,
    title: { ar: "الدعم النفسي الأولي بعد حادث أو تجربة صادمة", en: "Psychological First Aid After a Traumatic Event" },
    when: { ar: "خوف أو ارتباك أو بكاء أو صمت أو رجفة بعد حادث أو اعتداء أو فقد أو تجربة مخيفة.", en: "Fear, confusion, crying, silence or trembling after an accident, assault, loss or frightening event." },
    steps: {
      ar: ["تأكد من السلامة الجسدية واطلب الإسعاف للإصابات أو الخطر الطبي.","عرّف نفسك واسأل الشخص عما يحتاجه الآن بدل افتراض احتياجاته.","استمع باهتمام دون الضغط عليه لسرد تفاصيل ما حدث.","ساعده في الوصول إلى مكان آمن وماء أو احتياجات أساسية إذا أمكن.","ساعده على التواصل مع شخص يثق به أو خدمات الدعم المتاحة.","اشرح له الخطوات التالية ببساطة، واسمح له باتخاذ القرارات قدر الإمكان.","شجعه على طلب دعم متخصص إذا استمرت الأعراض أو ازدادت."],
      en: ["Check physical safety and seek emergency care for injuries or medical danger.","Introduce yourself and ask what the person needs now rather than making assumptions.","Listen attentively without pressuring them to describe what happened.","Help them reach a safe place and access water or basic needs if possible.","Help them contact someone they trust or available support services.","Explain next steps simply and allow them to make choices wherever possible.","Encourage specialist support if symptoms persist or worsen."]
    },
    dont: {
      ar: ["لا تجبره على إعادة رواية الحدث أو مواجهة ما يخيفه.","لا تقل له إن عليه أن ينسى أو يتجاوز الأمر بسرعة.","لا تلم الضحية أو تشكك في تجربته."],
      en: ["Do not force them to retell the event or confront what frightens them.","Do not tell them to forget it or get over it quickly.","Do not blame the survivor or question their experience."]
    }
  },
  {
    id: "dissociation-support",
    icon: "fa-person-circle-question",
    urgent: false,
    title: { ar: "مساعدة شخص يشعر بالانفصال أو عدم الواقعية", en: "Helping Someone Experiencing Dissociation" },
    when: { ar: "شعور الشخص بأنه منفصل عن نفسه أو محيطه، أو أن المكان غير حقيقي، أو صعوبة في التركيز بعد ضغط أو صدمة.", en: "A person feels detached from themselves or their surroundings, that things are unreal, or has difficulty focusing after stress or trauma." },
    steps: {
      ar: ["تأكد من سلامة المكان وابقَ قريبًا إذا كان وجودك مريحًا له.","تحدث ببطء وعرّف نفسك وذكّره بلطف بالمكان والوقت إذا تقبل ذلك.","اعرض عليه تمرين تأريض بسيطًا: وصف ما يراه أو لمس سطح آمن أو سماع الأصوات المحيطة.","اسأله قبل لمسِه أو تحريكه، واحترم رغبته في المساحة الشخصية.","ساعده على الجلوس وتجنب القيادة أو التعامل مع آلات حتى يستعيد تركيزه.","اطلب تقييمًا طبيًا إذا كانت هذه أول مرة أو تكررت الحالة أو صاحبها فقدان ذاكرة أو إصابة."],
      en: ["Check that the environment is safe and stay nearby if your presence is welcome.","Speak slowly, introduce yourself and gently orient them to the place and time if they find it helpful.","Offer simple grounding: describe what they see, touch a safe surface or notice nearby sounds.","Ask before touching or moving them and respect their personal space.","Help them sit down and avoid driving or operating machinery until fully focused.","Seek medical assessment for a first episode, repeated episodes, memory loss or injury."]
    },
    dont: {
      ar: ["لا تهز الشخص أو تصرخ عليه لإعادته إلى الواقع.","لا تجبره على إغماض عينيه أو استرجاع ذكريات مؤلمة.","لا تفترض أن الارتباك المفاجئ نفسي؛ فقد يكون له سبب طبي طارئ."],
      en: ["Do not shake or shout at the person to bring them back.","Do not force them to close their eyes or recall painful memories.","Do not assume sudden confusion is psychological; it may have an urgent medical cause."]
    }
  },
  {
    id: "suicidal-disclosure-support",
    icon: "fa-life-ring",
    urgent: true,
    title: { ar: "ماذا تفعل إذا أخبرك شخص أنه يفكر في الانتحار؟", en: "What to Do When Someone Says They Are Thinking About Suicide" },
    when: { ar: "شخص يتحدث عن الرغبة في الموت أو إيذاء نفسه، أو يقول إنه لا يرى سببًا للاستمرار.", en: "Someone talks about wanting to die or hurt themselves, or says they see no reason to continue." },
    steps: {
      ar: ["خذ كلامه بجدية، واستمع دون لوم أو صدمة أو أحكام.","اسأله بهدوء وبشكل مباشر هل يفكر في إيذاء نفسه الآن أو لديه خطة؛ السؤال المباشر لا يزرع الفكرة.","إذا كان هناك خطر وشيك أو خطة أو وسيلة متاحة، اتصل بالإسعاف 123 أو توجّه للطوارئ فورًا.","لا تتركه وحده إذا كان ذلك آمنًا، واطلب دعم شخص موثوق.","أبعد الأدوية أو الأدوات الخطرة فقط إذا أمكن ذلك بأمان، ولا تعرض نفسك للخطر.","ابقَ على تواصل معه حتى تتسلم جهة طبية أو شخص مسؤول موثوق الموقف."],
      en: ["Take the disclosure seriously and listen without blame, shock or judgement.","Calmly ask directly whether they are thinking of harming themselves now or have a plan; asking does not plant the idea.","If danger is imminent, there is a plan or means are available, call Egypt ambulance 123 or go to an emergency department now.","Do not leave them alone if it is safe to stay, and involve a trusted support person.","Move medicines or dangerous items away only if this can be done safely; do not put yourself at risk.","Stay connected until a medical team or responsible trusted person takes over."]
    },
    dont: {
      ar: ["لا تعده بكتمان الأمر إذا كانت حياته في خطر.","لا تقلل من كلامه أو تتحداه أو تشعره بالذنب.","لا تعتمد على وعد منه بأنه لن يؤذي نفسه بدل طلب المساعدة.","لا تؤخر الطوارئ انتظارًا لرد عبر الإنترنت."],
      en: ["Do not promise secrecy when their life may be at risk.","Do not minimise, challenge or shame them.","Do not rely on a promise not to self-harm instead of getting help.","Do not delay emergency care while waiting for an online reply."]
    }
  },
  {
    id: "self-harm-injury-support",
    icon: "fa-bandage",
    urgent: true,
    title: { ar: "الإسعاف الأولي عند وجود إصابة بسبب إيذاء النفس", en: "First Aid for an Injury Caused by Self-Harm" },
    when: { ar: "وجود جرح أو نزيف أو حرق أو تناول مادة أو دواء بقصد إيذاء النفس، سواء بدت الإصابة بسيطة أم لا.", en: "A cut, bleeding, burn or ingestion of a substance or medicine intended to cause self-harm, even if the injury appears minor." },
    steps: {
      ar: ["تعامل مع الإصابة كحالة طبية؛ اتصل بالإسعاف 123 فورًا عند نزيف شديد أو حرق خطير أو تناول دواء/مادة أو فقدان وعي.","أمّن المكان واطلب مساعدة شخص آخر، ولا تترك المصاب وحده إذا كان ذلك آمنًا.","في النزيف الخارجي اضغط مباشرة بشاش أو قماش نظيف، ولا تزل جسمًا مغروسًا.","إذا حدث تناول دواء أو مادة، احتفظ بالعبوة أو اسم المادة لإبلاغ فريق الطوارئ.","تحدث دون لوم، واسأل عن سلامته الحالية وأي خطر مستمر لإيذاء النفس.","حتى لو بدت الإصابة بسيطة، شجّع على تقييم طبي ونفسي عاجل ووضع خطة أمان."],
      en: ["Treat the injury as a medical issue; call Egypt ambulance 123 immediately for heavy bleeding, serious burns, ingestion or loss of consciousness.","Make the area safe and get another person's help; do not leave them alone if it is safe to stay.","For external bleeding, apply direct pressure with clean gauze or cloth; do not remove an embedded object.","If a medicine or substance was swallowed, keep its packaging or name for emergency responders.","Speak without blame and ask about their immediate safety and any ongoing risk of self-harm.","Even if the injury seems minor, encourage urgent medical and mental-health assessment and a safety plan."]
    },
    dont: {
      ar: ["لا تترك الشخص وحده إذا كان الخطر مستمرًا وكان بقاؤك آمنًا.","لا تحاول إحداث قيء بعد تناول مادة أو دواء.","لا تعطِ طعامًا أو شرابًا أو دواءً بعد تسمم محتمل إلا بتوجيه طبي.","لا توبخه أو تهدده أو تصف سلوكه بأنه لجذب الانتباه."],
      en: ["Do not leave the person alone if risk continues and it is safe for you to stay.","Do not induce vomiting after a substance or medicine has been swallowed.","Do not give food, drink or medicine after possible poisoning unless instructed by a clinician.","Do not scold, threaten or dismiss the behaviour as attention-seeking."]
    }
  },
  {
    id: "acute-confusion-mental",
    icon: "fa-triangle-exclamation",
    urgent: true,
    title: { ar: "التعامل مع الارتباك أو التغير المفاجئ في السلوك", en: "Responding to Sudden Confusion or Behaviour Change" },
    when: { ar: "ارتباك مفاجئ، عدم معرفة المكان أو الأشخاص، كلام غير مترابط أو تغير حاد في السلوك أو الوعي.", en: "Sudden confusion, not recognising places or people, incoherent speech, or an abrupt change in behaviour or awareness." },
    steps: {
      ar: ["اعتبر الارتباك المفاجئ حالة طبية طارئة وليس مرضًا نفسيًا بالضرورة.","اتصل بالإسعاف 123 فورًا، خاصة مع حمى أو إصابة رأس أو ضعف مفاجئ أو صعوبة كلام.","ابقَ مع الشخص في مكان آمن وهادئ وراقب التنفس والاستجابة.","تحدث بجمل قصيرة وطمئنه وقل له أين هو ومن أنت دون إغراقه بالمعلومات.","جهّز قائمة الأدوية والحالات الصحية ووقت بداية الأعراض لإبلاغ الطوارئ.","إذا فقد الوعي أو لم يتنفس طبيعيًا، اتبع تعليمات الإسعاف وابدأ الإنعاش إذا كنت مدربًا."],
      en: ["Treat sudden confusion as a medical emergency, not necessarily a mental-health condition.","Call Egypt ambulance 123 immediately, especially with fever, head injury, sudden weakness or speech difficulty.","Stay with the person in a safe, quiet place and monitor breathing and responsiveness.","Use short sentences, reassure them and explain where they are and who you are without overwhelming them.","Prepare their medicine list, health conditions and the time symptoms began for responders.","If they become unresponsive or are not breathing normally, follow emergency instructions and start CPR if trained."]
    },
    dont: {
      ar: ["لا تترك الشخص وحده أو تسمح له بالقيادة.","لا تعطِه مهدئات أو أدوية غير موصوفة.","لا تفترض أن السبب نفسي أو مرتبط بالخرف دون تقييم طبي."],
      en: ["Do not leave them alone or allow them to drive.","Do not give sedatives or unprescribed medicines.","Do not assume the cause is psychiatric or dementia without medical assessment."]
    }
  },

  {
    id: "cpr",
    icon: "fa-heart-circle-bolt",
    urgent: true,
    title: {
      ar: "الإنعاش القلبي الرئوي (توقف القلب)",
      en: "CPR (Cardiac Arrest)",
    },
    when: {
      ar: "شخص فاقد للوعي لا يستجيب ولا يتنفس أو يتنفس بشكل غير طبيعي (شهقات).",
      en: "An unresponsive person who is not breathing or only gasping.",
    },
    steps: {
      ar: [
        "تأكد من أمان المكان، وهُزّ الشخص برفق وناده بصوت عالٍ.",
        "اتصل بالإسعاف فورًا (123) أو اطلب من شخص آخر ذلك، وأحضر جهاز الصدمات (AED) إن وُجد.",
        "ضع الشخص على ظهره على سطح صلب، واركع بجانب صدره.",
        "ضع كعب إحدى يديك في منتصف الصدر والأخرى فوقها وذراعاك مفرودتان.",
        "اضغط بقوة وسرعة بعمق نحو 5–6 سم وبمعدل 100–120 ضغطة في الدقيقة، مع ترك الصدر يرتد بالكامل.",
        "استمر دون توقف حتى يصل الإسعاف أو يستجيب الشخص أو يصل جهاز AED فاتبع تعليماته.",
      ],
      en: [
        "Check the scene is safe, tap the person’s shoulders and shout.",
        "Call the ambulance immediately (123) or ask someone else to, and send for an AED if available.",
        "Lay the person on their back on a firm surface and kneel beside the chest.",
        "Place the heel of one hand on the centre of the chest, the other hand on top, arms straight.",
        "Push hard and fast — about 5–6 cm deep at 100–120 compressions per minute — letting the chest fully recoil.",
        "Continue without stopping until help arrives, the person responds, or an AED arrives — then follow its voice prompts.",
      ],
    },
    dont: {
      ar: [
        "لا تتوقف عن الضغطات إلا للضرورة",
        "لا تخف من إيذاء الشخص؛ الضغط أنقذ حياة أكثر مما أضر",
      ],
      en: [
        "Do not stop compressions unless necessary",
        "Do not be afraid of hurting the person — compressions save more lives than they harm",
      ],
    },
    tool: "cpr",
  },
  {
    id: "choking",
    icon: "fa-face-grimace",
    urgent: true,
    title: { ar: "الاختناق (شخص بالغ)", en: "Choking (Adult)" },
    when: {
      ar: "لا يستطيع الكلام أو التنفس أو السعال بقوة، ويمسك رقبته.",
      en: "Cannot speak, breathe or cough forcefully and may clutch the throat.",
    },
    steps: {
      ar: [
        "إذا كان قادرًا على السعال بقوة فشجّعه على الاستمرار في السعال.",
        "إذا عجز عن السعال أو الكلام: انحنِ به قليلًا للأمام وأعطه 5 ضربات قوية بكعب اليد بين لوحي الكتف.",
        "إن لم يخرج الجسم: قف خلفه والفّ ذراعيك حول بطنه وأعطه 5 ضغطات للداخل والأعلى فوق السرة (مناورة هايمليك).",
        "بدّل بين 5 ضربات على الظهر و5 ضغطات على البطن حتى يخرج الجسم.",
        "اتصل بالإسعاف (123) إذا لم يخرج الجسم سريعًا.",
        "إذا فقد الوعي: أنزله برفق على الأرض وابدأ الإنعاش القلبي الرئوي.",
      ],
      en: [
        "If the person can cough forcefully, encourage them to keep coughing.",
        "If they cannot cough or speak: lean them forward and give up to 5 firm back blows between the shoulder blades with the heel of your hand.",
        "If that fails: stand behind, wrap your arms around the abdomen and give up to 5 inward-and-upward thrusts above the navel (Heimlich manoeuvre).",
        "Alternate 5 back blows and 5 abdominal thrusts until the object comes out.",
        "Call the ambulance (123) if it does not clear quickly.",
        "If they become unresponsive: lower them gently to the floor and start CPR.",
      ],
    },
    dont: {
      ar: [
        "لا تضع إصبعك في الفم لإخراج الجسم إلا إذا كان مرئيًا بوضوح",
        "للرضّع والحوامل تُستخدم طرق مختلفة: تعلّم الإسعاف الأولي في دورة معتمدة",
      ],
      en: [
        "Do not sweep your finger in the mouth unless you can clearly see the object",
        "Infants and pregnant women need different techniques — learn them in an accredited first-aid course",
      ],
    },
  },
  {
    id: "bleeding",
    icon: "fa-droplet",
    urgent: false,
    title: { ar: "النزيف والجروح", en: "Bleeding & Cuts" },
    when: { ar: "نزيف من جرح خارجي.", en: "Bleeding from an external wound." },
    steps: {
      ar: [
        "اغسل يديك أو ارتدِ قفازات إن أمكن.",
        "اضغط مباشرة على الجرح بقطعة قماش أو شاش نظيف بقوة وبشكل متواصل.",
        "إذا تشبّع القماش بالدم فلا تزله؛ ضع قطعة أخرى فوقه واستمر في الضغط.",
        "ارفع الطرف المصاب إلى مستوى أعلى من القلب إن أمكن.",
        "بعد توقف النزيف اربط ضمادة بإحكام دون أن تقطع الدورة الدموية.",
        "اتصل بالإسعاف إذا كان النزيف غزيرًا لا يتوقف خلال 10 دقائق، أو من جرح عميق في الصدر أو البطن أو الرأس.",
      ],
      en: [
        "Wash your hands or wear gloves if possible.",
        "Press directly on the wound with a clean cloth or gauze, firmly and continuously.",
        "If the cloth soaks through, do not remove it — add another on top and keep pressing.",
        "Raise the injured limb above heart level if you can.",
        "Once bleeding stops, bandage firmly without cutting off circulation.",
        "Call an ambulance if bleeding is heavy, does not stop within 10 minutes, or comes from a deep wound to the chest, abdomen or head.",
      ],
    },
    dont: {
      ar: [
        "لا تزل جسمًا غريبًا مغروزًا في الجرح",
        "لا تستخدم الرباط الضاغط (التورنيكيه) إلا في نزيف الأطراف المهدد للحياة",
      ],
      en: [
        "Do not remove an object embedded in the wound",
        "Do not use a tourniquet except for life-threatening limb bleeding",
      ],
    },
  },
  {
    id: "burns",
    icon: "fa-fire-flame-curved",
    urgent: false,
    title: { ar: "الحروق", en: "Burns" },
    when: {
      ar: "حروق بالماء الساخن أو النار أو الزيت أو المواد الكيميائية.",
      en: "Burns from hot water, fire, oil or chemicals.",
    },
    steps: {
      ar: [
        "أبعد المصاب عن مصدر الحرق وأطفئ أي نار على الملابس.",
        "برّد الحرق فورًا بماء جارٍ فاتر لمدة 10–20 دقيقة على الأقل.",
        "انزع الخواتم والساعات والملابس الضيقة حول المنطقة قبل أن تتورم، إلا ما التصق بالجلد.",
        "غطِّ الحرق بغلاف بلاستيكي شفاف (سلوفان) أو شاش نظيف غير ليفي.",
        "في الحروق الكيميائية اشطف بالماء الغزير لمدة 20 دقيقة وأزل الملابس الملوثة.",
        "اتصل بالإسعاف أو اذهب للطوارئ إذا كان الحرق أكبر من كف اليد أو في الوجه أو اليدين أو القدمين أو الأعضاء التناسلية أو عميقًا أو كهربائيًا أو كيميائيًا، أو عند الأطفال وكبار السن.",
      ],
      en: [
        "Move the person away from the source and put out any flames on clothing.",
        "Cool the burn immediately under cool running tap water for at least 10–20 minutes.",
        "Remove rings, watches and tight clothing near the area before it swells — unless stuck to the skin.",
        "Cover with cling film or a clean, non-fluffy dressing.",
        "For chemical burns, flush with plenty of water for 20 minutes and remove contaminated clothing.",
        "Call an ambulance or go to the ER if the burn is larger than the person’s palm, on the face, hands, feet or genitals, deep, electrical or chemical, or in a child or older adult.",
      ],
    },
    dont: {
      ar: [
        "لا تضع ثلجًا أو معجون أسنان أو زبدة أو زيتًا",
        "لا تفقع الفقاعات",
        "لا تلصق مواد على الجلد المحروق",
      ],
      en: [
        "Do not apply ice, toothpaste, butter or oil",
        "Do not pop blisters",
        "Do not stick anything onto burnt skin",
      ],
    },
  },
  {
    id: "fainting",
    icon: "fa-person-falling",
    urgent: false,
    title: { ar: "الإغماء", en: "Fainting" },
    when: {
      ar: "فقدان الوعي لفترة قصيرة مع شحوب وتعرق.",
      en: "A brief loss of consciousness with pallor and sweating.",
    },
    steps: {
      ar: [
        "إذا شعر الشخص بقرب الإغماء فاجعله يجلس أو يستلقي فورًا.",
        "ضعه على ظهره وارفع ساقيه نحو 30 سم.",
        "فكّ الملابس الضيقة حول الرقبة وأمّن تهوية جيدة.",
        "تأكد من أنه يتنفس بشكل طبيعي. يفيق عادةً خلال دقيقة أو دقيقتين.",
        "بعد الإفاقة اتركه يستريح ثم يجلس تدريجيًا، وأعطه ماءً عندما يكون واعيًا تمامًا.",
        "إذا لم يفق خلال دقيقة أو توقف التنفس: اتصل بالإسعاف وابدأ الإنعاش القلبي الرئوي.",
      ],
      en: [
        "If someone feels faint, have them sit or lie down straight away.",
        "Lay them on their back and raise their legs about 30 cm.",
        "Loosen tight clothing around the neck and ensure fresh air.",
        "Check they are breathing normally. They usually recover within a minute or two.",
        "After recovery, let them rest, sit up slowly and offer water once fully alert.",
        "If they do not wake within a minute or stop breathing: call an ambulance and start CPR.",
      ],
    },
    dont: {
      ar: ["لا تعطِ طعامًا أو شرابًا لشخص غير واعٍ", "لا تتركه يقف بسرعة"],
      en: [
        "Do not give food or drink to an unconscious person",
        "Do not let them stand up quickly",
      ],
    },
    callExtra: {
      ar: "اتصل بالإسعاف إذا كان الإغماء مع ألم صدر أو خفقان أو إصابة بالرأس أو حمل أو سكري أو تكرر الإغماء.",
      en: "Call an ambulance if fainting comes with chest pain, palpitations, a head injury, pregnancy, diabetes, or if it keeps happening.",
    },
  },
  {
    id: "seizure",
    icon: "fa-bolt",
    urgent: true,
    title: { ar: "التشنجات (نوبة صرع)", en: "Seizure" },
    when: {
      ar: "حركات تشنجية لا إرادية مع فقدان الوعي.",
      en: "Uncontrolled jerking movements with loss of awareness.",
    },
    steps: {
      ar: [
        "ابقَ هادئًا وسجّل وقت بدء النوبة.",
        "أبعد الأشياء الصلبة أو الحادة من حوله وضع شيئًا ناعمًا تحت رأسه.",
        "فكّ ربطة العنق أو الملابس الضيقة وأزل النظارة.",
        "بعد توقف التشنج أدِر الشخص برفق على جانبه (وضعية الإفاقة).",
        "ابقَ بجانبه وطمئنه حتى يستعيد وعيه تمامًا.",
        "اتصل بالإسعاف إذا استمرت النوبة أكثر من 5 دقائق، أو تكررت، أو كانت أول نوبة، أو صعب التنفس بعدها، أو حدثت في الماء أو أثناء الحمل أو لدى مريض سكري.",
      ],
      en: [
        "Stay calm and note the time the seizure started.",
        "Clear hard or sharp objects away and cushion the head with something soft.",
        "Loosen ties or tight clothing and remove glasses.",
        "When the jerking stops, gently roll the person onto their side (recovery position).",
        "Stay with them and reassure them until fully awake.",
        "Call an ambulance if it lasts over 5 minutes, repeats, is a first seizure, breathing is difficult afterwards, or it happens in water, in pregnancy or in a person with diabetes.",
      ],
    },
    dont: {
      ar: [
        "لا تُمسك الشخص أو تقيّد حركته",
        "لا تضع شيئًا في فمه أبدًا",
        "لا تعطه ماءً أو دواءً حتى يفيق",
      ],
      en: [
        "Do not hold the person down or restrain them",
        "Never put anything in their mouth",
        "Do not give water or pills until fully awake",
      ],
    },
  },
  {
    id: "nosebleed",
    icon: "fa-head-side-mask",
    urgent: false,
    title: { ar: "نزيف الأنف", en: "Nosebleed" },
    when: { ar: "نزيف من الأنف.", en: "Bleeding from the nose." },
    steps: {
      ar: [
        "اجعل الشخص يجلس وينحني للأمام قليلًا (وليس للخلف).",
        "اضغط على الجزء اللين من الأنف (أسفل العظم) بإصبعين لمدة 10–15 دقيقة متواصلة دون ترك.",
        "اطلب منه التنفس من الفم، وضع كمادة باردة على الجسر إن أمكن.",
        "بعد التوقف تجنّب نفخ الأنف أو العبث به لمدة 24 ساعة.",
        "اطلب الرعاية الطبية إذا استمر النزيف أكثر من 20 دقيقة، أو كان بعد إصابة في الرأس، أو مع تناول مميعات الدم.",
      ],
      en: [
        "Have the person sit and lean slightly forward (not backwards).",
        "Pinch the soft part of the nose (below the bone) for 10–15 minutes continuously without releasing.",
        "Ask them to breathe through the mouth; a cold compress on the bridge may help.",
        "After it stops, avoid blowing or picking the nose for 24 hours.",
        "Seek medical care if it lasts more than 20 minutes, follows a head injury, or the person takes blood thinners.",
      ],
    },
    dont: {
      ar: ["لا تُرجع الرأس للخلف", "لا تحشُ الأنف بالقطن العميق"],
      en: [
        "Do not tilt the head back",
        "Do not pack the nose deeply with cotton",
      ],
    },
  },
  {
    id: "sprain",
    icon: "fa-bone",
    urgent: false,
    title: { ar: "الالتواء وإصابات العضلات", en: "Sprains & Strains" },
    when: {
      ar: "ألم وتورم بعد التواء مفصل أو شد عضلي.",
      en: "Pain and swelling after twisting a joint or pulling a muscle.",
    },
    steps: {
      ar: [
        "الراحة: توقف عن النشاط وحافظ على المنطقة دون حركة.",
        "الثلج: ضع كمادة باردة ملفوفة بقماش 15–20 دقيقة كل ساعتين إلى 3 ساعات خلال أول يومين.",
        "الضغط: لفّ المنطقة بضمادة مرنة دون إحكام شديد.",
        "الرفع: ارفع الطرف المصاب فوق مستوى القلب.",
        "اطلب الأشعة والطبيب إذا لم تستطع تحميل وزن عليه، أو كان هناك تشوه أو تورم شديد أو تنميل أو لم يتحسن الألم خلال بضعة أيام.",
      ],
      en: [
        "Rest: stop activity and keep the area still.",
        "Ice: apply a cold pack wrapped in cloth for 15–20 minutes every 2–3 hours for the first two days.",
        "Compress: wrap with an elastic bandage — snug, not tight.",
        "Elevate: raise the limb above heart level.",
        "Get an X-ray and see a doctor if you cannot bear weight, there is deformity, severe swelling, numbness, or pain does not improve in a few days.",
      ],
    },
    dont: {
      ar: ["لا تضع الثلج مباشرة على الجلد", "لا تضغط بالرباط بشدة"],
      en: [
        "Do not put ice directly on skin",
        "Do not wrap the bandage too tightly",
      ],
    },
  },
  {
    id: "stroke",
    icon: "fa-brain",
    urgent: true,
    title: { ar: "السكتة الدماغية (الجلطة)", en: "Stroke" },
    when: {
      ar: "كل دقيقة مهمة: العلاج السريع ينقذ الدماغ.",
      en: "Every minute counts: fast treatment saves brain tissue.",
    },
    steps: {
      ar: [
        "افحص علامات «FAST»: الوجه (انحراف أحد جانبي الفم)، الذراع (ضعف أو سقوط ذراع واحدة)، الكلام (تلعثم أو صعوبة)، الوقت (اتصل فورًا).",
        "اتصل بالإسعاف (123) فورًا حتى لو اختفت الأعراض.",
        "سجّل الوقت الذي بدأت فيه الأعراض لإبلاغ الفريق الطبي.",
        "أجلس المريض أو أضجعه بوضع مريح وطمئنه، ولا تتركه وحده.",
        "فكّ الملابس الضيقة، وإذا فقد الوعي وكان يتنفس فاقلبه على جنبه.",
      ],
      en: [
        "Check the FAST signs: Face (one side drooping), Arm (weakness or drift of one arm), Speech (slurred or confused), Time (call at once).",
        "Call the ambulance (123) immediately — even if symptoms disappear.",
        "Note the time the symptoms began and tell the medical team.",
        "Keep the person comfortable, seated or lying down, reassure them, and do not leave them alone.",
        "Loosen tight clothing; if unconscious but breathing, place them on their side.",
      ],
    },
    dont: {
      ar: [
        "لا تعطه أكلًا أو شرابًا أو أدوية",
        "لا تنتظر لترى هل ستتحسن الأعراض",
      ],
      en: [
        "Do not give food, drink or medicines",
        "Do not wait to see if symptoms improve",
      ],
    },
  },
];

/* ---------- Elderly care ---------- */
window.ELDERLY = [
  {
    id: "falls",
    icon: "fa-person-cane",
    title: { ar: "الوقاية من السقوط", en: "Preventing Falls" },
    intro: {
      ar: "نحو 1 من كل 4 من كبار السن يسقط كل عام (CDC)، وأغلب السقطات يمكن الوقاية منها.",
      en: "About 1 in 4 older adults falls each year (CDC), and most falls can be prevented.",
    },
    tips: {
      ar: [
        "أزل السجاد المنزلق والأسلاك المكشوفة من الممرات.",
        "ركّب مقابض إمساك في الحمّام وبجانب المرحاض، وضع فرشة مانعة للانزلاق في البانيو.",
        "أضف إضاءة كافية وضوء ليلي في الطريق إلى الحمّام.",
        "ارتدِ أحذية مغلقة بنعل مانع للانزلاق وتجنّب الجوارب الملساء.",
        "قم من السرير أو الكرسي ببطء وانتظر لحظة قبل المشي لتجنب الدوخة.",
        "راجع الطبيب بشأن الأدوية المسببة للدوخة وافحص النظر والسمع سنويًا.",
      ],
      en: [
        "Remove loose rugs and trailing cables from walkways.",
        "Fit grab bars in the bathroom and beside the toilet, and use a non-slip mat in the shower.",
        "Add good lighting and a night light on the way to the bathroom.",
        "Wear closed shoes with non-slip soles; avoid slippery socks.",
        "Rise slowly from bed or a chair and pause before walking to avoid dizziness.",
        "Ask your doctor to review medicines that cause dizziness, and check eyesight and hearing yearly.",
      ],
    },
  },
  {
    id: "nutrition",
    icon: "fa-bowl-food",
    title: { ar: "التغذية", en: "Nutrition" },
    intro: {
      ar: "تقل الشهية والإحساس بالعطش مع التقدم في العمر، لذا يحتاج الجسم لتغذية مركّزة ومنتظمة.",
      en: "Appetite and thirst often decline with age, so meals need to be nutrient-dense and regular.",
    },
    tips: {
      ar: [
        "قسّم الطعام إلى 4–5 وجبات صغيرة بدل 3 كبيرة إذا قلّت الشهية.",
        "قدّم بروتينًا في كل وجبة (بيض، لبن، سمك، دجاج، عدس) للحفاظ على العضلات.",
        "اشرب السوائل طوال اليوم حتى مع غياب العطش، ما لم يحدد الطبيب غير ذلك (مثل مريض القلب أو الكلى).",
        "أكثر من الألياف (خضروات، فاكهة، حبوب كاملة) لتجنب الإمساك.",
        "اسأل الطبيب عن فيتامين د والكالسيوم لصحة العظام.",
        "اجعل الطعام سهل المضغ والبلع، وراجع طبيب الأسنان إذا كان الأكل مؤلمًا.",
        "راقب الوزن؛ فقدان الوزن غير المقصود يستدعي مراجعة الطبيب.",
      ],
      en: [
        "Offer 4–5 small meals instead of 3 large ones if appetite is low.",
        "Include protein at each meal (eggs, dairy, fish, chicken, lentils) to protect muscle.",
        "Encourage fluids all day even without thirst, unless a doctor advises otherwise (e.g. heart or kidney disease).",
        "Add fibre (vegetables, fruit, whole grains) to prevent constipation.",
        "Ask the doctor about vitamin D and calcium for bone health.",
        "Make food easy to chew and swallow, and see a dentist if eating is painful.",
        "Watch weight — unintentional weight loss needs a doctor’s review.",
      ],
    },
  },
  {
    id: "personal",
    icon: "fa-hand-holding-heart",
    title: { ar: "العناية الشخصية", en: "Personal Care" },
    intro: {
      ar: "حافظ على كرامة وخصوصية كبير السن، وشجّعه على فعل ما يستطيعه بنفسه.",
      en: "Protect the older person’s dignity and privacy, and encourage them to do what they can for themselves.",
    },
    tips: {
      ar: [
        "اجعل الاستحمام في غرفة دافئة، مع كرسي استحمام ومقابض ثابتة، وتحقق من حرارة الماء.",
        "جفّف الجلد جيدًا خاصة في الثنيات، وبلّله بمرطب لمنع الجفاف والتشقق.",
        "نظّف الأسنان أو طقم الأسنان يوميًا، وافحص الفم دوريًا.",
        "قصّ الأظافر بانتظام واعتنِ بالقدمين خاصةً لمرضى السكري.",
        "ساعد في استخدام الحمّام بانتظام للوقاية من الإمساك وسلس البول، واحتفظ بالخصوصية.",
        "افحص الجلد باستمرار بحثًا عن احمرار أو جروح خاصة عند من يقضي وقتًا طويلًا جالسًا أو في السرير.",
      ],
      en: [
        "Bathe in a warm room with a shower seat and secure grab bars, and always check the water temperature.",
        "Dry skin well, especially in folds, and moisturise to prevent dryness and cracking.",
        "Clean teeth or dentures daily and check the mouth regularly.",
        "Trim nails regularly and look after the feet — especially with diabetes.",
        "Assist with regular toileting to prevent constipation and incontinence, while keeping privacy.",
        "Check skin regularly for redness or sores, particularly if the person sits or lies for long periods.",
      ],
    },
  },
  {
    id: "movement",
    icon: "fa-person-walking-with-cane",
    title: { ar: "الحركة الآمنة", en: "Safe Movement" },
    intro: {
      ar: "الحركة المنتظمة تحافظ على الاستقلالية وتقلل السقوط والاكتئاب.",
      en: "Regular movement preserves independence and reduces falls and low mood.",
    },
    tips: {
      ar: [
        "ابدأ بالمشي القصير في المنزل أو الحديقة وزد المدة تدريجيًا.",
        "أضف تمارين توازن بسيطة (الوقوف على قدم واحدة بجانب حائط أو كرسي ثابت) 3 أيام أسبوعيًا.",
        "تمارين المقاومة الخفيفة بالأوزان الصغيرة أو أشرطة المطاط مرتين أسبوعيًا.",
        "استخدم العصا أو المشاية إذا نصح بها الطبيب أو أخصائي العلاج الطبيعي.",
        "عند النقل من السرير إلى الكرسي: ثبّت العجلات، وأمسك الشخص من الجذع لا من الذراعين.",
        "قاطع الجلوس الطويل بالوقوف والتمدد كل ساعة.",
      ],
      en: [
        "Start with short walks around the home or garden and build up gradually.",
        "Add simple balance exercises (standing on one leg beside a wall or sturdy chair) on 3 days a week.",
        "Light resistance exercises with small weights or bands twice a week.",
        "Use a cane or walker if advised by the doctor or physiotherapist.",
        "When transferring from bed to chair: lock wheels and support the trunk, not the arms.",
        "Break up long sitting with standing and stretching every hour.",
      ],
    },
  },
  {
    id: "daily",
    icon: "fa-people-roof",
    title: {
      ar: "الحياة اليومية والصحة النفسية",
      en: "Daily Life & Wellbeing",
    },
    intro: {
      ar: "العزلة والوحدة تؤثران على الصحة بقدر التدخين؛ التواصل الاجتماعي جزء من العلاج.",
      en: "Isolation and loneliness affect health; social connection is part of good care.",
    },
    tips: {
      ar: [
        "حافظ على روتين يومي ثابت للنوم والأكل والأدوية.",
        "شجّع الزيارات والمكالمات والأنشطة الاجتماعية أو الدينية والهوايات.",
        "استخدم علبة الأدوية الأسبوعية ومنبّهات الأدوية.",
        "اترك أرقام الطوارئ والأقارب والطبيب بخط كبير بجانب الهاتف.",
        "انتبه للتغيرات المفاجئة في الذاكرة أو المزاج أو الارتباك أو فقدان الاهتمام، وراجع الطبيب فورًا.",
        "اعتنِ بنفسك أيضًا إذا كنت مقدّم رعاية: اطلب المساعدة وخذ فترات راحة.",
      ],
      en: [
        "Keep a steady daily routine for sleep, meals and medicines.",
        "Encourage visits, calls, social or faith activities and hobbies.",
        "Use a weekly pill organiser and medication alarms.",
        "Keep emergency numbers, family and the doctor’s number in large print by the phone.",
        "Watch for sudden changes in memory, mood, confusion or loss of interest and see a doctor promptly.",
        "If you are a caregiver, look after yourself too: ask for help and take breaks.",
      ],
    },
  },
];

window.HOME_CHECKLIST = [
  {
    ar: "لا توجد سجادات منزلقة أو أسلاك مكشوفة في الممرات",
    en: "No loose rugs or trailing cables in walkways",
  },
  {
    ar: "إضاءة جيدة في كل الغرف والسلالم",
    en: "Good lighting in all rooms and on stairs",
  },
  {
    ar: "ضوء ليلي في الطريق إلى الحمّام",
    en: "Night light on the way to the bathroom",
  },
  {
    ar: "مقابض إمساك في الحمّام وبجانب المرحاض",
    en: "Grab bars in the bathroom and beside the toilet",
  },
  { ar: "فرشة مانعة للانزلاق في الاستحمام", en: "Non-slip mat in the shower" },
  {
    ar: "درابزين ثابت على جانبي السلم",
    en: "Sturdy handrails on both sides of stairs",
  },
  {
    ar: "الأشياء المستخدمة يوميًا في متناول اليد دون استخدام سلم",
    en: "Everyday items within easy reach (no step-stool needed)",
  },
  {
    ar: "أرقام الطوارئ مكتوبة بخط كبير بجانب الهاتف",
    en: "Emergency numbers in large print by the phone",
  },
  {
    ar: "كاشف دخان يعمل ومعلوم مكان طفاية الحريق",
    en: "Working smoke alarm and known fire extinguisher location",
  },
  {
    ar: "قائمة الأدوية محدثة ومحفوظة في مكان واضح",
    en: "Up-to-date medicine list kept somewhere visible",
  },
];

/* ---------- FAQ for “Ask a Nurse” ---------- */
window.FAQ = [
  {
    q: {
      ar: "كم مرة أقيس ضغطي في المنزل؟",
      en: "How often should I measure my blood pressure at home?",
    },
    a: {
      ar: "يحدد الطبيب ذلك حسب حالتك. عادةً يُنصح بالقياس صباحًا ومساءً لمدة 7 أيام قبل زيارة الطبيب، أو بحسب خطة العلاج. سجّل القراءات وأحضرها معك.",
      en: "Your doctor decides based on your condition. A common approach is morning and evening readings for 7 days before a clinic visit, or as your treatment plan says. Log the readings and bring them along.",
    },
  },
  {
    q: {
      ar: "متى يجب تغيير ضمادة الجرح؟",
      en: "How often should I change a wound dressing?",
    },
    a: {
      ar: "عادةً مرة يوميًا أو عند تبللها أو اتساخها أو حسب تعليمات الطبيب/الممرض. اغسل يديك قبل التغيير وبعده.",
      en: "Usually once a day, or sooner if wet or dirty, or as your doctor or nurse instructs. Wash your hands before and after.",
    },
  },
  {
    q: {
      ar: "ماذا أفعل إذا نسيت جرعة دواء؟",
      en: "What should I do if I miss a dose of medicine?",
    },
    a: {
      ar: "راجع النشرة الداخلية أو اسأل الصيدلي؛ تختلف الإجابة حسب الدواء. لا تضاعف الجرعة التالية إلا إذا أرشدك المختص بذلك.",
      en: "Check the leaflet or ask your pharmacist — the answer depends on the medicine. Do not double the next dose unless a professional tells you to.",
    },
  },
  {
    q: {
      ar: "ما الفرق بين السكر الصائم والتراكمي؟",
      en: "What is the difference between fasting glucose and HbA1c?",
    },
    a: {
      ar: "السكر الصائم يعكس مستوى السكر لحظة الفحص بعد صيام 8 ساعات، بينما السكر التراكمي (HbA1c) يعكس متوسط السكر في آخر 2–3 أشهر تقريبًا.",
      en: "Fasting glucose shows your sugar at the moment of testing after an 8-hour fast, while HbA1c reflects your average over roughly the last 2–3 months.",
    },
  },
  {
    q: {
      ar: "كيف أعرف أن الحمّى خطيرة؟",
      en: "How do I know whether a fever is serious?",
    },
    a: {
      ar: "الحمّى مع تيبّس الرقبة أو طفح أو صعوبة تنفس أو ارتباك أو استمرارها أكثر من 3 أيام، أو في طفل أقل من 3 أشهر، تحتاج تقييمًا طبيًا عاجلًا.",
      en: "Fever with a stiff neck, rash, breathing difficulty, confusion, lasting over 3 days, or in a baby under 3 months needs urgent medical assessment.",
    },
  },
  {
    q: {
      ar: "هل يمكن أن أستشير الممرض في حالة طارئة عبر الموقع؟",
      en: "Can I use this site to consult a nurse in an emergency?",
    },
    a: {
      ar: "لا. الحالات الطارئة تتطلب الاتصال بالإسعاف (123) أو التوجه لأقرب طوارئ فورًا وعدم انتظار الرد.",
      en: "No. In an emergency call the ambulance (123) or go to the nearest emergency department immediately — do not wait for a reply.",
    },
  },
];
