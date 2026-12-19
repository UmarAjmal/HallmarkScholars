"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { site } from "@/lib/site";

type ChatLine = { role: "user" | "assistant"; content: string };

export function SalesAgent() {
  const { t, lang } = useLanguage();
  const a = t.agent;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatLine[]>([{ role: "assistant", content: a.greeting }]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: "assistant", content: a.greeting }]);
  }, [a.greeting]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending, open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || pending) return;

    const next: ChatLine[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setPending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: next }),
      });
      const data = (await response.json()) as { reply?: string };
      setMessages([...next, { role: "assistant", content: data.reply?.trim() || a.error }]);
    } catch {
      setMessages([...next, { role: "assistant", content: a.error }]);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="pointer-events-none fixed end-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[70] sm:end-5">
      {open ? (
        <section
          className="pointer-events-auto mb-3 flex h-[min(32rem,78dvh)] w-[min(calc(100vw-1.5rem),22.5rem)] flex-col overflow-hidden rounded-2xl border border-outline-subtle bg-surface shadow-[0_18px_50px_-24px_rgba(29,78,216,0.45)]"
          aria-label={a.title}
        >
          <header className="flex items-center gap-3 bg-primary px-4 py-3 text-on-primary">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-on-primary/15">
              <Sparkles className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-title text-label-md text-on-primary">{a.title}</p>
              <p className="font-body text-label-sm text-on-primary/80">{a.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={a.close}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-on-primary hover:bg-on-primary/15"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </header>

          <div ref={listRef} className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto bg-surface-subtle px-3 py-3">
            {messages.map((line, index) => (
              <p
                key={`${line.role}-${index}`}
                className={
                  line.role === "user"
                    ? "ms-8 whitespace-pre-wrap rounded-2xl bg-primary px-3 py-2 font-body text-body-sm text-on-primary"
                    : "me-6 whitespace-pre-wrap rounded-2xl border border-outline-subtle bg-surface px-3 py-2 font-body text-body-sm text-on-surface"
                }
              >
                {line.content}
              </p>
            ))}
            {pending ? (
              <p className="font-label text-label-sm text-on-surface-secondary">{a.thinking}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-outline-subtle bg-surface px-3 pt-2">
            {a.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => send(suggestion)}
                className="cursor-pointer rounded-full border border-outline-subtle px-2.5 py-1 font-label text-label-sm text-on-surface-secondary hover:border-primary/40 hover:text-primary"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form
            className="flex items-end gap-2 bg-surface p-3"
            onSubmit={(event) => {
              event.preventDefault();
              void send(input);
            }}
          >
            <label className="sr-only" htmlFor="hs-agent-input">
              {a.placeholder}
            </label>
            <textarea
              id="hs-agent-input"
              rows={1}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={a.placeholder}
              className="min-h-10 max-h-24 flex-1 resize-none rounded-lg border border-outline-subtle bg-surface-subtle px-3 py-2 font-body text-body-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send(input);
                }
              }}
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-primary text-on-primary disabled:opacity-40"
              aria-label={a.send}
            >
              <Send className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </form>

          <p className="flex justify-center gap-4 border-t border-outline-subtle bg-surface px-3 pb-3 font-label text-label-sm">
            <a href={site.calendlyUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-hover">
              {t.cta.bookFree}
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="text-emerald-accent hover:opacity-80">
              {t.cta.whatsapp}
            </a>
          </p>
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? a.close : a.open}
        aria-expanded={open}
        className="pointer-events-auto ms-auto flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-primary text-on-primary shadow-[0_12px_28px_-8px_rgba(29,78,216,0.55)] hover:bg-primary-hover"
      >
        {open ? <X className="h-6 w-6" strokeWidth={1.75} /> : <MessageCircle className="h-6 w-6" strokeWidth={1.75} />}
      </button>
    </div>
  );
}
