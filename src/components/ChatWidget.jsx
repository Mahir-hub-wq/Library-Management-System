import { useState, useRef, useEffect } from "react";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/chat`;

const SUGGESTIONS = {
  user: [
    "Which books do I have?",
    "Do I have any fine?",
    "Best books for web development?",
    "Suggest books for machine learning",
  ],
  admin: [
    "Who is overdue?",
    "What has roll 1 borrowed?",
    "Who has the book Data Structures?",
    "Suggest books for deep learning",
  ],
};

export default function ChatWidget({ role = "user" }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        role === "admin"
          ? "Hi Admin! Ask about any student's books, fines or overdue issues, or ask me for book suggestions."
          : "Hi! Ask me about your issued books, due dates or fines, or ask for book suggestions on any topic.",
    },
  ]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(text) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    const updated = [...messages, { role: "user", content: msg }];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // KEEP the token line that already works in your project
          Authorization: `Bearer ${localStorage.getItem("library-auth-token")}`,
        },
        // skip the greeting: the conversation must start with a user message
        body: JSON.stringify({ messages: updated.slice(1) }),
      });
      const data = await res.json();
      setMessages([
        ...updated,
        {
          role: "assistant",
          content: data.reply || data.message || `Error ${res.status}. Please try again.`,
        },
      ]);
    } catch (err) {
      console.error("Chat request failed:", err);
      setMessages([...updated, { role: "assistant", content: "Network error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-5 right-5 z-[1000] flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-library-gold bg-library-panel text-library-gold shadow-library-medium transition hover:scale-105 hover:bg-library-panel-soft"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z" />
          </svg>
        )}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-5 z-[1000] flex h-[480px] max-h-[calc(100vh-8rem)] w-[min(360px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-library-gold/40 bg-library-paper font-body shadow-library-strong">
          {/* Header */}
          <div className="flex items-center gap-3 bg-library-panel px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-library-gold/60 bg-library-panel-soft text-library-gold">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z" />
                <path d="M4 19a2 2 0 0 1 2-2h13" />
              </svg>
            </div>
            <div className="font-display text-xl font-semibold leading-none text-library-gold-soft">
              Library Assistant
            </div>
            <span className="ml-auto rounded-full bg-library-gold px-2.5 py-0.5 text-[11px] font-bold text-library-ink">
              {role === "admin" ? "Admin" : "Student"}
            </span>
          </div>

          {/* Messages */}
          <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-library-paper-strong p-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "max-w-[85%] self-end whitespace-pre-wrap rounded-2xl rounded-br-sm bg-library-panel px-3.5 py-2 text-sm leading-relaxed text-library-paper shadow-library-chip"
                    : "max-w-[85%] self-start whitespace-pre-wrap rounded-2xl rounded-bl-sm bg-library-paper-deep px-3.5 py-2 text-sm leading-relaxed text-library-ink"
                }
              >
                {m.content}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-1.5 self-start rounded-2xl rounded-bl-sm bg-library-paper-deep px-4 py-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-library-gold-deep" />
                <span className="h-2 w-2 animate-pulse rounded-full bg-library-gold-deep [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-pulse rounded-full bg-library-gold-deep [animation-delay:300ms]" />
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestion chips (only before the first question) */}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-1.5 bg-library-paper-strong px-3 pb-3">
              {SUGGESTIONS[role]?.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="cursor-pointer rounded-full border border-library-gold-deep/50 bg-library-paper px-3 py-1 text-xs font-medium text-library-panel transition hover:bg-library-gold-soft"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input row */}
          <div className="flex gap-2 border-t border-library-gold/30 bg-library-paper p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask the librarian..."
              maxLength={500}
              className="min-w-0 flex-1 rounded-lg border border-library-paper-deep bg-white/70 px-3 py-2 text-sm text-library-ink placeholder:text-library-ink/45 focus:border-library-gold focus:outline-none focus:ring-2 focus:ring-library-gold/30"
            />
            <button
              onClick={() => send()}
              disabled={loading}
              className="cursor-pointer rounded-lg bg-library-gold px-4 text-sm font-bold text-library-ink transition hover:bg-library-gold-deep disabled:cursor-not-allowed disabled:opacity-60"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}