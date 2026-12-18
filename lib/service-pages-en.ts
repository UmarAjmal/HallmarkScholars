import type { ServicePagesPack } from "@/lib/service-pages";

export const servicePagesEn: ServicePagesPack = {
  back: "All services",
  relatedHeading: "Related mentoring",
  faqHeading: "Questions about this service",
  pages: [
    {
      slug: "thesis-help",
      metaTitle: "Thesis Mentoring from Topic to Viva",
      metaDescription:
        "One-on-one thesis mentoring for undergraduate, Master's and PhD scholars: proposal, literature, methods, results, discussion, formatting and viva prep. You remain the author.",
      heading: "Thesis mentoring from topic to viva",
      intro:
        "A thesis is judged in a few hours on work that took a year. We mentor you at each stage so the design, analysis and write-up hold up while you stay the author and can defend every choice.",
      note: "Thesis help here means structured coaching, feedback on your drafts, and analysis guidance not ghostwriting.",
      sections: [
        {
          title: "Support at every stage",
          bullets: [
            "Topic and research question focused, answerable, feasible in your timeline",
            "Proposal / synopsis objectives, design, sampling, sample size and analysis plan",
            "Literature review search strategy, synthesis, citation accuracy",
            "Methodology design, tools, variables, ethics, reporting standards",
            "Results tests, tables, figures and interpretation you can explain",
            "Discussion findings vs literature, limitations, recommendations",
            "Formatting, referencing and mock viva on methods questions",
          ],
        },
        {
          title: "Levels we mentor",
          bullets: [
            "Undergraduate final-year projects (including health and business programmes)",
            "Master's / MPhil dissertations",
            "PhD / doctoral theses and publication-based chapters",
          ],
        },
        {
          title: "Fields",
          body: "Public health, epidemiology, medicine, nursing, pharmacy, allied health, psychology, education, management and social sciences anywhere a quantitative or mixed-methods thesis needs rigorous mentoring.",
        },
      ],
      faqs: [
        {
          q: "Can you write my thesis for me?",
          a: "No. Submitting work written by someone else is academic misconduct. We coach, review your drafts, and help you run and interpret analysis so you can write and defend the thesis yourself.",
        },
        {
          q: "Which chapters do students need most help with?",
          a: "Usually methodology and results choosing tests, running them correctly, and reporting them. That is where mentoring adds the most value.",
        },
        {
          q: "Do you help undergraduate students?",
          a: "Yes. Final-year projects and dissertations are a core part of our mentoring, alongside Master's and PhD work.",
        },
        {
          q: "How long does thesis mentoring take?",
          a: "A focused analysis review can take a few sessions. Full-thesis mentoring runs alongside your deadline. We plan backwards from your submission date.",
        },
      ],
      related: ["chapters", "stats", "design", "phd-research"],
    },
    {
      slug: "stats",
      metaTitle: "Dissertation Statistics Mentoring",
      metaDescription:
        "Choose the right tests, check assumptions, and report results you can defend. SPSS, STATA and R mentoring for Master's and PhD dissertations.",
      heading: "Dissertation statistics the right tests, explained",
      intro:
        "Most dissertation corrections come back to statistics: the wrong test, unchecked assumptions, a missing effect size, or results that do not answer the question. We coach you to fix that at the source and to explain every number in your viva.",
      sections: [
        {
          title: "What's included",
          bullets: [
            "Analysis plan mapped to each objective and hypothesis",
            "Data cleaning and coding missing values, outliers, scores",
            "Reliability and validity Cronbach's alpha, item analysis, EFA/CFA where needed",
            "Inferential tests with assumption checks",
            "Regression and advanced models linear, logistic, Cox, mixed models, mediation/moderation",
            "APA 7 or journal-style tables with effect sizes and confidence intervals",
            "Plain-language interpretation and viva Q&A",
          ],
        },
        {
          title: "Choosing the right test",
          bullets: [
            "Two independent groups, continuous t-test or Mann–Whitney U",
            "Three or more groups ANOVA or Kruskal–Wallis",
            "Before vs after, same people paired t-test or Wilcoxon",
            "Two categories chi-square or Fisher's exact",
            "Yes/no outcome logistic regression",
            "Continuous prediction multiple linear regression",
            "Time to an event Kaplan–Meier, log-rank, Cox",
          ],
        },
      ],
      faqs: [
        {
          q: "Can you check analysis I have already done?",
          a: "Yes. We review your output and write-up, flag errors, walk you through reruns, and explain what changed.",
        },
        {
          q: "Which software will we use?",
          a: "Whatever your university expects SPSS, STATA, R, AMOS, SmartPLS, JASP or Jamovi. You keep syntax or code so the work is reproducible.",
        },
        {
          q: "What if my supervisor asks for changes?",
          a: "We plan follow-up sessions around supervisor comments so you can revise with confidence.",
        },
      ],
      related: ["data-analysis", "spss-help", "stata-r-help", "chapters"],
    },
    {
      slug: "data-analysis",
      metaTitle: "Research Data Analysis Mentoring",
      metaDescription:
        "Survey, clinical, longitudinal and mixed-methods analysis mentoring in SPSS, STATA, R and NVivo with tables, figures and interpretation you can present.",
      heading: "Data analysis mentoring for theses, papers and projects",
      intro:
        "Good research can still be rejected for poor analysis. We plan analysis around your question, coach you in the software you need, and make sure you can present the results with confidence.",
      sections: [
        {
          title: "Types of data we mentor",
          bullets: [
            "Survey and questionnaire data Likert scales, reliability, factor analysis, regression",
            "Clinical and hospital data chart reviews, diagnostic accuracy, risk factors",
            "Longitudinal and cohort data repeated measures, mixed models, survival",
            "Meta-analysis pooled effects, heterogeneity, subgroup analysis",
            "Complex survey data weights, clusters, national surveys",
            "Qualitative and mixed methods thematic analysis and NVivo coding support",
          ],
        },
        {
          title: "What you leave with",
          bullets: [
            "An analysis plan agreed before you run anything",
            "A clean dataset and codebook you understand",
            "Reproducible output, syntax or code",
            "Formatted tables and figures",
            "Written interpretation of each result in plain language",
            "Sessions to explain everything and answer questions",
          ],
        },
      ],
      faqs: [
        {
          q: "Is my data kept confidential?",
          a: "Yes. We use it only for your mentoring. Share de-identified files. We never share, resell or reuse anyone's data.",
        },
        {
          q: "Can you help with a paper, not only a thesis?",
          a: "Yes. Many scholars need manuscript-ready results. We align tables and reporting to the target journal.",
        },
        {
          q: "How fast is analysis mentoring?",
          a: "Simple plans can be mapped in a few sessions. Complex modelling takes longer. Tell us your deadline and we will be honest about what is realistic.",
        },
      ],
      related: ["stats", "spss-help", "reviews", "publication"],
    },
    {
      slug: "design",
      metaTitle: "Study Design & Sample Size Mentoring",
      metaDescription:
        "Study design, power analysis and sample-size justification that ethics committees and supervisors accept before you collect data.",
      heading: "Study design and sample size",
      intro:
        "The sample-size section is often the first thing ethics committees check and a common reason proposals come back. We help you choose a design that fits the question and justify the number of participants with transparent inputs.",
      sections: [
        {
          title: "Designs we calculate for",
          bullets: [
            "Cross-sectional prevalence (including finite population correction)",
            "Comparing two proportions or two means trials, case-control, cohort",
            "Correlation and regression power analysis",
            "Diagnostic accuracy (sensitivity/specificity)",
            "Surveys with design effect and expected non-response",
            "Pilot and feasibility studies",
          ],
        },
        {
          title: "Tools and write-up",
          body: "G*Power, OpenEpi, STATA power commands and R (pwr) with the formula and inputs reported so a reviewer can follow them. We help you find and cite previous studies for expected prevalence or effect size.",
        },
      ],
      faqs: [
        {
          q: "Where do expected prevalence or effect size come from?",
          a: "From previous studies close to your population. We help you find and cite them, and choose conservative values when evidence is thin.",
        },
        {
          q: "Is a generic online calculator enough?",
          a: "Simple prevalence surveys sometimes use a basic formula, but many committees now expect a design-specific calculation. We use the method that fits your objective.",
        },
      ],
      related: ["thesis-help", "stats", "chapters", "undergraduate-research"],
    },
    {
      slug: "chapters",
      metaTitle: "Results & Methods Chapter Mentoring",
      metaDescription:
        "Structure methodology and results chapters to committee standard tables, figures, STROBE/CONSORT/APA reporting, and viva-ready explanations.",
      heading: "Results and methods chapter mentoring",
      intro:
        "Chapters 3 and 4 are the most technical and the ones examiners read first. We work through them with you so they are clear, correctly reported, and structured the way your committee expects.",
      sections: [
        {
          title: "What we coach",
          bullets: [
            "Methodology structure design, setting, tools, analysis plan",
            "Results presentation tables, figures, narrative linked to objectives",
            "Correct reporting STROBE, CONSORT, APA 7 or your school's guide",
            "Feedback on your drafts, not a rewrite in our voice",
            "Viva-ready explanations of each statistical choice",
          ],
        },
      ],
      faqs: [
        {
          q: "Do you write the chapters for me?",
          a: "No. You write; we review structure, reporting and clarity so the chapter remains yours.",
        },
        {
          q: "Can you help if my supervisor asked for a rewrite?",
          a: "Yes. Bring the comments. We map what to change and coach you through the revision.",
        },
      ],
      related: ["stats", "thesis-help", "writing", "publication"],
    },
    {
      slug: "reviews",
      metaTitle: "Systematic Review & Meta-analysis Mentoring",
      metaDescription:
        "PRISMA 2020 systematic review mentoring: protocol, search, screening, risk of bias, RevMan or R meta-analysis, GRADE and write-up.",
      heading: "Systematic reviews and meta-analysis (PRISMA 2020)",
      intro:
        "Systematic reviews are highly cited and highly scrutinised. We guide you through every PRISMA 2020 step so the review is rigorous, reproducible and publishable, with you as the author.",
      sections: [
        {
          title: "Step-by-step mentoring",
          bullets: [
            "Question and protocol PICO, eligibility, PROSPERO registration",
            "Search strategy MeSH and free-text for major databases",
            "Screening title/abstract and full-text, PRISMA flow diagram",
            "Data extraction and risk of bias (RoB 2, ROBINS-I, NOS, QUADAS-2, JBI)",
            "Meta-analysis fixed/random effects, forest plots, I², subgroups, sensitivity",
            "Publication bias funnel plots, Egger, trim-and-fill",
            "GRADE summary-of-findings and PRISMA checklist for write-up",
          ],
        },
      ],
      faqs: [
        {
          q: "How long does a systematic review take?",
          a: "Often two to four months depending on records and included studies. A meta-analysis on already-extracted data can be coached in a shorter window.",
        },
        {
          q: "RevMan or R?",
          a: "RevMan suits standard Cochrane-style analyses. R (meta/metafor) is stronger for proportions, meta-regression and complex models. We match the tool to your review.",
        },
        {
          q: "Can you mentor a prevalence meta-analysis?",
          a: "Yes proportion meta-analysis with appropriate transformations, with you running and interpreting the models.",
        },
      ],
      related: ["publication", "stats", "stata-r-help", "phd-research"],
    },
    {
      slug: "publication",
      metaTitle: "Research Paper & Publication Mentoring",
      metaDescription:
        "Turn your draft into a journal-ready manuscript: reporting guidelines, journal selection, editing of your text, submission and reviewer replies.",
      heading: "Research paper mentoring from draft to submission",
      intro:
        "Getting published is a skill: the right journal, the right reporting guideline, statistics reviewers trust, and writing that is clear. We mentor that process. You and your co-authors remain the authors.",
      sections: [
        {
          title: "How we support your article",
          bullets: [
            "Turning a thesis into a focused manuscript",
            "Statistics reviewers accept effect sizes, CIs, adjusted models",
            "Reporting guidelines STROBE, CONSORT, PRISMA, STARD, CARE, COREQ",
            "Developmental editing of your draft structure, logic, academic English",
            "Journal selection scope, indexing, predatory-journal checks",
            "Cover letter, abstract, keywords and author-guideline formatting",
            "Point-by-point response to peer review",
          ],
        },
        {
          title: "Authorship and integrity",
          body: "You remain the author. Where statistical mentoring is substantial, we follow ICMJE-style disclosure as your institution requires. We never sell authorship or write papers on data we have not seen with you.",
        },
      ],
      faqs: [
        {
          q: "Can you help me publish my thesis as a paper?",
          a: "Yes. We help restructure, re-check the statistics with you, and target an appropriate journal.",
        },
        {
          q: "Do you help respond to reviewer comments?",
          a: "Yes. We draft a clear response plan with you and coach the analytical revisions reviewers ask for.",
        },
        {
          q: "Can you guarantee publication?",
          a: "No honest service can. We maximise your chances by fixing what reviewers most often reject: weak methods, wrong statistics and poor reporting.",
        },
      ],
      related: ["writing", "reviews", "stats", "integrity"],
    },
    {
      slug: "writing",
      metaTitle: "Academic Writing & Citation Skills",
      metaDescription:
        "Learn original, well-cited academic writing: paraphrasing, APA 7 / Vancouver, literature synthesis, and integrity habits that keep similarity low naturally.",
      heading: "Academic writing and citation skills",
      intro:
        "Learn to write original, well-cited academic English from the first draft the skills that keep similarity low naturally and hold up to any check.",
      sections: [
        {
          title: "What you practise with us",
          bullets: [
            "Referencing styles APA 7, Vancouver, or your school's guide",
            "Paraphrasing and synthesis in your own words",
            "Structuring arguments and literature reviews",
            "EndNote / Zotero workflows",
            "Your institution's integrity and AI-use policy",
          ],
        },
      ],
      faqs: [
        {
          q: "Will you rewrite my chapter so similarity drops?",
          a: "We coach you to paraphrase, cite and structure so similarity falls for the right reasons. We do not run ghostwritten 'similarity fixes'.",
        },
      ],
      related: ["integrity", "references", "publication", "thesis-help"],
    },
    {
      slug: "training",
      metaTitle: "One-to-one Research Training",
      metaDescription:
        "Live personalised training in SPSS, STATA, R, biostatistics, systematic reviews, EndNote and scientific writing at your pace.",
      heading: "One-to-one courses and training",
      intro:
        "Prefer to build the skills yourself? Book live sessions and master the tools scholars struggle with most at your pace, with a research mentor.",
      sections: [
        {
          title: "Typical training tracks",
          bullets: [
            "SPSS for health and social research",
            "STATA and R / RStudio",
            "Biostatistics and quantitative methods",
            "Systematic review and meta-analysis",
            "Reference management with EndNote",
            "Research methodology and scientific writing",
            "Sample size and power analysis",
            "Questionnaire design and validation",
            "Data visualisation and results presentation",
          ],
        },
      ],
      faqs: [
        {
          q: "Do you offer training, or only project mentoring?",
          a: "Both. You can book skill sessions, work through your own dataset, or combine training with chapter mentoring.",
        },
        {
          q: "Are sessions online?",
          a: "Yes live 1-on-1 via Google Meet, using your files so you can rerun everything afterwards.",
        },
      ],
      related: ["spss-help", "stata-r-help", "stats", "writing"],
    },
    {
      slug: "formatting",
      metaTitle: "Thesis & Paper Formatting Mentoring",
      metaDescription:
        "University templates, heading levels, captions, tables, figures and submission-ready layout applied to your own document.",
      heading: "Thesis, paper and report formatting",
      intro:
        "University templates, headings, tables, figures and submission-ready layout you apply the structure to your own document with coaching at each step.",
      sections: [
        {
          title: "What we cover",
          bullets: [
            "Matching your university thesis or report template",
            "Heading levels, captions and page structure",
            "Tables, figures and appendices placement",
            "Submission-ready layout checks before you upload",
          ],
        },
      ],
      faqs: [
        {
          q: "Do you format a blank file for me?",
          a: "We coach you on your file so you can maintain styles after we finish. Authorship and the document stay yours.",
        },
      ],
      related: ["references", "thesis-help", "publication"],
    },
    {
      slug: "references",
      metaTitle: "References & Bibliography Mentoring",
      metaDescription:
        "EndNote and Zotero workflows, in-text citations, DOI links and consistent bibliographies in APA 7, Vancouver or your style guide.",
      heading: "References, links and bibliography cleanup",
      intro:
        "In-text citations, DOI links and a consistent reference list that matches your style guide built in a library you can keep using.",
      sections: [
        {
          title: "What we cover",
          bullets: [
            "APA 7, Vancouver, or your required style",
            "DOI and URL linking",
            "EndNote / Zotero library organisation",
            "Consistent bibliography formatting end-to-end",
          ],
        },
      ],
      faqs: [
        {
          q: "Can you fix a messy Word bibliography?",
          a: "Yes we help you rebuild it in EndNote or Zotero so future citations stay consistent.",
        },
      ],
      related: ["writing", "formatting", "publication"],
    },
    {
      slug: "integrity",
      metaTitle: "Academic Integrity & AI-use Guidance",
      metaDescription:
        "Coaching to rewrite in your own words, cite properly, and align drafts with institutional integrity and AI policies not ghostwriting.",
      heading: "Integrity-focused editing and AI-use guidance",
      intro:
        "Coaching to rewrite in your own words, cite properly, and align drafts with your institution's academic integrity and AI policies. Authorship stays yours.",
      sections: [
        {
          title: "What we cover",
          bullets: [
            "Rewriting in your own words with proper attribution",
            "Citation fixes and similarity-risk hotspots",
            "Aligning drafts with institutional AI-use rules",
            "Mentoring only we do not ghostwrite",
          ],
        },
      ],
      faqs: [
        {
          q: "Will you guarantee a similarity percentage?",
          a: "No. We teach legitimate paraphrasing and citation. Similarity tools vary; the ethical standard is that the work is yours.",
        },
      ],
      related: ["writing", "publication", "thesis-help"],
    },
    {
      slug: "spss-help",
      metaTitle: "SPSS Mentoring & Training",
      metaDescription:
        "SPSS analysis mentoring, output interpretation and live training for thesis and research data from coding to APA tables.",
      heading: "SPSS mentoring for thesis and research data",
      intro:
        "SPSS is the most common statistics package in theses and its output is the most commonly misread. We mentor analysis, interpretation and hands-on training so you can run and explain your own files.",
      sections: [
        {
          title: "SPSS help we provide",
          bullets: [
            "Variable view set-up, coding and data-entry templates",
            "Recoding, computing scores, missing data",
            "Descriptives, frequencies and cross-tabs",
            "t-tests, ANOVA, chi-square, non-parametric tests",
            "Correlation, linear and logistic regression",
            "Reliability (Cronbach's alpha) and factor analysis",
            "Survival analysis (Kaplan–Meier, Cox)",
            "Turning output into APA 7 tables",
            "Syntax files so you can rerun everything",
          ],
        },
        {
          title: "Training",
          body: "Prefer to do it yourself? Book live 1-on-1 sessions on your own dataset from basics to regression and finish able to run and explain the analysis.",
        },
      ],
      faqs: [
        {
          q: "Can you interpret SPSS output I already have?",
          a: "Yes. Share the .spv file or screenshots and we explain every number that matters and how to report it.",
        },
        {
          q: "Do you teach SPSS online?",
          a: "Yes one-to-one sessions over Google Meet at a time that suits your zone.",
        },
      ],
      related: ["stats", "training", "stata-r-help", "data-analysis"],
    },
    {
      slug: "stata-r-help",
      metaTitle: "STATA & R Mentoring",
      metaDescription:
        "STATA and R mentoring for regression, survival, mixed models, survey analysis and meta-analysis with reproducible do-files and scripts.",
      heading: "STATA and R mentoring for theses and papers",
      intro:
        "Epidemiology and public-health programmes increasingly expect STATA or R and reproducible code. We help you write clean do-files and scripts, run the right models, and produce output you understand.",
      sections: [
        {
          title: "What we help with",
          bullets: [
            "Data management merging, reshaping, labelling, recoding",
            "Regression linear, logistic, multinomial, ordinal, Poisson, negative binomial",
            "Survival Kaplan–Meier, Cox, competing risks",
            "Mixed models and GEE for clustered or longitudinal data",
            "Complex survey analysis",
            "Meta-analysis in STATA or R (meta/metafor)",
            "ggplot2 figures and reproducible R Markdown / Quarto reports",
          ],
        },
      ],
      faqs: [
        {
          q: "Can you fix errors in my R or STATA code?",
          a: "Yes. Send a de-identified script and data. We debug with you and explain the fixes.",
        },
        {
          q: "Do you teach R from scratch?",
          a: "Yes beginner-friendly sessions focused on the analyses your project actually needs.",
        },
      ],
      related: ["spss-help", "stats", "reviews", "training"],
    },
    {
      slug: "undergraduate-research",
      metaTitle: "Undergraduate Research Mentoring",
      metaDescription:
        "Final-year project mentoring for undergraduate scholars: topic, proposal, questionnaire, sample size, SPSS, tables and defence prep.",
      heading: "Undergraduate research and final-year projects",
      intro:
        "Your first research project is where good habits start. We help undergraduate students complete a feasible design, correct analysis and a write-up they understand.",
      sections: [
        {
          title: "Typical requests",
          bullets: [
            "Choosing a feasible topic and objectives",
            "Short proposal and ethics form",
            "Questionnaire design and validation basics",
            "Sample size",
            "Data entry and SPSS analysis",
            "Tables and graphs for the report and presentation",
            "Project defence or viva preparation",
          ],
        },
      ],
      faqs: [
        {
          q: "Is mentoring suitable for a student budget?",
          a: "Yes. Many undergraduates start with a free clarity session, then book focused training or a short mentoring block rather than a full thesis package.",
        },
        {
          q: "Can a group project get help together?",
          a: "Yes group sessions for your project team are welcome, as long as each student still writes their own assessed work.",
        },
      ],
      related: ["thesis-help", "design", "spss-help", "training"],
    },
    {
      slug: "phd-research",
      metaTitle: "PhD Research Mentoring",
      metaDescription:
        "Doctoral mentoring: advanced models, missing data, causal thinking, systematic reviews, thesis-by-publication and mock viva on methods.",
      heading: "PhD research mentoring",
      intro:
        "Doctoral work needs a statistical sparring partner someone who can challenge mixed models, causal claims and meta-analysis the way an external examiner will. Our internationally trained PhD mentors do that with you.",
      sections: [
        {
          title: "How we support doctoral researchers",
          bullets: [
            "Second-opinion review of your analysis plan or completed analysis",
            "Mixed-effects, GEE, survival, multilevel and SEM models",
            "Missing data (multiple imputation) and sensitivity analyses",
            "Causal thinking confounder selection, DAGs, propensity scores",
            "Systematic reviews and meta-analyses for thesis chapters",
            "Publication-based (thesis-by-publication) manuscripts",
            "Mock viva on methods and statistics",
          ],
        },
      ],
      faqs: [
        {
          q: "Can you act as an ongoing statistical advisor on my PhD?",
          a: "Yes regular mentoring, with acknowledgement in your thesis as your university requires.",
        },
        {
          q: "Do you help with grant proposals?",
          a: "Yes statistical sections, sample size and analysis plans for applications.",
        },
      ],
      related: ["stats", "reviews", "publication", "thesis-help"],
    },
  ],
};