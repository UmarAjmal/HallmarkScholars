export type Lang = "en" | "ar";

export type MilestoneStatus = "done" | "active" | "upcoming";

export type Content = {
  meta: { title: string; description: string };
  nav: {
    services: string;
    howItWorks: string;
    about: string;
    faq: string;
    packages: string;
  };
  cta: { bookFree: string; seeHow: string; bookNow: string };
  langToggle: { ariaToAr: string; ariaToEn: string };
  menu: { open: string; close: string };
  hero: {
    eyebrow: string;
    headline: string;
    sub: string;
    trust: { free: string; meet: string; languages: string };
  };
  roadmap: {
    title: string;
    subtitle: string;
    onTrack: string;
    nextSession: string;
    promise: string;
    items: { title: string; desc: string; status: MilestoneStatus }[];
  };
  problem: { heading: string; sub: string; cards: { title: string }[] };
  services: {
    heading: string;
    sub: string;
    ethical: string;
    items: { title: string; desc: string }[];
  };
  howItWorks: {
    heading: string;
    sub: string;
    steps: { title: string; desc: string }[];
  };
  packages: {
    heading: string;
    sub: string;
    popular: string;
    items: {
      name: string;
      desc: string;
      price: string;
      popular?: boolean;
      features: string[];
    }[];
  };
  about: {
    heading: string;
    tagline: string;
    p1: string;
    p2: string;
    founderTitle: string;
    founderBio: string;
    ethics: string;
  };
  testimonials: { heading: string; placeholder: string; badge: string };
  faq: { heading: string; sub: string; items: { q: string; a: string }[] };
  finalCta: { heading: string; sub: string };
  footer: {
    tagline: string;
    contact: string;
    navigation: string;
    connect: string;
    rights: string;
    privacy: string;
    terms: string;
    linkedin: string;
    instagram: string;
    x: string;
    whatsapp: string;
  };
  legal: {
    privacyTitle: string;
    privacyBody: string;
    termsTitle: string;
    termsBody: string;
    backHome: string;
  };
};

const en: Content = {
  meta: {
    title: "Hallmark Scholars — Research Mentoring for Master's & PhD Students",
    description:
      "One-on-one research mentoring for Master's and PhD students: methodology, literature review, and supervisor feedback. Your work stays yours.",
  },
  nav: {
    services: "Services",
    howItWorks: "How It Works",
    about: "About",
    faq: "FAQ",
    packages: "Packages",
  },
  cta: {
    bookFree: "Book Free Session",
    seeHow: "See How It Works",
    bookNow: "Book Now",
  },
  langToggle: {
    ariaToAr: "Switch language to Arabic",
    ariaToEn: "Switch language to English",
  },
  menu: {
    open: "Toggle navigation menu",
    close: "Close navigation menu",
  },
  hero: {
    eyebrow: "Research Mentoring for Master's & PhD Students",
    headline: "Stuck on your thesis? Get clear direction, fast.",
    sub: "One-on-one sessions with research mentors to help you with methodology, literature review, and supervisor feedback. Your work stays yours.",
    trust: {
      free: "Free first session",
      meet: "Online via Google Meet",
      languages: "English & Arabic",
    },
  },
  roadmap: {
    title: "Research Roadmap",
    subtitle: "1-on-1 Thesis Milestone Plan",
    onTrack: "On Track",
    nextSession: "Next Session",
    promise: "Your research stays yours. We guide you.",
    items: [
      {
        title: "Research Question & Scope",
        desc: "Narrowed topic in Free Clarity Session",
        status: "done",
      },
      {
        title: "Literature Review Matrix",
        desc: "Search strategy & synthesis outline",
        status: "done",
      },
      {
        title: "Methodology & Data Plan",
        desc: "Aligning SPSS / R / Python workflow",
        status: "active",
      },
      {
        title: "Supervisor Feedback & Viva Prep",
        desc: "Actionable revision & defense practice",
        status: "upcoming",
      },
    ],
  },
  problem: {
    heading: "Sound familiar?",
    sub: "Most Master's and PhD students hit the same roadblocks—especially when studying abroad without structured 1-on-1 guidance.",
    cards: [
      { title: "Not sure where to start with your research topic" },
      { title: "Methodology feels overwhelming" },
      { title: "Supervisor feedback is hard to act on" },
      { title: "Deadlines are closing in and progress is slow" },
    ],
  },
  services: {
    heading: "Practical mentoring for every stage",
    sub: "Focused 1-on-1 sessions tailored to your thesis, field, and university requirements.",
    ethical: "We teach and guide. You do the work.",
    items: [
      {
        title: "Research Proposal Guidance",
        desc: "Refine your research questions, objectives, and proposal structure so your topic gets approved faster.",
      },
      {
        title: "Methodology & Research Design",
        desc: "Choose and justify the right qualitative, quantitative, or mixed-methods approach for your study.",
      },
      {
        title: "Literature Review Strategy",
        desc: "Learn how to search databases systematically, organize sources, and synthesize clear research gaps.",
      },
      {
        title: "Data Analysis Training (Python, SPSS, R)",
        desc: "Hands-on walkthroughs to help you run tests, interpret outputs, and present your findings accurately.",
      },
      {
        title: "Academic Writing Feedback & Structure",
        desc: "Detailed structural feedback on your drafts and practical help turning supervisor comments into revisions.",
      },
      {
        title: "Viva / Defense Preparation",
        desc: "Mock defense sessions and examiner-style Q&A so you walk into your viva calm and prepared.",
      },
    ],
  },
  howItWorks: {
    heading: "How It Works",
    sub: "A simple, transparent process—starting with a free 30-minute conversation.",
    steps: [
      {
        title: "Book a free session",
        desc: "Choose a time that suits you.",
      },
      {
        title: "Get clarity",
        desc: "We identify where you're stuck and map next steps.",
      },
      {
        title: "Move forward",
        desc: "Continue with ongoing mentoring if it's a fit.",
      },
    ],
  },
  packages: {
    heading: "Mentoring Packages",
    sub: "Start with a free 30-minute clarity session. Choose ongoing support only if it fits your goals.",
    popular: "Most Popular",
    items: [
      {
        name: "Free Clarity Session",
        desc: "30-minute intro via Google Meet",
        price: "Free",
        features: [
          "Pinpoint where your research is stuck",
          "Map practical next steps",
          "No obligation to continue",
        ],
      },
      {
        name: "Single Session",
        desc: "Focused 1-on-1 deep dive",
        price: "On request",
        features: [
          "Deep dive on one chapter or problem",
          "Methodology, data, or feedback review",
          "Written action summary after the call",
        ],
      },
      {
        name: "Monthly Mentoring",
        desc: "Ongoing milestone accountability",
        price: "On request",
        popular: true,
        features: [
          "Regular 1-on-1 mentoring sessions",
          "Draft structure & supervisor feedback prep",
          "Async check-ins between sessions",
        ],
      },
    ],
  },
  about: {
    heading: "Our Approach & Ethics",
    tagline: "Your research stays yours. We guide you.",
    p1: "Studying for a Master's or PhD abroad—whether in the UK, US, Canada, or Australia—comes with unfamiliar academic expectations. We exist to bridge that gap through honest, 1-on-1 mentoring.",
    p2: "We never write theses, papers, or assignments on your behalf. Instead, we teach you how to structure arguments, design sound methodology, analyze your own data, and respond to supervisor feedback with confidence.",
    founderTitle: "Mentor background",
    founderBio:
      "Insert verified mentor background, academic discipline focus, and mentoring experience here. No credentials or affiliations are assumed.",
    ethics: "100% Guidance & Mentoring — Zero Ghostwriting",
  },
  testimonials: {
    heading: "Student Testimonials",
    placeholder:
      "This section appears in production only when verified student testimonials are added.",
    badge: "Coming soon",
  },
  faq: {
    heading: "Frequently Asked Questions",
    sub: "Clear answers about how our mentoring works and what to expect.",
    items: [
      {
        q: "Is the first session really free?",
        a: "Yes. Your first 30-minute clarity session is completely free with no obligation. We use it to understand your research stage, identify bottlenecks, and map your next steps.",
      },
      {
        q: "Do you write my thesis or research?",
        a: "No. We mentor and guide; all work remains yours.",
      },
      {
        q: "Which fields do you support?",
        a: "We support Master's and PhD students across social sciences, business, education, engineering, health sciences, and computing—especially research design, literature synthesis, and quantitative/qualitative analysis.",
      },
      {
        q: "How do sessions work?",
        a: "All sessions are held live 1-on-1 via Google Meet in English or Arabic. You share your current draft, supervisor notes, or dataset ahead of time, and we work through it together step by step.",
      },
      {
        q: "What time zones do you cover?",
        a: "We offer flexible scheduling across Gulf/Arabian time zones (AST/GST) as well as UK, US, Canadian, and Australian university schedules.",
      },
      {
        q: "Is what I share confidential?",
        a: "Yes. Everything you share—proposals, drafts, datasets, and supervisor feedback—is kept strictly confidential and never shared or reused.",
      },
    ],
  },
  finalCta: {
    heading: "Ready for clarity on your research?",
    sub: "Book a free 30-minute session to talk through where you're stuck and map your next milestone.",
  },
  footer: {
    tagline: "Your research stays yours. We guide you.",
    contact: "Contact",
    navigation: "Navigation",
    connect: "Connect",
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    x: "X",
    whatsapp: "WhatsApp",
  },
  legal: {
    privacyTitle: "Privacy Policy",
    privacyBody:
      "We collect only the information you share when you book a session or contact us (such as your name, email, and research context). We use it solely to schedule mentoring and communicate with you. Drafts, datasets, and supervisor notes you share are treated as confidential and are not reused or disclosed. We do not sell personal data. Booking may also be processed by our scheduling provider (Calendly).",
    termsTitle: "Terms of Service",
    termsBody:
      "Hallmark Scholars provides research mentoring and academic guidance only. We do not write theses, papers, or assignments on your behalf. You remain responsible for your own work, academic integrity, and university requirements. Sessions are delivered online. The first clarity session is free and creates no obligation to purchase further mentoring.",
    backHome: "Back to home",
  },
};

const ar: Content = {
  meta: {
    title: "Hallmark Scholars — إرشاد بحثي لطلبة الماجستير والدكتوراه",
    description:
      "جلسات إرشاد بحثي فردية لطلبة الماجستير والدكتوراه: المنهجية، مراجعة الأدبيات، وملاحظات المشرف. عملك يبقى لك.",
  },
  nav: {
    services: "الخدمات",
    howItWorks: "كيف نعمل",
    about: "من نحن",
    faq: "الأسئلة الشائعة",
    packages: "الباقات",
  },
  cta: {
    bookFree: "احجز جلسة مجانية",
    seeHow: "تعرّف على آلية العمل",
    bookNow: "احجز الآن",
  },
  langToggle: {
    ariaToAr: "التبديل إلى اللغة العربية",
    ariaToEn: "التبديل إلى اللغة الإنجليزية",
  },
  menu: {
    open: "فتح قائمة التنقل",
    close: "إغلاق قائمة التنقل",
  },
  hero: {
    eyebrow: "إرشاد بحثي لطلبة الماجستير والدكتوراه",
    headline: "عالق في رسالتك العلمية؟ احصل على توجيه واضح بسرعة.",
    sub: "جلسات فردية مع مرشدين بحثيين لمساعدتك في المنهجية ومراجعة الأدبيات وملاحظات المشرف. عملك يبقى لك.",
    trust: {
      free: "الجلسة الأولى مجانية",
      meet: "عبر الإنترنت على Google Meet",
      languages: "الإنجليزية والعربية",
    },
  },
  roadmap: {
    title: "خارطة طريق البحث",
    subtitle: "خطة مراحل الرسالة — جلسات فردية",
    onTrack: "على المسار",
    nextSession: "الجلسة التالية",
    promise: "بحثك يبقى لك. نحن نرشدك.",
    items: [
      {
        title: "سؤال البحث والنطاق",
        desc: "تضييق الموضوع في جلسة الوضوح المجانية",
        status: "done",
      },
      {
        title: "مصفوفة مراجعة الأدبيات",
        desc: "استراتيجية البحث ومخطط التركيب",
        status: "done",
      },
      {
        title: "المنهجية وخطة البيانات",
        desc: "مواءمة مسار SPSS / R / Python",
        status: "active",
      },
      {
        title: "ملاحظات المشرف والتحضير للمناقشة",
        desc: "تعديلات عملية وتدريب على الدفاع",
        status: "upcoming",
      },
    ],
  },
  problem: {
    heading: "هل يبدو هذا مألوفًا؟",
    sub: "معظم طلبة الماجستير والدكتوراه يواجهون العقبات نفسها—خاصة عند الدراسة في الخارج دون إرشاد فردي منظم.",
    cards: [
      { title: "لا تعرف من أين تبدأ في موضوع بحثك" },
      { title: "المنهجية تبدو مرهقة" },
      { title: "صعب تحويل ملاحظات المشرف إلى خطوات" },
      { title: "المواعيد النهائية تقترب والتقدم بطيء" },
    ],
  },
  services: {
    heading: "إرشاد عملي في كل مرحلة",
    sub: "جلسات فردية مركّزة تناسب رسالتك وتخصصك ومتطلبات جامعتك.",
    ethical: "نحن نعلّم ونرشد. أنت تنجز العمل.",
    items: [
      {
        title: "توجيه مقترح البحث",
        desc: "صقل أسئلة البحث والأهداف وهيكل المقترح حتى يُعتمد موضوعك أسرع.",
      },
      {
        title: "المنهجية وتصميم البحث",
        desc: "اختيار وتبرير المنهج النوعي أو الكمي أو المختلط الأنسب لدراستك.",
      },
      {
        title: "استراتيجية مراجعة الأدبيات",
        desc: "تعلّم البحث المنهجي في قواعد البيانات وتنظيم المصادر وصياغة فجوة بحثية واضحة.",
      },
      {
        title: "تدريب تحليل البيانات (Python وSPSS وR)",
        desc: "شرح تطبيقي لتشغيل الاختبارات وتفسير النتائج وعرضها بدقة.",
      },
      {
        title: "ملاحظات الكتابة الأكاديمية والهيكل",
        desc: "تغذية راجعة هيكلية على مسوداتك ومساعدة عملية لتحويل تعليقات المشرف إلى تعديلات.",
      },
      {
        title: "التحضير للمناقشة / الدفاع",
        desc: "جلسات محاكاة وأسئلة بأسلوب الممتحن لتدخل المناقشة بهدوء واستعداد.",
      },
    ],
  },
  howItWorks: {
    heading: "كيف نعمل",
    sub: "عملية بسيطة وواضحة—تبدأ بمحادثة مجانية مدتها 30 دقيقة.",
    steps: [
      {
        title: "احجز جلسة مجانية",
        desc: "اختر الوقت الذي يناسبك.",
      },
      {
        title: "احصل على وضوح",
        desc: "نحدد أين أنت عالق ونرسم الخطوات التالية.",
      },
      {
        title: "تقدّم إلى الأمام",
        desc: "تابع الإرشاد المستمر إن كان مناسبًا لك.",
      },
    ],
  },
  packages: {
    heading: "باقات الإرشاد",
    sub: "ابدأ بجلسة وضوح مجانية مدتها 30 دقيقة. اختر الدعم المستمر فقط إذا ناسب أهدافك.",
    popular: "الأكثر طلبًا",
    items: [
      {
        name: "جلسة وضوح مجانية",
        desc: "مقدمة 30 دقيقة عبر Google Meet",
        price: "مجاناً",
        features: [
          "تحديد أين يتوقف بحثك",
          "رسم خطوات عملية تالية",
          "دون أي التزام بالاستمرار",
        ],
      },
      {
        name: "جلسة واحدة",
        desc: "تعمّق فردي مركّز",
        price: "حسب الطلب",
        features: [
          "تعمّق في فصل أو مشكلة واحدة",
          "مراجعة المنهجية أو البيانات أو الملاحظات",
          "ملخص مكتوب للخطوات بعد المكالمة",
        ],
      },
      {
        name: "إرشاد شهري",
        desc: "متابعة مستمرة للمراحل",
        price: "حسب الطلب",
        popular: true,
        features: [
          "جلسات إرشاد فردية منتظمة",
          "هيكل المسودة والتحضير لملاحظات المشرف",
          "متابعة بين الجلسات",
        ],
      },
    ],
  },
  about: {
    heading: "منهجنا وأخلاقياتنا",
    tagline: "بحثك يبقى لك. نحن نرشدك.",
    p1: "دراسة الماجستير أو الدكتوراه في الخارج—سواء في المملكة المتحدة أو الولايات المتحدة أو كندا أو أستراليا—تحمل توقعات أكاديمية غير مألوفة. نحن موجودون لسد هذه الفجوة عبر إرشاد فردي صادق.",
    p2: "لا نكتب الرسائل أو الأوراق أو الواجبات نيابة عنك. بل نعلّمك كيف تبني الحجج، وتصمم منهجية سليمة، وتحلل بياناتك بنفسك، وترد على ملاحظات المشرف بثقة.",
    founderTitle: "خلفية المرشد",
    founderBio:
      "أضف هنا الخلفية الأكاديمية الموثّقة للمرشد، ومجال التخصص، وخبرة الإرشاد. لا نفترض أي مؤهلات أو انتماءات.",
    ethics: "إرشاد وتوجيه بالكامل — بلا كتابة بديلة",
  },
  testimonials: {
    heading: "شهادات الطلبة",
    placeholder:
      "يظهر هذا القسم في النسخة النهائية فقط بعد إضافة شهادات موثّقة من الطلبة.",
    badge: "قريبًا",
  },
  faq: {
    heading: "الأسئلة الشائعة",
    sub: "إجابات واضحة عن آلية الإرشاد وما يمكن توقعه.",
    items: [
      {
        q: "هل الجلسة الأولى مجانية فعلًا؟",
        a: "نعم. جلسة الوضوح الأولى مدتها 30 دقيقة مجانية تمامًا ودون التزام. نستخدمها لفهم مرحلة بحثك وتحديد العقبات ورسم الخطوات التالية.",
      },
      {
        q: "هل تكتبون رسالتي أو بحثي؟",
        a: "لا. نحن نرشد ونوجّه؛ كل العمل يبقى لك.",
      },
      {
        q: "ما التخصصات التي تدعمونها؟",
        a: "ندعم طلبة الماجستير والدكتوراه في العلوم الاجتماعية وإدارة الأعمال والتربية والهندسة والعلوم الصحية والحوسبة—خصوصًا تصميم البحث وتركيب الأدبيات والتحليل الكمي والنوعي.",
      },
      {
        q: "كيف تتم الجلسات؟",
        a: "كل الجلسات مباشرة وفردية عبر Google Meet بالإنجليزية أو العربية. تشارك مسودتك الحالية أو ملاحظات المشرف أو مجموعة البيانات مسبقًا، ونعمل عليها معًا خطوة بخطوة.",
      },
      {
        q: "ما المناطق الزمنية التي تغطونها؟",
        a: "نوفر جدولة مرنة عبر توقيت الخليج (AST/GST) وكذلك جداول جامعات المملكة المتحدة والولايات المتحدة وكندا وأستراليا.",
      },
      {
        q: "هل ما أشاركه يبقى سريًا؟",
        a: "نعم. كل ما تشاركه—المقترحات والمسودات ومجموعات البيانات وملاحظات المشرف—يُحفظ بسرية تامة ولا يُشارك أو يُعاد استخدامه.",
      },
    ],
  },
  finalCta: {
    heading: "جاهز لوضوح أكبر في بحثك؟",
    sub: "احجز جلسة مجانية مدتها 30 دقيقة لنتحدث عما يعيقك ونحدد مرحلتك التالية.",
  },
  footer: {
    tagline: "بحثك يبقى لك. نحن نرشدك.",
    contact: "التواصل",
    navigation: "التنقل",
    connect: "تابعنا",
    rights: "جميع الحقوق محفوظة.",
    privacy: "سياسة الخصوصية",
    terms: "شروط الخدمة",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    x: "X",
    whatsapp: "WhatsApp",
  },
  legal: {
    privacyTitle: "سياسة الخصوصية",
    privacyBody:
      "نجمع فقط المعلومات التي تشاركها عند حجز جلسة أو التواصل معنا (مثل الاسم والبريد الإلكتروني وسياق البحث). نستخدمها لجدولة الإرشاد والتواصل معك فقط. المسودات والبيانات وملاحظات المشرف التي تشاركها تُعامل بسرية ولا يُعاد استخدامها أو الكشف عنها. لا نبيع البيانات الشخصية. قد تتم معالجة الحجز أيضًا عبر مزوّد الجدولة (Calendly).",
    termsTitle: "شروط الخدمة",
    termsBody:
      "تقدم Hallmark Scholars إرشادًا بحثيًا وتوجيهًا أكاديميًا فقط. لا نكتب الرسائل أو الأوراق أو الواجبات نيابة عنك. تبقى أنت مسؤولًا عن عملك والنزاهة الأكاديمية ومتطلبات جامعتك. تُقدَّم الجلسات عبر الإنترنت. الجلسة الأولى مجانية ولا تُنشئ أي التزام بشراء إرشاد إضافي.",
    backHome: "العودة للرئيسية",
  },
};

export const content: Record<Lang, Content> = { en, ar };