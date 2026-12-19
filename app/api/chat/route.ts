import { NextResponse } from "next/server";
import { answerFromKnowledge, buildAgentSystemPrompt } from "@/lib/agent-knowledge";
import type { Lang } from "@/lib/content";

type ChatMessage = { role: "user" | "assistant"; content: string };

type GeminiPart = { text?: string };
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

function toGeminiContents(messages: ChatMessage[]): GeminiContent[] {
  return messages.map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }));
}

async function completeWithGemini(messages: ChatMessage[], lang: Lang) {
  const config = geminiConfig();
  if (!config) return null;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(config.model)}:generateContent`;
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
      contents: toGeminiContents(messages),
      generationConfig: {
        temperature: 0.55,
        maxOutputTokens: 700,
      },
    }),
  });

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as {
    candidates?: { content?: GeminiContent }[];
  };
  const text = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("")
    .trim();
  return text || null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const payload = body as { messages?: ChatMessage[]; lang?: string };
  const lang: Lang = isLang(payload.lang) ? payload.lang : "en";
  const incoming = Array.isArray(payload.messages) ? payload.messages : [];
  const messages = incoming
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 2500) }))
    .filter((m) => m.content)
    .slice(-12);

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) {
    return NextResponse.json({ error: "Message required" }, { status: 400 });
  }

  try {
    const reply = await completeWithGemini(messages, lang);
    if (reply) {
      return NextResponse.json({ reply });
    }
  } catch {
    // Fall through to local knowledge if Gemini is unavailable.
  }

  return NextResponse.json({ reply: answerFromKnowledge(lastUser.content, lang) });
}
