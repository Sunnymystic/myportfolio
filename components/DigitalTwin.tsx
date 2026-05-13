"use client";

import {
  FormEvent,
  KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const SUGGESTIONS = [
  "Walk me through your career in 30 seconds.",
  "What did you do on the Delta zTPF migration?",
  "How do you use GenAI in your current role?",
  "What's the difference between PSS and GDS?",
];

const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);

export default function DigitalTwin() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const greeting = useMemo<Message>(
    () => ({
      id: "intro",
      role: "assistant",
      content:
        "Hi — I'm Sunny's Digital Twin. Ask me anything about my 12+ years across Travel, GDS, and Print Media. Or pick a starter below.",
    }),
    [],
  );

  const visible = messages.length === 0 ? [greeting] : messages;

  useEffect(() => {
    if (!open) return;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [visible, open, streaming]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    setError(null);
    const userMsg: Message = { id: uid(), role: "user", content: trimmed };
    const assistantId = uid();

    const next = [...messages, userMsg];
    setMessages([...next, { id: assistantId, role: "assistant", content: "" }]);
    setInput("");
    setStreaming(true);

    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map(({ role, content }) => ({ role, content })),
        }),
        signal: ctrl.signal,
      });

      if (!res.ok) {
        let msg = `Request failed (${res.status})`;
        try {
          const data = await res.json();
          if (data?.error) msg = data.error;
        } catch {}
        throw new Error(msg);
      }

      if (!res.body) throw new Error("No response stream");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: buffer } : m)),
        );
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setError(msg);
      setMessages((prev) => prev.filter((m) => m.id !== assistantId));
    } finally {
      setStreaming(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send(input);
    }
  }

  function reset() {
    abortRef.current?.abort();
    setMessages([]);
    setError(null);
    setStreaming(false);
  }

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close Digital Twin" : "Open Digital Twin"}
        className={`fixed z-[70] bottom-6 right-6 grid h-14 w-14 place-items-center rounded-full transition-all duration-300 md:h-16 md:w-16 ${
          open
            ? "bg-ink-800 border border-white/15"
            : "bg-gradient-to-br from-accent-soft to-accent shadow-[0_18px_50px_-10px_rgba(212,168,87,0.6)] hover:scale-105"
        }`}
      >
        {open ? (
          <CloseIcon />
        ) : (
          <>
            <SparkleIcon />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-80" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-signal border border-ink-950" />
            </span>
          </>
        )}
      </button>

      {/* Panel */}
      <div
        className={`fixed z-[65] inset-x-0 bottom-0 sm:bottom-24 sm:right-6 sm:left-auto transition-all duration-500 ${
          open
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-8 opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto flex h-[78vh] max-h-[680px] w-full flex-col overflow-hidden border border-white/10 bg-ink-950/95 backdrop-blur-2xl sm:h-[620px] sm:w-[420px] sm:rounded-2xl">
          {/* Glow */}
          <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/20 via-transparent to-signal/15 opacity-50 blur-2xl -z-10" />

          {/* Header */}
          <div className="relative flex items-center justify-between border-b border-white/5 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="relative grid h-9 w-9 place-items-center rounded-full border border-accent/30 bg-gradient-to-br from-accent/30 to-accent/0 text-accent">
                <SparkleIcon className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  Digital Twin
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
                    Beta
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-white/50">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
                  </span>
                  Live · powered by Claude
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-md px-2 py-1 text-[11px] text-white/50 hover:bg-white/5 hover:text-white"
                  aria-label="Reset conversation"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="grid h-7 w-7 place-items-center rounded-md text-white/50 hover:bg-white/5 hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-5 py-5 space-y-4"
          >
            {visible.map((m) => (
              <Bubble key={m.id} role={m.role} content={m.content} />
            ))}
            {streaming && (
              <div className="flex items-center gap-2 pl-1 text-xs text-white/40">
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" />
                </span>
                thinking
              </div>
            )}
            {error && (
              <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-xs text-red-300">
                {error}
              </div>
            )}
          </div>

          {/* Suggestions (only when empty) */}
          {messages.length === 0 && (
            <div className="border-t border-white/5 px-5 py-3">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Try asking
              </div>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void send(s)}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-white/70 transition hover:border-accent/40 hover:bg-accent/5 hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={onSubmit}
            className="border-t border-white/5 bg-ink-950 p-3"
          >
            <div className="flex items-end gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-2 focus-within:border-accent/40 focus-within:bg-accent/[0.03] transition">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Ask about my career, projects, or how I work…"
                className="max-h-32 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-white placeholder:text-white/30 focus:outline-none"
                disabled={streaming}
              />
              <button
                type="submit"
                disabled={streaming || !input.trim()}
                aria-label="Send"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-accent-soft to-accent text-ink-950 shadow-[0_4px_18px_-4px_rgba(212,168,87,0.6)] transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
              >
                <SendIcon className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 px-1 text-[10px] text-white/30">
              Replies are generated by AI. For anything load-bearing, email
              sunnydograindia@gmail.com.
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

function Bubble({
  role,
  content,
}: {
  role: "user" | "assistant";
  content: string;
}) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? "rounded-br-sm bg-gradient-to-br from-accent/25 to-accent/10 border border-accent/20 text-white"
            : "rounded-bl-sm bg-white/[0.04] border border-white/10 text-white/90"
        }`}
      >
        {content || (
          <span className="inline-block h-3 w-2 animate-pulse bg-accent/60 align-middle" />
        )}
      </div>
    </div>
  );
}

function SparkleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3zM18 14l.7 2.3L21 17l-2.3.7L18 20l-.7-2.3L15 17l2.3-.7L18 14zM5 14l.7 2.3L8 17l-2.3.7L5 20l-.7-2.3L2 17l2.3-.7L5 14z"
        fill="currentColor"
      />
    </svg>
  );
}

function CloseIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SendIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M4 12l16-7-7 16-2-7-7-2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
