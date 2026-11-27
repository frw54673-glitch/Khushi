import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

// Botpress: set VITE_BOTPRESS_CONFIG_URL to the second script URL from your Botpress
// "Share → Embed" code (…/config.js or …/your-bot.js). When it is set, the real Botpress
// webchat loads and this built-in desk is hidden.
const BOTPRESS_INJECT = "https://cdn.botpress.cloud/webchat/v3.3/inject.js";
const botpressConfig = import.meta.env["VITE_BOTPRESS_CONFIG_URL"] as string | undefined;

type Msg = { from: "bot" | "me"; text: string };

const OFFICIAL = "the official JECRC University website (jecrcuniversity.edu.in)";
const answers: { keys: string[]; reply: string }[] = [
  { keys: ["admission", "apply", "eligib"], reply: `For admissions and eligibility, please check ${OFFICIAL} or contact the admissions office directly.` },
  { keys: ["fee", "scholar"], reply: `Fee structures and scholarships change every year — the accounts office or ${OFFICIAL} has the current details.` },
  { keys: ["exam", "result", "timetable", "date sheet"], reply: "Exam schedules and results are shared on the university student portal and by your department. Ask your class coordinator if you can't find them." },
  { keys: ["bba", "course", "subject", "syllabus"], reply: "I'm in the first semester of BBA. The syllabus is available from the department — see my Education page for what I'm studying." },
  { keys: ["contact", "email", "reach", "phone"], reply: "You can reach me through the Contact page — the form opens your email app with the message ready." },
  { keys: ["resume", "cv"], reply: "You can download my résumé from the Career page or the Résumé button in the top bar." },
  { keys: ["hi", "hello", "hey", "namaste"], reply: "Hello! Ask me about admissions, fees, exams, the BBA course, or how to contact me." },
];
function replyFor(q: string) {
  const s = q.toLowerCase();
  return answers.find((a) => a.keys.some((k) => s.includes(k)))?.reply
    ?? `I'm a small help desk and don't know that one. For official answers please visit ${OFFICIAL}.`;
}

export function HelpDesk() {
  const [botpressLoaded, setBotpressLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi! I'm the college help desk. What would you like to know?" }]);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!botpressConfig) return;
    const a = document.createElement("script");
    a.src = BOTPRESS_INJECT;
    a.onload = () => {
      const b = document.createElement("script");
      b.src = botpressConfig;
      b.defer = true;
      document.body.appendChild(b);
      setBotpressLoaded(true);
    };
    document.body.appendChild(a);
  }, []);

  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs]);

  if (botpressLoaded) return null;

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "me", text }, { from: "bot", text: replyFor(text) }]);
    setInput("");
  };

  return (
    <div className="fixed right-5 bottom-5 z-50">
      {open && (
        <div role="dialog" aria-label="College help desk" className="rise mb-3 flex h-[28rem] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div>
              <p className="font-display text-lg leading-none">Help desk</p>
              <p className="mt-1 text-xs text-primary-foreground/60">JECRC University · student guide</p>
            </div>
            <button aria-label="Close help desk" onClick={() => setOpen(false)}><X className="size-5" /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {msgs.map((m, i) => (
              <p key={i} className={m.from === "me" ? "ml-auto w-fit max-w-[85%] rounded-lg rounded-br-sm bg-primary px-3 py-2 text-primary-foreground" : "w-fit max-w-[85%] rounded-lg rounded-bl-sm bg-secondary px-3 py-2 text-secondary-foreground"}>{m.text}</p>
            ))}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2">
                {["Admissions", "Fees", "Exams", "Contact"].map((q) => (
                  <button key={q} onClick={() => send(q)} className="rounded-full border border-border px-3 py-1 text-xs text-primary hover:bg-secondary">{q}</button>
                ))}
              </div>
            )}
            <div ref={end} />
          </div>
          <form className="flex gap-2 border-t border-border p-3" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <input aria-label="Your question" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a question…" className="min-w-0 flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm outline-hidden focus:border-ring" />
            <button type="submit" aria-label="Send" className="rounded-md bg-primary px-3 text-primary-foreground"><Send className="size-4" /></button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label="Open help desk" className="ml-auto flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5">
        <MessageCircle className="size-4" /> Help desk
      </button>
    </div>
  );
}
