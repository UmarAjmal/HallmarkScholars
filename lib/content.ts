import {
  servicesPageAr,
  servicesPageEn,
  type ServicesPageContent,
} from "@/lib/services-page-content";
import { servicePagesAr } from "@/lib/service-pages-ar";
import { servicePagesEn } from "@/lib/service-pages-en";
import type { ServicePagesPack } from "@/lib/service-pages";

export type Lang = "en" | "ar";

export type MilestoneStatus = "done" | "active" | "upcoming";

export type Content = {
  meta: { title: string; description: string };
  topAlert: {
    ariaLabel: string;
    confidential: string;
    christmas: string;
    referralCode: string;
    bookPaid: string;
  };
  nav: {
    services: string;
    howItWorks: string;
    about: string;
    faq: string;
  };
  cta: { bookFree: string; seeHow: string; bookNow: string; whatsapp: string };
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
  problem: {
    heading: string;
    sub: string;
    timelineLabel: string;
    scrollHint: string;
    steps: { phase: string; title: string; roadblock?: string }[];
  };
  services: {
    heading: string;
    sub: string;
    ethical: string;
    viewAll: string;
    items: { title: string; desc: string; href: string }[];
  };
  servicesPage: ServicesPageContent;
  servicePages: ServicePagesPack;
  howItWorks: {
    heading: string;
    sub: string;
    steps: { title: string; desc: string }[];
  };
  about: {
    heading: string;
    tagline: string;
    p1: string;
    p2: string;
    teamTitle: string;
    teamBio: string;
    teamHighlight: string;
  };
  testimonials: {
    heading: string;
    sub: string;
    items: { quote: string; name: string; program: string }[];
  };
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
  agent: {
    title: string;
    subtitle: string;
    open: string;
    close: string;
    placeholder: string;
    send: string;
    greeting: string;
    thinking: string;
    writing: string;
    planning: string;
    error: string;
    suggestions: string[];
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
    title: "Hallmark Scholars Research Mentoring for Master's & PhD Students",
    description:
      "One-on-one research mentoring for Master's and PhD students: methodology, literature review, and supervisor feedback. Your work stays yours.",
  },
  topAlert: {
    ariaLabel: "Site announcement",
    confidential: "All your information stays confidential",
    christmas: "Enjoy our Christmas discount use referral code",
    referralCode: "Christmas11",
    bookPaid: "Then book paid sessions for complete guidance",
  },
  nav: {
    services: "Services",
    howItWorks: "How It Works",
    about: "About",
    faq: "FAQ",
  },
  cta: {
    bookFree: "Book Session",
    seeHow: "See How It Works",
    bookNow: "Book Now",
    whatsapp: "WhatsApp",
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
    sub: "Most Master's and PhD students hit the same roadblocks especially when studying abroad without structured 1-on-1 guidance.",
    timelineLabel: "Typical research timeline",
    scrollHint: "  ",
    steps: [
      {
        phase: "01",
        title: "Topic & research questions",
        roadblock: "Not sure where to start with your research topic",
      },
      {
        phase: "02",
        title: "Proposal approval",
      },
      {
        phase: "03",
        title: "Literature review",
      },
      {
        phase: "04",
        title: "Methodology & study design",
        roadblock: "Methodology feels overwhelming",
      },
      {
        phase: "05",
        title: "Ethics & data collection",
      },
      {
        phase: "06",
        title: "Analysis & results",
      },
      {
        phase: "07",
        title: "Thesis writing",
      },
      {
        phase: "08",
        title: "Supervisor feedback",
        roadblock: "Supervisor feedback is hard to act on",
      },
      {
        phase: "09",
        title: "Submission & viva",
        roadblock: "Deadlines are closing in and progress is slow",
      },
    ],
  },
  services: {
    heading: "Practical mentoring for every stage",
    sub: "From SPSS and STATA analysis to systematic reviews, thesis chapters, and publication coached one-on-one.",
    ethical: " ",
    viewAll: "View all services",
    items: [
      {
        title: "Statistical Analysis & Coaching",
        desc: "SPSS, STATA, and R tests, assumptions, and output you can defend.",
        href: "/services/stats",
      },
      {
        title: "Study Design & Sample Size",
        desc: "Design, power, and feasibility before you collect data.",
        href: "/services/design",
      },
      {
        title: "Results & Methods Chapters",
        desc: "Chapters 3 and 4 structured to committee standard.",
        href: "/services/chapters",
      },
      {
        title: "Systematic Reviews & Meta-analysis",
        desc: "PRISMA-compliant reviews with RevMan support.",
        href: "/services/reviews",
      },
      {
        title: "Research Writing & Publication",
        desc: "Manuscripts aligned to STROBE, CONSORT, and journal rules.",
        href: "/services/publication",
      },
      {
        title: "One-to-one Courses & Training",
        desc: "Live, personalised sessions with a research mentor.",
        href: "/services/training",
      },
    ],
  },
  servicesPage: servicesPageEn,
  servicePages: servicePagesEn,
  howItWorks: {
    heading: "How It Works",
    sub: "Contact us, book a time, and work with us one-on-one no long forms or complicated onboarding.",
    steps: [
      {
        title: "Book a session",
        desc: "Choose a slot that suits you for a free  20-minute clarity call.",
      },
      {
        title: "Get clarity",
        desc: "We pinpoint where you're stuck and agree clear, practical next steps.",
      },
      {
        title: "Move forward",
        desc: "If it feels right, continue with mentoring at a pace that fits your degree.",
      },
    ],
  },
  about: {
    heading: "About Us",
    tagline: "Five years of trusted research mentoring for scholars worldwide.",
    p1:
      "Hallmark Scholars has supported Master's and PhD students for more than five years. We help scholars meet the expectations of universities in the UK, US, Canada, Australia, and beyond through clear, one-on-one consultation not templates or shortcuts.",
    p2:
      "Our team includes internationally trained PhD experts across multiple research domains. You work with specialists who understand your discipline, so every session addresses real problems in your project: design, analysis, writing, ethics, and supervisor feedback.",
    teamTitle: "A team built for your needs",
    teamBio:
      "We tailor our services to where you are in your degree from a single clarity call to ongoing mentoring through milestones. You tell us what you need; we match you with the right expert and a plan that fits your timeline and university standards.",
    teamHighlight:
      "International PhD mentors across disciplines consultation and services shaped to your research needs.",
  },
  testimonials: {
    heading: "What Scholars Say",
    sub: "Voices from Master's and PhD students across the Middle East, Asia, and beyond studying internationally.",
    items: [
      {
        quote:
          "The methodology sessions helped me align my proposal with UK ethics requirements. My supervisor called the revised chapter the clearest version yet.",
        name: "Noura Al-Harbi",
        program: "PhD · Nursing",
      },
      {
        quote:
          "I was stuck on my literature review. A mentor in my discipline broke the chapter into weekly goals I could actually finish before my deadline in Canada.",
        name: "Omar Farouk",
        program: "Master's · Business Analytics",
      },
      {
        quote:
          "As an Arabic-speaking student in Australia, I wanted guidance not ghostwriting. They taught me how to answer examiner comments in my own words.",
        name: "Fatima Zahra",
        program: "PhD · Education",
      },
      {
        quote:
          "Help with SPSS and interpreting results before my viva made the difference. Complex stats finally made sense for my public health dissertation.",
        name: "Aisha Rahman",
        program: "Master's · Public Health",
      },
      {
        quote:
          "UK PhD expectations were new to me. Regular clarity calls kept my milestones realistic and my supervisor meetings focused.",
        name: "Yusuf Ibrahim",
        program: "PhD · Computer Science",
      },
      {
        quote:
          "Sessions across time zones were flexible. I learned how to structure arguments for a US thesis committee while keeping my own academic voice.",
        name: "Priya Menon",
        program: "Master's · Clinical Research",
      },
      {
        quote:
          "My mentors understood both regional context and Western academic framing theoretical chapter finally connected my fieldwork to the literature.",
        name: "Layla Mansour",
        program: "PhD · Sociology",
      },
    ],
  },
  faq: {
    heading: "Frequently Asked Questions",
    sub: "Clear answers about how our mentoring works and what to expect.",
    items: [
      {
        q: "What is Hallmark Scholars?",
        a: "An online research-mentoring service for undergraduate, Master's, MPhil and PhD scholars. Internationally trained PhD mentors coach statistics, study design, thesis chapters, systematic reviews and publication you remain the author.",
      },
      {
        q: "Is the first session really free?",
        a: "Yes. Your first 20-minute clarity session is completely free with no obligation. We use it to understand your research stage, identify bottlenecks, and map your next steps.",
      },
      {
        q: "Do you write my thesis or research?",
        a: "No. Writing a thesis for someone to submit as their own is academic misconduct. We mentor, teach and give feedback on your own drafts so you can write and defend the work.",
      },
      {
        q: "Do you offer training, or only project mentoring?",
        a: "Both. You can book one-to-one training in SPSS, STATA, R, EndNote, meta-analysis and writing, or work with us as coaches on your analysis and chapters whichever fits how you want to learn.",
      },
      {
        q: "Which software do you use?",
        a: "SPSS, STATA and R for quantitative work, RevMan for meta-analysis, NVivo for qualitative data, AMOS/SmartPLS where needed, G*Power for sample size, and EndNote or Zotero for references. We match the tool to your study and university.",
      },
      {
        q: "Which levels and fields do you support?",
        a: "Undergraduate through PhD. Fields include health sciences, epidemiology, education, business, psychology, social sciences and other quantitative or mixed-methods programmes.",
      },
      {
        q: "How do sessions work?",
        a: "All sessions are live 1-on-1 via Google Meet in English or Arabic. You share your draft, supervisor notes or de-identified dataset ahead of time, and we work through it together step by step.",
      },
      {
        q: "What time zones do you cover?",
        a: "Flexible scheduling across Gulf/Arabian time zones as well as UK, US, Canadian, Australian and other university schedules. Mentoring is fully online.",
      },
      {
        q: "Is what I share confidential?",
        a: "Yes. Your topic, proposals, drafts, datasets and identity stay strictly between us. We never share, resell or reuse anyone's work.",
      },
      {
        q: "How fast can you turn things around?",
        a: "We reply promptly and agree a realistic timeline before you commit. Simple analysis plans can move in days; systematic reviews take longer. Rush deadlines are sometimes possible we will be honest about what is achievable.",
      },
      {
        q: "What does it cost, and do you offer revisions?",
        a: "Pricing depends on scope. You get a clear plan after the free clarity session, with no surprises. Follow-up sessions cover supervisor feedback so you can revise until the work is ready to submit.",
      },
    ],
  },
  finalCta: {
    heading: "Ready for clarity on your research?",
    sub: "Book a free  20-minute session to talk through where you're stuck and map your next milestone.",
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
  agent: {
    title: "Hallmark Advisor",
    subtitle: "Research mentoring guide",
    open: "Open Hallmark Advisor",
    close: "Close advisor",
    placeholder: "Ask about SPSS, thesis, booking…",
    send: "Send",
    greeting:
      "Hello — I’m the Hallmark Scholars advisor. Tell me where you’re stuck (methodology, SPSS/STATA/R, a thesis chapter, supervisor comments, or publication) and I’ll match you to the right mentoring, then show you how to start with a free 20-minute clarity session.",
    thinking: "Connecting…",
    writing: "Writing…",
    planning: "Planning the pitch…",
    error: "I couldn’t reply just then. WhatsApp us or book a free session and a mentor will pick this up.",
    suggestions: [
      "Which service do I need?",
      "Help with SPSS",
      "How do I book?",
      "Do you write my thesis?",
    ],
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
    title: "Hallmark Scholars إرشاد بحثي لطلبة الماجستير والدكتوراه",
    description:
      "جلسات إرشاد بحثي فردية لطلبة الماجستير والدكتوراه: المنهجية، مراجعة الأدبيات، وملاحظات المشرف. عملك يبقى لك.",
  },
  topAlert: {
    ariaLabel: "إعلان الموقع",
    confidential: "جميع معلوماتك تبقى سرية",
    christmas: "استمتع بخصم الكريسماس رمز الإحالة",
    referralCode: "Christmas11",
    bookPaid: "احجز الجلسات المدفوعة للإرشاد الكامل",
  },
  nav: {
    services: "الخدمات",
    howItWorks: "كيف نعمل",
    about: "من نحن",
    faq: "الأسئلة الشائعة",
  },
  cta: {
    bookFree: "احجز جلسة مجانية",
    seeHow: "تعرّف على آلية العمل",
    bookNow: "احجز الآن",
    whatsapp: "واتساب",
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
    subtitle: "خطة مراحل الرسالة جلسات فردية",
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
    sub: "معظم طلبة الماجستير والدكتوراه يواجهون العقبات نفسها خاصة عند الدراسة في الخارج دون إرشاد فردي منظم.",
    timelineLabel: "الجدول الزمني النموذجي للبحث",
    scrollHint: "تابع التمرير تظهر كل مرحلة عندما يصل الموج إليها.",
    steps: [
      {
        phase: "01",
        title: "الموضوع وأسئلة البحث",
        roadblock: "لا تعرف من أين تبدأ في موضوع بحثك",
      },
      { phase: "02", title: "اعتماد المقترح" },
      { phase: "03", title: "مراجعة الأدبيات" },
      {
        phase: "04",
        title: "المنهجية وتصميم الدراسة",
        roadblock: "المنهجية تبدو مرهقة",
      },
      { phase: "05", title: "الأخلاقيات وجمع البيانات" },
      { phase: "06", title: "التحليل والنتائج" },
      { phase: "07", title: "كتابة الرسالة" },
      {
        phase: "08",
        title: "ملاحظات المشرف",
        roadblock: "صعب تحويل ملاحظات المشرف إلى خطوات",
      },
      {
        phase: "09",
        title: "التقديم والمناقشة",
        roadblock: "المواعيد النهائية تقترب والتقدم بطيء",
      },
    ],
  },
  services: {
    heading: "إرشاد عملي في كل مرحلة",
    sub: "من SPSS وSTATA إلى المراجعات المنهجية وفصول الرسالة والنشر إرشاد فردي.",
    ethical: "نحن نعلّم ونرشد. أنت تنجز العمل.",
    viewAll: "عرض كل الخدمات",
    items: [
      {
        title: "التحليل الإحصائي والتدريب",
        desc: "SPSS وSTATA وR اختبارات وافتراضات ومخرجات تدافع عنها.",
        href: "/services/stats",
      },
      {
        title: "تصميم الدراسة وحجم العينة",
        desc: "تصميم وقدرة وجدوى قبل جمع البيانات.",
        href: "/services/design",
      },
      {
        title: "فصول النتائج والمنهجية",
        desc: "الفصلان 3 و4 بمعيار اللجنة.",
        href: "/services/chapters",
      },
      {
        title: "المراجعات المنهجية والتحليل التلوي",
        desc: "مراجعات PRISMA مع دعم RevMan.",
        href: "/services/reviews",
      },
      {
        title: "كتابة البحث والنشر",
        desc: "مخطوطات وفق STROBE وCONSORT وقواعد المجلات.",
        href: "/services/publication",
      },
      {
        title: "دورات وتدريب فردي",
        desc: "جلسات مباشرة مخصصة مع مرشد بحثي.",
        href: "/services/training",
      },
    ],
  },
  servicesPage: servicesPageAr,
  servicePages: servicePagesAr,
  howItWorks: {
    heading: "كيف نعمل",
    sub: "تواصل معنا، احجز وقتًا، واعمل معنا فرديًا بلا نماذج طويلة أو تعقيد.",
    steps: [
      {
        title: "احجز جلسة",
        desc: "اختر موعدًا يناسبك لجلسة وضوح مجانية مدتها 30 دقيقة.",
      },
      {
        title: "احصل على وضوح",
        desc: "نحدد أين أنت عالق ونتفق على خطوات عملية واضحة.",
      },
      {
        title: "تقدّم إلى الأمام",
        desc: "إن كان مناسبًا، تابع الإرشاد بوتيرة تناسب درجتك.",
      },
    ],
  },
  about: {
    heading: "من نحن",
    tagline: "أكثر من خمس سنوات من إرشاد بحثي موثوق لطلاب العالم.",
    p1:
      "يدعم Hallmark Scholars طلبة الماجستير والدكتوراه منذ أكثر من خمس سنوات. نساعد الباحثين على تلبية متطلبات الجامعات في المملكة المتحدة والولايات المتحدة وكندا وأستراليا وغيرها عبر استشارة فردية واضحة بلا قوالب جاهزة أو مختصرات.",
    p2:
      "يضم فريقنا خبراء دكتوراه دوليين من مجالات بحثية متعددة. تعمل مع مختصين يفهمون تخصصك، فكل جلسة تعالج مشكلات حقيقية في مشروعك: التصميم، التحليل، الكتابة، الأخلاقيات، وملاحظات المشرف.",
    teamTitle: "فريق يخدم احتياجاتك",
    teamBio:
      "نصمم خدماتنا حسب مرحلتك في الدرجة من جلسة وضوح واحدة إلى إرشاد مستمر عبر المراحل. أنت توضح احتياجك؛ نربطك بالخبير المناسب وخطة تناسب جدولك ومعايير جامعتك.",
    teamHighlight:
      "مرشدون دكتوراه دوليون من تخصصات متعددة استشارة وخدمات مبنية على احتياجات بحثك.",
  },
  testimonials: {
    heading: "ماذا يقول الباحثون",
    sub: "آراء من طلبة ماجستير ودكتوراه من الشرق الأوسط وآسيا وغيرها يدرسون دوليًا.",
    items: [
      {
        quote:
          "ساعدتني جلسات المنهجية على مواءمة مقترحي مع متطلبات الأخلاقيات في المملكة المتحدة. قال مشرفي إن الفصل المُنقَّح هو الأوضح حتى الآن.",
        name: "نورة الحربي",
        program: "دكتوراه · تمريض",
      },
      {
        quote:
          "كنت عالقًا في مراجعة الأدبيات. مرشّد في تخصصي قسّم الفصل إلى أهداف أسبوعية أنجزها فعلًا قبل موعدي في كندا.",
        name: "عمر فاروق",
        program: "ماجستير · تحليلات الأعمال",
      },
      {
        quote:
          "كطالبة عربية في أستراليا أردت إرشادًا لا كتابة بديلة. علّموني كيف أرد على ملاحظات المُمتحن بأسلوبي الخاص.",
        name: "فاطمة الزهراء",
        program: "دكتوراه · تربية",
      },
      {
        quote:
          "المساعدة في SPSS وتفسير النتائج قبل المناقشة كانت فارقة. الإحصاء المعقّد أصبح مفهومًا لرسالة الصحة العامة.",
        name: "عائشة رحمن",
        program: "ماجستير · صحة عامة",
      },
      {
        quote:
          "معايير الدكتوراه البريطانية كانت جديدة عليّ. جلسات الوضوح المنتظمة جعلت مراحلي واقعية واجتماعات المشرف مركّزة.",
        name: "يوسف إبراهيم",
        program: "دكتوراه · علوم الحاسوب",
      },
      {
        quote:
          "الجلسات عبر المناطق الزمنية كانت مرنة. تعلّمت بناء الحجة لمجلس أمريكي مع الإبقاء على صوتي الأكاديمي.",
        name: "بريا مينون",
        program: "ماجستير · أبحاث سريرية",
      },
      {
        quote:
          "فهم المرشدون السياق الإقليمي والإطار الأكاديمي الغربي أخيرًا ربط الفصل النظري ميدانيّاتي بالأدبيات.",
        name: "ليلى منصور",
        program: "دكتوراه · علم اجتماع",
      },
    ],
  },
  faq: {
    heading: "الأسئلة الشائعة",
    sub: "إجابات واضحة عن آلية الإرشاد وما يمكن توقعه.",
    items: [
      {
        q: "ما هو Hallmark Scholars؟",
        a: "خدمة إرشاد بحثي عبر الإنترنت لطلبة البكالوريوس والماجستير والدكتوراه. مرشدون حاصلون على دكتوراه دولية يدربونك في الإحصاء وتصميم الدراسة وفصول الرسالة والمراجعات المنهجية والنشر وأنت تبقى المؤلف.",
      },
      {
        q: "هل الجلسة الأولى مجانية فعلًا؟",
        a: "نعم. جلسة الوضوح الأولى مدتها 20 دقيقة مجانية تمامًا ودون التزام. نستخدمها لفهم مرحلة بحثك وتحديد العقبات ورسم الخطوات التالية.",
      },
      {
        q: "هل تكتبون رسالتي أو بحثي؟",
        a: "لا. كتابة رسالة ليقدمها شخص آخر مخالفة أكاديمية. نحن نرشد ونعلّم ونعطي ملاحظات على مسوداتك حتى تكتب العمل وتدافع عنه.",
      },
      {
        q: "هل تقدّمون تدريبًا أم إرشاد مشروع فقط؟",
        a: "كلاهما. يمكنك حجز تدريب فردي في SPSS وSTATA وR وEndNote والتحليل التلوي والكتابة، أو العمل معنا كمرشدين على تحليلك وفصولك.",
      },
      {
        q: "أي برامج تستخدمون؟",
        a: "SPSS وSTATA وR للعمل الكمي، وRevMan للتحليل التلوي، وNVivo للبيانات النوعية، وAMOS/SmartPLS عند الحاجة، وG*Power لحجم العينة، وEndNote أو Zotero للمراجع. نختار الأداة وفق دراستك وجامعتك.",
      },
      {
        q: "ما المستويات والتخصصات التي تدعمونها؟",
        a: "من البكالوريوس إلى الدكتوراه. تشمل المجالات العلوم الصحية والوبائيات والتربية وإدارة الأعمال وعلم النفس والعلوم الاجتماعية وبرامج كمية أو مختلطة أخرى.",
      },
      {
        q: "كيف تتم الجلسات؟",
        a: "كل الجلسات مباشرة وفردية عبر Google Meet بالإنجليزية أو العربية. تشارك مسودتك أو ملاحظات المشرف أو بيانات منزوعة الهوية مسبقًا، ونعمل عليها معًا خطوة بخطوة.",
      },
      {
        q: "ما المناطق الزمنية التي تغطونها؟",
        a: "جدولة مرنة عبر توقيت الخليج وكذلك جداول جامعات المملكة المتحدة والولايات المتحدة وكندا وأستراليا وغيرها. الإرشاد عبر الإنترنت بالكامل.",
      },
      {
        q: "هل ما أشاركه يبقى سريًا؟",
        a: "نعم. موضوعك والمقترحات والمسودات والبيانات وهويتك تبقى بيننا فقط. لا نشارك عمل أحد ولا نعيد استخدامه.",
      },
      {
        q: "ما سرعة الإنجاز؟",
        a: "نرد بسرعة ونتفق على جدول واقعي قبل الالتزام. خطط التحليل البسيطة قد تمضي في أيام؛ المراجعات المنهجية تحتاج وقتًا أطول. المواعيد العاجلة ممكنة أحيانًا وسنكون صادقين بشأن ما يمكن تحقيقه.",
      },
      {
        q: "كم التكلفة وهل تتوفر مراجعات؟",
        a: "السعر يعتمد على النطاق. تحصل على خطة واضحة بعد جلسة الوضوح المجانية دون مفاجآت. الجلسات اللاحقة تغطي ملاحظات المشرف حتى يصبح العمل جاهزًا للتقديم.",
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
  agent: {
    title: "مستشار هولمارك",
    subtitle: "دليل الإرشاد البحثي",
    open: "فتح مستشار هولمارك",
    close: "إغلاق المستشار",
    placeholder: "اسأل عن SPSS أو الرسالة أو الحجز…",
    send: "إرسال",
    greeting:
      "مرحباً — أنا مستشار Hallmark Scholars. أخبرني أين تواجه صعوبة (المنهجية، SPSS/STATA/R، فصل من الرسالة، ملاحظات المشرف، أو النشر) وسأوجّهك للإرشاد المناسب وكيف تبدأ بجلسة وضوح مجانية مدتها 20 دقيقة.",
    thinking: "جارٍ الاتصال…",
    writing: "جارٍ الكتابة…",
    planning: "جارٍ تجهيز الرد…",
    error: "تعذّر الرد الآن. راسلنا على واتساب أو احجز جلسة مجانية ليتابع معك المرشد.",
    suggestions: [
      "أي خدمة أحتاج؟",
      "مساعدة SPSS",
      "كيف أحجز؟",
      "هل تكتبون رسالتي؟",
    ],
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