export type ServiceOffering = {
  id: string;
  number: string;
  title: string;
  tags: string;
  description: string;
  bullets: string[];
};

export type ServicesPageContent = {
  metaTitle: string;
  metaDescription: string;
  heading: string;
  sub: string;
  ethical: string;
  offerings: ServiceOffering[];
  closingNote: string;
};

export const servicesPageEn: ServicesPageContent = {
  metaTitle: "Services Hallmark Scholars",
  metaDescription:
    "Statistical analysis coaching, study design, thesis chapters, systematic reviews, publication support, academic writing, and live training in SPSS, STATA, and R.",
  heading: "Services built for real thesis work",
  sub: "One-on-one coaching across analysis, design, writing, and publication you run the work and defend every choice.",
  ethical: " ",
  offerings: [
    {
      id: "stats",
      number: "01",
      title: "Statistical Analysis & Coaching",
      tags: "SPSS · STATA · R",
      description:
        "The core of most quantitative theses worked through with you. We help you choose the right tests, check assumptions, and produce output you can run, interpret and defend as your own.",
      bullets: [
        "Data cleaning, coding & screening",
        "Descriptive & inferential statistics",
        "Regression (linear, logistic, Cox)",
        "ANOVA, t-tests & non-parametric tests",
        "Survival & mixed-model analysis",
        "Assumption checks & diagnostics",
        "Publication-ready tables & figures",
        "Plain-language interpretation of every result",
      ],
    },
    {
      id: "design",
      number: "02",
      title: "Study Design & Sample Size",
      tags: "Power · Feasibility",
      description:
        "Get it right before you collect a single data point. Proper design and a justified sample size are what supervisors and ethics committees scrutinise first.",
      bullets: [
        "Choosing the right study design",
        "Sample-size & power calculation (G*Power)",
        "Sampling strategy & feasibility",
        "Variable & outcome definition",
        "Written statistical justification",
        "Alignment to your research questions",
      ],
    },
    {
      id: "chapters",
      number: "03",
      title: "Results & Methods Chapter Coaching",
      tags: "Chapter 3 & 4",
      description:
        "The two most technical chapters worked through with you so you can write them to standard: clear, correctly reported, and structured the way your committee expects to read them.",
      bullets: [
        "Structuring your methodology chapter (design, tools, analysis plan)",
        "Presenting your results with clear tables & figures",
        "Correct reporting (STROBE / CONSORT / APA 7)",
        "Narrative linking results to objectives",
        "Feedback and review on your own drafts",
        "Viva-ready explanations of each choice",
      ],
    },
    {
      id: "reviews",
      number: "04",
      title: "Systematic Reviews & Meta-analysis",
      tags: "PRISMA · RevMan",
      description:
        "A core specialty. We guide you through the full PRISMA-compliant process or work as a disclosed co-analyst so you can produce a rigorous, publishable review.",
      bullets: [
        "Protocol & search strategy",
        "Screening & PRISMA flow diagram",
        "Data extraction & quality assessment",
        "Meta-analysis & forest plots (RevMan)",
        "Heterogeneity & sensitivity analysis",
        "Preparing the write-up for submission",
      ],
    },
    {
      id: "publication",
      number: "05",
      title: "Research Writing & Publication",
      tags: "STROBE · CONSORT",
      description:
        "Turn your own draft into a manuscript that survives peer review edited to the right guideline, formatted to the journal, and supported through revisions.",
      bullets: [
        "Editing & structuring your own draft",
        "Target-journal selection guidance",
        "Formatting to journal guidelines",
        "Cover letter & submission support",
        "Responding to reviewer comments",
        "Reference management with EndNote",
      ],
    },
    {
      id: "writing",
      number: "06",
      title: "Academic Writing & Citation Skills",
      tags: "Integrity-first",
      description:
        "Learn to write original, well-cited academic English from the first draft the skills that keep similarity low naturally and hold up to any check.",
      bullets: [
        "Referencing & citation styles (APA 7, Vancouver)",
        "Effective paraphrasing & synthesis in your own words",
        "Structuring arguments & literature reviews",
        "Reference management with EndNote / Zotero",
        "Understanding your institution's integrity policy",
        "Building durable academic-writing habits",
      ],
    },
    {
      id: "training",
      number: "07",
      title: "One-to-one Courses & Training",
      tags: "Live · Personalised",
      description:
        "Prefer to learn the skills yourself? Book live sessions and master the tools scholars struggle with most at your pace, with a real biostatistician.",
      bullets: [
        "SPSS for Health Research",
        "STATA & R / RStudio",
        "Biostatistics & quantitative methods",
        "Systematic review & meta-analysis",
        "Reference management with EndNote",
        "Research methodology & scientific writing",
      ],
    },
    {
      id: "formatting",
      number: "08",
      title: "Thesis, paper & report formatting",
      tags: "Templates · Layout",
      description:
        "University templates, headings, tables, figures, and submission-ready layout you apply the structure to your own document.",
      bullets: [
        "Matching your university thesis or report template",
        "Heading levels, captions, and page structure",
        "Tables, figures, and appendices placement",
        "Submission-ready layout checks before you upload",
      ],
    },
    {
      id: "references",
      number: "09",
      title: "References, links & bibliography cleanup",
      tags: "EndNote · Zotero",
      description:
        "EndNote/Zotero workflows, in-text citations, DOI links, and consistent reference lists that match your style guide.",
      bullets: [
        "In-text citations aligned to APA 7, Vancouver, or your style",
        "DOI and URL linking in reference lists",
        "EndNote / Zotero library organisation",
        "Consistent bibliography formatting end-to-end",
      ],
    },
    {
      id: "integrity",
      number: "10",
      title: "Integrity-focused editing & AI-use guidance",
      tags: "Integrity · AI policies",
      description:
        "Coaching to rewrite in your own words, cite properly, and align drafts with your institution's academic integrity and AI policies not ghostwriting.",
      bullets: [
        "Rewriting in your own words with proper attribution",
        "Citation fixes and similarity-risk hotspots",
        "Aligning drafts with institutional AI-use rules",
        "Mentoring only authorship stays yours",
      ],
    },
    {
      id: "thesis-help",
      number: "11",
      title: "Thesis mentoring from topic to viva",
      tags: "Proposal · Chapters · Viva",
      description:
        "Structured coaching across every thesis stage for undergraduate, Master's and PhD scholars you write and defend the work.",
      bullets: [
        "Topic, proposal and literature review",
        "Methods, results and discussion feedback",
        "Formatting, referencing and mock viva",
      ],
    },
    {
      id: "data-analysis",
      number: "12",
      title: "Research data analysis mentoring",
      tags: "Survey · Clinical · Mixed methods",
      description:
        "Survey, clinical, longitudinal and mixed-methods analysis with tables, figures and interpretation you can present.",
      bullets: [
        "SPSS, STATA, R and NVivo workflows",
        "Reproducible syntax or code",
        "Plain-language interpretation of every result",
      ],
    },
    {
      id: "spss-help",
      number: "13",
      title: "SPSS mentoring & training",
      tags: "Output · Syntax · Live training",
      description:
        "Analysis, output interpretation and live SPSS training from coding to APA tables.",
      bullets: [
        "Tests, regression, reliability and factor analysis",
        "Turning output into reportable tables",
        "One-to-one sessions on your own dataset",
      ],
    },
    {
      id: "stata-r-help",
      number: "14",
      title: "STATA & R mentoring",
      tags: "Do-files · Scripts · Reproducible",
      description:
        "Clean do-files and R scripts for regression, survival, mixed models, surveys and meta-analysis.",
      bullets: [
        "Epidemiology and public-health modelling",
        "Debugging your existing code",
        "Beginner-friendly R training when needed",
      ],
    },
    {
      id: "undergraduate-research",
      number: "15",
      title: "Undergraduate & final-year projects",
      tags: "Feasible · First research",
      description:
        "Topic, proposal, questionnaire, sample size, SPSS and defence prep for a first research project done properly.",
      bullets: [
        "Feasible objectives and ethics forms",
        "Data entry, tables and presentation",
        "Group sessions welcome when each student writes their own work",
      ],
    },
    {
      id: "phd-research",
      number: "16",
      title: "PhD research mentoring",
      tags: "Advanced models · Publications",
      description:
        "A statistical sparring partner for mixed models, missing data, causal thinking, reviews and mock viva.",
      bullets: [
        "Second-opinion on analysis plans",
        "Thesis-by-publication manuscripts",
        "Grant statistical sections",
      ],
    },
  ],
  closingNote:
    "All support is mentoring and coaching; authorship and submission remain yours.",
};

export const servicesPageAr: ServicesPageContent = {
  metaTitle: "الخدمات Hallmark Scholars",
  metaDescription:
    "تدريب التحليل الإحصائي، تصميم الدراسة، فصول الرسالة، المراجعات المنهجية، النشر، الكتابة الأكاديمية، ودورات مباشرة في SPSS وSTATA وR.",
  heading: "خدمات مصممة لعمل الرسالة الحقيقي",
  sub: "إرشاد فردي في التحليل والتصميم والكتابة والنشر أنت تنفذ العمل وتدافع عن كل قرار.",
  ethical: "نعلّم ونرشد. أنت تنجز العمل.",
  offerings: [
    {
      id: "stats",
      number: "01",
      title: "التحليل الإحصائي والتدريب",
      tags: "SPSS · STATA · R",
      description:
        "جوهر معظم الرسائل الكمية نعمل معك خطوة بخطوة. نساعدك على اختيار الاختبارات المناسبة، وفحص الافتراضات، وإنتاج مخرجات تستطيع تشغيلها وتفسيرها والدفاع عنها كعملك أنت.",
      bullets: [
        "تنظيف البيانات والترميز والفحص",
        "إحصاء وصفي واستدلالي",
        "انحدار (خطي، لوجستي، كوكس)",
        "تحليل التباين، اختبارات t والاختبارات غير المعلمية",
        "تحليل البقاء والنماذج المختلطة",
        "فحص الافتراضات والتشخيصات",
        "جداول وأشكال جاهزة للنشر",
        "تفسير بلغة واضحة لكل نتيجة",
      ],
    },
    {
      id: "design",
      number: "02",
      title: "تصميم الدراسة وحجم العينة",
      tags: "القدرة · الجدوى",
      description:
        "اضبط الأمور قبل جمع أي بيانات. التصميم السليم وحجم العينة المبرر هما أول ما يراجعه المشرف ولجان الأخلاقيات.",
      bullets: [
        "اختيار تصميم الدراسة المناسب",
        "حساب حجم العينة والقدرة (G*Power)",
        "استراتيجية العينة والجدوى",
        "تعريف المتغيرات والمخرجات",
        "تبرير إحصائي مكتوب",
        "مواءمة مع أسئلة البحث",
      ],
    },
    {
      id: "chapters",
      number: "03",
      title: "إرشاد فصول النتائج والمنهجية",
      tags: "الفصل 3 و 4",
      description:
        "أكثر الفصول تقنية نعمل معك حتى تكتبها بمعيار واضح وتقرير صحيح وهيكل ينتظره لجنتك.",
      bullets: [
        "هيكلة فصل المنهجية (التصميم، الأدوات، خطة التحليل)",
        "عرض النتائج بجداول وأشكال واضحة",
        "تقرير صحيح (STROBE / CONSORT / APA 7)",
        "ربط سردي بين النتائج والأهداف",
        "ملاحظات ومراجعة على مسوداتك",
        "شروح جاهزة للمناقشة لكل قرار",
      ],
    },
    {
      id: "reviews",
      number: "04",
      title: "المراجعات المنهجية والتحليل التلوي",
      tags: "PRISMA · RevMan",
      description:
        "تخصص أساسي. نرشدك عبر عملية PRISMA كاملة أو كمحلل مشارك مُفصح عنه لإنتاج مراجعة صارمة قابلة للنشر.",
      bullets: [
        "البروتوكول واستراتيجية البحث",
        "الفرز ومخطط تدفق PRISMA",
        "استخراج البيانات وتقييم الجودة",
        "تحليل تلوي ومخططات الغابة (RevMan)",
        "عدم التجانس وتحليل الحساسية",
        "إعداد المسودة للتقديم",
      ],
    },
    {
      id: "publication",
      number: "05",
      title: "كتابة البحث والنشر",
      tags: "STROBE · CONSORT",
      description:
        "حوّل مسودتك إلى مخطوطة تتحمل مراجعة الأقران بتحرير وفق الدليل المناسب، وتنسيق المجلة، ودعم خلال المراجعات.",
      bullets: [
        "تحرير وهيكلة مسودتك",
        "إرشاد لاختيار المجلة المناسبة",
        "تنسيق وفق إرشادات المجلة",
        "خطاب التغطية ودعم التقديم",
        "الرد على تعليقات المراجعين",
        "إدارة المراجع عبر EndNote",
      ],
    },
    {
      id: "writing",
      number: "06",
      title: "مهارات الكتابة الأكاديمية والاستشهاد",
      tags: "النزاهة أولاً",
      description:
        "تعلّم كتابة إنجليزية أكاديمية أصيلة وموثقة من المسودة الأولى مهارات تبقي التشابه منخفضًا طبيعيًا وتصمد أمام أي فحص.",
      bullets: [
        "أنماط الاستشهاد (APA 7، Vancouver)",
        "إعادة الصياغة والتركيب بكلماتك",
        "بناء الحجج ومراجعات الأدبيات",
        "إدارة المراجع عبر EndNote / Zotero",
        "فهم سياسة النزاهة في مؤسستك",
        "بناء عادات كتابة أكاديمية دائمة",
      ],
    },
    {
      id: "training",
      number: "07",
      title: "دورات وتدريب فردي",
      tags: "مباشر · مخصص",
      description:
        "تفضّل تعلم المهارات بنفسك؟ احجز جلسات مباشرة وأتقن الأدوات التي يعاني منها الباحثون بوتيرتك، مع إحصائي حيوي حقيقي.",
      bullets: [
        "SPSS لبحوث الصحة",
        "STATA و R / RStudio",
        "الإحصاء الحيوي والطرق الكمية",
        "المراجعة المنهجية والتحليل التلوي",
        "إدارة المراجع عبر EndNote",
        "منهجية البحث والكتابة العلمية",
      ],
    },
    {
      id: "formatting",
      number: "08",
      title: "تنسيق الرسالة والورقة والتقرير",
      tags: "قوالب · تخطيط",
      description:
        "قوالب الجامعة، العناوين، الجداول، الأشكال، وتخطيط جاهز للتقديم تطبّق الهيكل على مستندك أنت.",
      bullets: [
        "مواءمة قالب الرسالة أو التقرير في جامعتك",
        "مستويات العناوين والتسميات التوضيحية وهيكل الصفحات",
        "وضع الجداول والأشكال والملاحق",
        "مراجعة التخطيط قبل الرفع للتقديم",
      ],
    },
    {
      id: "references",
      number: "09",
      title: "المراجع والروابط وقوائم المراجع",
      tags: "EndNote · Zotero",
      description:
        "مسارات EndNote/Zotero، الاستشهاد في النص، روابط DOI، وقوائم مراجع متسقة مع دليل الأسلوب.",
      bullets: [
        "استشهادات في النص وفق APA 7 أو Vancouver أو أسلوبك",
        "ربط DOI والروابط في قائمة المراجع",
        "تنظيم مكتبة EndNote / Zotero",
        "تنسيق قائمة المراجع متسق من البداية للنهاية",
      ],
    },
    {
      id: "integrity",
      number: "10",
      title: "تحرير يركز على النزاهة وإرشاد استخدام الذكاء الاصطناعي",
      tags: "النزاهة · سياسات الذكاء الاصطناعي",
      description:
        "تدريب على إعادة الكتابة بكلماتك، الاستشهاد الصحيح، ومواءمة المسودات مع سياسات النزاهة والذكاء الاصطناعي وليس كتابة بديلة.",
      bullets: [
        "إعادة الصياغة بكلماتك مع نسب صحيح",
        "إصلاح الاستشهادات ونقاط خطر التشابه",
        "مواءمة المسودات مع قواعد الذكاء الاصطناعي في مؤسستك",
        "إرشاد فقط المؤلفية تبقى لك",
      ],
    },
    {
      id: "thesis-help",
      number: "11",
      title: "إرشاد الرسالة من الموضوع إلى المناقشة",
      tags: "المقترح · الفصول · المناقشة",
      description:
        "إرشاد منظم عبر كل مرحلة للبكالوريوس والماجستير والدكتوراه أنت تكتب العمل وتدافع عنه.",
      bullets: [
        "الموضوع والمقترح ومراجعة الأدبيات",
        "ملاحظات المنهجية والنتائج والمناقشة",
        "التنسيق والمراجع ومناقشة تجريبية",
      ],
    },
    {
      id: "data-analysis",
      number: "12",
      title: "إرشاد تحليل بيانات البحث",
      tags: "مسح · سريري · مختلط",
      description:
        "تحليل الاستبيانات والبيانات السريرية والطولية والمختلطة مع جداول وأشكال وتفسير تستطيع عرضه.",
      bullets: [
        "مسارات SPSS وSTATA وR وNVivo",
        "شفرة قابلة للتكرار",
        "تفسير بلغة واضحة لكل نتيجة",
      ],
    },
    {
      id: "spss-help",
      number: "13",
      title: "إرشاد وتدريب SPSS",
      tags: "المخرجات · Syntax · تدريب مباشر",
      description:
        "تحليل وتفسير مخرجات وتدريب مباشر من الترميز إلى جداول APA.",
      bullets: [
        "الاختبارات والانحدار والثبات والتحليل العاملي",
        "تحويل المخرجات إلى جداول قابلة للتقرير",
        "جلسات فردية على بياناتك",
      ],
    },
    {
      id: "stata-r-help",
      number: "14",
      title: "إرشاد STATA وR",
      tags: "ملفات do · شفرات · قابل للتكرار",
      description:
        "ملفات do ونصوص R نظيفة للانحدار والبقاء والنماذج المختلطة والمسوح والتحليل التلوي.",
      bullets: [
        "نمذجة الوبائيات والصحة العامة",
        "تصحيح شفرتك الحالية",
        "تدريب R للمبتدئين عند الحاجة",
      ],
    },
    {
      id: "undergraduate-research",
      number: "15",
      title: "بحث البكالوريوس ومشاريع التخرج",
      tags: "ممكن · أول بحث",
      description:
        "الموضوع والمقترح والاستبيان وحجم العينة وSPSS والتحضير للدفاع لمشروع أول يُنجز بشكل صحيح.",
      bullets: [
        "أهداف ممكنة ونماذج الأخلاقيات",
        "إدخال البيانات والجداول والعرض",
        "جلسات جماعية مرحب بها عندما يكتب كل طالب عمله",
      ],
    },
    {
      id: "phd-research",
      number: "16",
      title: "إرشاد بحث الدكتوراه",
      tags: "نماذج متقدمة · منشورات",
      description:
        "شريك إحصائي للنماذج المختلطة والبيانات المفقودة والتفكير السببي والمراجعات ومناقشة تجريبية.",
      bullets: [
        "رأي ثانٍ في خطط التحليل",
        "مخطوطات الأطروحة بالمنشورات",
        "الأقسام الإحصائية للمنح",
      ],
    },
  ],
  closingNote: "كل الدعم إرشاد وتدريب؛ المؤلفية والتقديم يبقيان لك.",
};