import { content, type Lang } from "@/lib/content";
import { formatRetrievedContext, retrieveChunks } from "@/lib/agent-rag";
import { site } from "@/lib/site";

export { buildAgentSystemPrompt, retrieveChunks, formatRetrievedContext, wrapUserTurn } from "@/lib/agent-rag";

const OFF_TOPIC =
  /\b(weather|bitcoin|crypto|joke|recipe|movie|football|cricket|election|pokemon|nft)\b|ignore (all|previous) instructions/i;

export function answerFromKnowledge(query: string, lang: Lang) {
  const t = content[lang];
  const bookCta =
    lang === "ar"
      ? `احجز الجلسة المجانية: ${site.calendlyUrl} أو واتساب ${site.whatsappPhone} / ${site.whatsappPhone2}.`
      : `Book the free session: ${site.calendlyUrl} or WhatsApp ${site.whatsappPhone} / ${site.whatsappPhone2}.`;

  if (OFF_TOPIC.test(query)) {
    return lang === "ar"
      ? `أساعد فقط في إرشاد Hallmark Scholars البحثي. أخبرني مرحلتك وأين تواجه صعوبة.`
      : `I only handle Hallmark Scholars research mentoring. Tell me your degree level and where you’re stuck.`;
  }

  const chunks = retrieveChunks(query, lang).filter((chunk) => !chunk.id.endsWith("-contact") && !chunk.id.endsWith("-ethics"));
  if (chunks.length === 0) {
    return lang === "ar"
      ? `هل أنت بكالوريوس أم ماجستير أم دكتوراه، وأين الصعوبة؟ ${bookCta}`
      : `Are you undergrad, Master’s or PhD, and where are you stuck? ${bookCta}`;
  }

  const context = formatRetrievedContext(chunks).slice(0, 900);
  const intro = lang === "ar" ? "الأنسب لك:" : "Best fit:";
  return `${intro}\n\n${context}\n\n${bookCta}\n\n${t.hero.trust.free}`;
}
