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
