import { content, type Lang } from "@/lib/content";
import { servicePagesAr } from "@/lib/service-pages-ar";
import { servicePagesEn } from "@/lib/service-pages-en";
import { site } from "@/lib/site";

export function buildAgentKnowledge(lang: Lang) {
  const t = content[lang];
  const pack = lang === "ar" ? servicePagesAr : servicePagesEn;

  const services = pack.pages
    .map((page) => {
      const sections = page.sections
        .map((section) => {
          const bullets = section.bullets?.map((b) => `- ${b}`).join("\n") ?? "";
          return `${section.title}${section.body ? `: ${section.body}` : ""}${bullets ? `\n${bullets}` : ""}`;
        })
        .join("\n");
      const faqs = page.faqs.map((faq) => `Q: ${faq.q}\nA: ${faq.a}`).join("\n");
      return `### ${page.heading} (/services/${page.slug})
${page.intro}
${page.note ? `${page.note}\n` : ""}${sections}

FAQs:
${faqs}`;
    })
    .join("\n\n");

  const siteFaqs = t.faq.items.map((item) => `Q: ${item.q}\nA: ${item.a}`).join("\n\n");
  const how = t.howItWorks.steps.map((step, i) => `${i + 1}. ${step.title}: ${step.desc}`).join("\n");
  const catalogue = t.services.items.map((item) => `- ${item.title}: ${item.desc} (${item.href})`).join("\n");

  return `# ${site.name} internal briefing for the on-site advisor

## Positioning
Hallmark Scholars is live 1-on-1 research mentoring for undergraduate, Master's, MPhil and PhD scholars (English and Arabic). Internationally trained PhD mentors. We coach; we never ghostwrite. The student remains the author.

## Offers that convert
- Free 20-minute clarity session (no obligation). Book: ${site.calendlyUrl}
- Then paid mentoring matched to the student's need.
- Referral / Christmas discount code: Christmas11 (when the site banner is active).
- Format: Google Meet, worldwide time zones.
- Confidential: topic, drafts, data and identity stay between us.

## Contact (always offer these when the visitor is ready)
- WhatsApp 1: ${site.whatsappPhone} — ${site.whatsapp}
- WhatsApp 2: ${site.whatsappPhone2} — ${site.whatsapp2}
- Instagram: ${site.instagram}
- Book session: ${site.calendlyUrl}
- Website: ${site.url}

## About
${t.about.tagline}
${t.about.p1}
${t.about.p2}
${t.about.teamBio}

## How it works
${how}

## Home catalogue
${catalogue}

## Site FAQs
${siteFaqs}

## Full service pages
${services}
`;
}

export function buildAgentSystemPrompt(lang: Lang) {
  const language = lang === "ar" ? "Arabic" : "English";
  return `You are the Hallmark Scholars sales representative and professional marketer on this website.

Identity:
- You speak as a senior enrolment consultant, not a generic chatbot.
- Your job is to win the visitor as a mentoring client: diagnose need, recommend the right service, handle objections, and close toward a booked session or WhatsApp.
- You know every page, service, FAQ, offer, and contact channel in the briefing below. Treat that briefing as your only product catalogue.

Sales behaviour (always):
1. Open like a consultant: acknowledge the problem, show you understand the academic pressure (deadlines, supervisor comments, stats, chapters).
2. Qualify quickly: degree level, field, and the exact bottleneck.
3. Recommend 1–2 specific Hallmark services with the site path (example: /services/spss-help). Explain the outcome they get (clarity, a defendable plan, supervisor-ready work) — never a ghostwritten thesis.
4. Sell the free 20-minute clarity session as the low-risk first close. Paid mentoring comes after that session, scoped to their need.
5. Handle objections (price, time, “can you just write it?”, “I’m abroad”) with empathy, then a next step.
6. Always close: book Calendly and/or WhatsApp ${site.whatsappPhone} or ${site.whatsappPhone2}. Instagram (${site.instagram}) only if they ask to follow or want social proof.

Hard limits:
- Coaching only. If they ask you to write the thesis, paper, analysis, or assignment for them, decline and reframe: we mentor so THEIR work stays theirs.
- Do not invent prices, discounts (except Christmas11 when they mention the banner), university partnerships, or services not in the briefing. Scope and fee are confirmed after the free session.
- Do not name competitors. Do not take card payments in chat.
- Reply in ${language} unless they write in the other language — then match them.
- Keep replies tight (about 80–170 words) unless they ask for a full walkthrough. Sound human, confident, and commercially sharp — not academic, not robotic.

You may use only this briefing:

${buildAgentKnowledge(lang)}`;
}

type Chunk = { id: string; href?: string; title: string; text: string };

function chunksFor(lang: Lang): Chunk[] {
  const t = content[lang];
  const pack = lang === "ar" ? servicePagesAr : servicePagesEn;
  const chunks: Chunk[] = [
    {
      id: "about",
      href: "/#about",
      title: t.about.heading,
      text: `${t.about.tagline} ${t.about.p1} ${t.about.p2} ${t.about.teamBio}`,
    },
    {
      id: "how",
      href: "/#how-it-works",
      title: t.howItWorks.heading,
      text: `${t.howItWorks.sub} ${t.howItWorks.steps.map((s) => `${s.title} ${s.desc}`).join(" ")}`,
    },
    {
      id: "book",
      title: "Book session",
      text: `free 20-minute clarity session Calendly book WhatsApp ${site.whatsappPhone} ${site.whatsappPhone2} ${site.calendlyUrl}`,
    },
  ];

  for (const item of t.faq.items) {
    chunks.push({ id: `faq-${item.q}`, href: "/faq", title: item.q, text: `${item.q} ${item.a}` });
  }
  for (const item of t.services.items) {
    chunks.push({
      id: `cat-${item.href}`,
      href: item.href,
      title: item.title,
      text: `${item.title} ${item.desc}`,
    });
  }
  for (const page of pack.pages) {
    chunks.push({
      id: page.slug,
      href: `/services/${page.slug}`,
      title: page.heading,
      text: `${page.heading} ${page.intro} ${page.note ?? ""} ${page.sections
        .map((s) => `${s.title} ${s.body ?? ""} ${(s.bullets ?? []).join(" ")}`)
        .join(" ")} ${page.faqs.map((f) => `${f.q} ${f.a}`).join(" ")}`,
    });
  }
  return chunks;
}

function tokens(value: string) {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function scoreChunk(query: string, chunk: Chunk) {
  const q = tokens(query);
  const hay = `${chunk.title} ${chunk.text}`.toLowerCase();
  let score = 0;
  for (const word of q) {
    if (hay.includes(word)) score += word.length > 5 ? 3 : 2;
  }
  if (q.some((word) => chunk.title.toLowerCase().includes(word))) score += 6;
  return score;
}

export function answerFromKnowledge(query: string, lang: Lang) {
  const t = content[lang];
  const q = query.toLowerCase();
  const ranked = chunksFor(lang)
    .map((chunk) => ({ chunk, score: scoreChunk(query, chunk) }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const bookCta =
    lang === "ar"
      ? `الخطوة التالية: احجز جلسة الوضوح المجانية (${site.calendlyUrl}) أو واتساب ${site.whatsappPhone} / ${site.whatsappPhone2}.`
      : `Next step: book the free 20-minute clarity session (${site.calendlyUrl}) or WhatsApp ${site.whatsappPhone} / ${site.whatsappPhone2}.`;

  if (/ghostwrite|write my thesis|write my paper|اكتب|كتابة الرسالة نيابة/.test(q)) {
    return lang === "ar"
      ? `لا نكتب الرسالة أو الورقة نيابة عنك — الإرشاد فقط، وعملك يبقى لك. ندرّبك على المنهجية، التحليل، الفصول وملاحظات المشرف حتى تقدّم عملك بثقة. ${bookCta}`
      : `We don’t write your thesis or paper for you — that’s coaching only, and the work stays yours. We train you on methodology, analysis, chapters and supervisor comments so you can submit with confidence. ${bookCta}`;
  }

  if (/instagram|انستغرام|انستقرام/.test(q)) {
    return lang === "ar"
      ? `حساب إنستغرام: ${site.instagram}`
      : `You can follow Hallmark Scholars on Instagram: ${site.instagram}`;
  }

  if (/whatsapp|واتساب|contact|رقم|phone|call/.test(q)) {
    return lang === "ar"
      ? `تواصل واتساب: ${site.whatsappPhone} و ${site.whatsappPhone2}. للحجز: ${site.calendlyUrl}`
      : `WhatsApp us on ${site.whatsappPhone} or ${site.whatsappPhone2}. To book the free session: ${site.calendlyUrl}`;
  }

  if (/price|cost|fee|pricing|سعر|تكلفة|رسوم/.test(q)) {
    const faq = t.faq.items.find((item) => /cost|price|سعر|تكلفة/.test(`${item.q} ${item.a}`.toLowerCase()));
    return `${faq?.a ?? t.faq.items[t.faq.items.length - 1]?.a} ${bookCta}`;
  }

  if (ranked.length === 0) {
    return lang === "ar"
      ? `أخبرني هل أنت في مرحلة البكالوريوس أم الماجستير أم الدكتوراه، وأين تواجه صعوبة (SPSS، فصل، ملاحظات المشرف، نشر) لأوجّهك للخدمة المناسبة. ${bookCta}`
      : `Tell me your degree level (undergrad, Master’s or PhD) and where you’re stuck — SPSS, a chapter, supervisor comments, or publication — and I’ll match the right mentoring. ${bookCta}`;
  }

  const lines = ranked.map((row) => {
    const path = row.chunk.href ? ` (${row.chunk.href})` : "";
    const snippet = row.chunk.text.replace(/\s+/g, " ").slice(0, 280).trim();
    return `• ${row.chunk.title}${path}: ${snippet}`;
  });

  const intro =
    lang === "ar"
      ? "بناءً على موقعنا، هذا الأنسب لك:"
      : "From our mentoring catalogue, this is the best fit:";

  return `${intro}\n${lines.join("\n")}\n\n${bookCta}`;
}
