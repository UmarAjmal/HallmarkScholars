import { answerFromKnowledge } from "@/lib/agent-knowledge";
import { buildAgentSystemPrompt, formatRetrievedContext, retrieveChunks, wrapUserTurn } from "@/lib/agent-rag";
import type { Lang } from "@/lib/content";

export const runtime = "nodejs";
export const maxDuration = 30;

type ChatMessage = { role: "user" | "assistant"; content: string };

type GeminiPart = { text?: string; thought?: boolean };
type GeminiContent = { role?: string; parts?: GeminiPart[] };

function isLang(value: unknown): value is Lang {
  return value === "en" || value === "ar";
}

function geminiConfig() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return {
    apiKey,
    model: process.env.GEMINI_MODEL?.trim() || "gemini-3.8-flash",
  };
}

function toGeminiContents(messages: ChatMessage[], lastUserWrapped: string): GeminiContent[] {
  const prior = messages.slice(0, -1).map((message) => ({
    role: message.role,
    content: message.role === "assistant" ? message.content.slice(0, 500) : message.content.slice(0, 400),
  }));
  const turns = [...prior, { role: "user" as const, content: lastUserWrapped }];
  return turns.map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }));
}

function sse(event: string, data: unknown) {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}

function encodeUtf8(value: string) {
  return new TextEncoder().encode(value);
}

async function openGeminiStream(
  messages: ChatMessage[],
  lang: Lang,
  lastUserWrapped: string,
  disableThinking: boolean,
) {
  const config = geminiConfig();
  if (!config) return null;

  const generationConfig: Record<string, unknown> = {
    temperature: 0.45,
    maxOutputTokens: 700,
  };
  if (disableThinking) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(config.model)}:streamGenerateContent?alt=sse`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": config.apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: buildAgentSystemPrompt(lang) }],
      },
      contents: toGeminiContents(messages, lastUserWrapped),
      generationConfig,
    }),
    signal: AbortSignal.timeout(25000),
  });

  if (!response.ok || !response.body) return null;
  return response;
}

async function streamGemini(
  messages: ChatMessage[],
  lang: Lang,
  lastUserWrapped: string,
  emit: (event: "thought" | "token", text: string) => void,
) {
  let response = await openGeminiStream(messages, lang, lastUserWrapped, true);
  if (!response) {
    response = await openGeminiStream(messages, lang, lastUserWrapped, false);
  }
  if (!response?.body) return false;

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let produced = false;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("data:")) continue;
      const payload = trimmed.slice(5).trim();
      if (!payload || payload === "[DONE]") continue;

      let parsed: { candidates?: { content?: GeminiContent }[] };
      try {
        parsed = JSON.parse(payload) as { candidates?: { content?: GeminiContent }[] };
      } catch {
        continue;
      }

      for (const part of parsed.candidates?.[0]?.content?.parts ?? []) {
        const text = part.text ?? "";
        if (!text) continue;
        produced = true;
        emit(part.thought ? "thought" : "token", text);
      }
    }
  }

  return produced;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(sse("error", "Invalid JSON") + sse("done", true), {
      status: 400,
      headers: { "Content-Type": "text/event-stream; charset=utf-8" },
    });
  }

  const payload = body as { messages?: ChatMessage[]; lang?: string };
  const lang: Lang = isLang(payload.lang) ? payload.lang : "en";
  const incoming = Array.isArray(payload.messages) ? payload.messages : [];
  const messages = incoming
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 1800) }))
    .filter((m) => m.content)
    .slice(-6);

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) {
    return new Response(sse("error", "Message required") + sse("done", true), {
      status: 400,
      headers: { "Content-Type": "text/event-stream; charset=utf-8" },
    });
  }

  const stream = new ReadableStream({
    async start(controller) {
      const emit = (chunk: string) => controller.enqueue(encodeUtf8(chunk));
      emit(sse("status", "thinking"));
      const retrieved = retrieveChunks(lastUser.content, lang);
      const lastUserWrapped = wrapUserTurn(lastUser.content, formatRetrievedContext(retrieved));
      try {
        let sawText = false;
        const ok = await streamGemini(messages, lang, lastUserWrapped, (event, text) => {
          if (event === "thought") {
            emit(sse("status", "planning"));
            emit(sse("thought", text));
            return;
          }
          if (!sawText) {
            sawText = true;
            emit(sse("status", "writing"));
          }
          emit(sse("token", text));
        });
        if (!ok) {
          emit(sse("status", "writing"));
          const fallback = answerFromKnowledge(lastUser.content, lang);
          for (const piece of fallback.match(/.{1,24}/g) ?? [fallback]) {
            emit(sse("token", piece));
          }
        }
      } catch {
        emit(sse("status", "writing"));
        emit(sse("token", answerFromKnowledge(lastUser.content, lang)));
      }
      emit(sse("done", true));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
