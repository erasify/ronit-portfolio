import { useState } from "react";
import { waLink } from "../siteConfig";

// Simple decision-tree script. Each node has a bot line and a set of
// quick-reply options. An option either points to another node id or,
// for anything the script can't answer, hands off to WhatsApp with a
// pre-filled message summarizing what the visitor was asking about.
const SCRIPT = {
  start: {
    bot: "Hey — I'm Ronit's assistant. What would you like to know?",
    options: [
      { label: "What roles are you looking for?", next: "roles" },
      { label: "What's your tech stack?", next: "stack" },
      { label: "Are you available for freelance?", next: "freelance" },
      { label: "Can I see the resume?", next: "resume" },
    ],
  },
  roles: {
    bot: "Ronit's looking for ML/data engineering, full-stack development, or product analytics roles — remote or on-site, full-time or internship.",
    options: [
      { label: "Talk to Ronit directly", whatsapp: "Hi Ronit, I saw your portfolio and wanted to talk about a role." },
      { label: "Ask something else", next: "start" },
    ],
  },
  stack: {
    bot: "Python (pandas, scikit-learn), SQL, React.js, Node.js, Flask, MySQL/MongoDB — plus machine learning, computer vision, and ETL pipeline work.",
    options: [
      { label: "See project examples", scroll: "#projects" },
      { label: "Talk to Ronit directly", whatsapp: "Hi Ronit, I checked out your tech stack and wanted to chat." },
      { label: "Ask something else", next: "start" },
    ],
  },
  freelance: {
    bot: "Yes — open to freelance and short-term project work alongside full-time roles.",
    options: [
      { label: "Talk to Ronit directly", whatsapp: "Hi Ronit, I have a freelance project I'd like to discuss." },
      { label: "Ask something else", next: "start" },
    ],
  },
  resume: {
    bot: "You can grab the resume PDF here, or I can connect you with Ronit directly for the latest version.",
    options: [
      { label: "Talk to Ronit directly", whatsapp: "Hi Ronit, could you send me your latest resume?" },
      { label: "Ask something else", next: "start" },
    ],
  },
};

export default function WhatsAppBot() {
  const [open, setOpen] = useState(false);
  const [nodeId, setNodeId] = useState("start");
  const [history, setHistory] = useState([{ from: "bot", text: SCRIPT.start.bot }]);

  const node = SCRIPT[nodeId];

  function handleOption(option) {
    setHistory((h) => [...h, { from: "user", text: option.label }]);

    if (option.whatsapp) {
      window.open(waLink(option.whatsapp), "_blank", "noreferrer");
      setHistory((h) => [
        ...h,
        { from: "bot", text: "Opening WhatsApp for you now →" },
      ]);
      return;
    }

    if (option.scroll) {
      document.querySelector(option.scroll)?.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
      return;
    }

    const next = SCRIPT[option.next];
    setNodeId(option.next);
    setHistory((h) => [...h, { from: "bot", text: next.bot }]);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 font-mono">
      {open && (
        <div className="mb-3 w-[300px] sm:w-[340px] max-h-[70vh] flex flex-col rounded-lg border border-paper-line bg-paper shadow-xl overflow-hidden dark:border-paper/15 dark:bg-[#232C3B]">
          <div className="flex items-center justify-between px-4 py-3 bg-ink text-paper">
            <span className="text-xs">ronit — quick answers</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-paper/60 hover:text-paper"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 text-xs">
            {history.map((m, i) => (
              <div
                key={i}
                className={
                  m.from === "bot"
                    ? "text-ink-soft bg-ink/[0.04] rounded-md px-3 py-2 max-w-[85%] dark:text-paper/70 dark:bg-white/[0.06]"
                    : "text-paper bg-data rounded-md px-3 py-2 max-w-[85%] ml-auto"
                }
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="border-t border-paper-line p-3 flex flex-wrap gap-2 dark:border-paper/15">
            {node.options.map((opt) => (
              <button
                key={opt.label}
                onClick={() => handleOption(opt)}
                className="text-[11px] border border-paper-line rounded-full px-3 py-1.5 text-ink-soft hover:border-data hover:text-data transition-colors dark:border-paper/20 dark:text-paper/70"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:brightness-95 transition"
      >
        {open ? (
          <span className="text-xl leading-none">✕</span>
        ) : (
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.9 9.9 0 0 0 4.76 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.02c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.1.11-1.78-.11-.41-.13-.94-.3-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.19-1.16-1.54-1.16-2.94s.72-2.08.98-2.36c.24-.28.54-.35.72-.35.18 0 .36 0 .52.01.17.01.39-.06.61.47.24.57.81 1.97.88 2.11.07.14.12.3.02.49-.1.19-.14.3-.28.47-.14.16-.3.36-.42.49-.14.14-.29.29-.13.57.17.28.75 1.24 1.62 2.01 1.12.99 2.06 1.3 2.34 1.44.28.14.44.12.6-.07.17-.19.72-.83.91-1.12.19-.28.38-.23.63-.14.26.09 1.65.78 1.93.92.28.14.47.21.53.33.08.14.08.75-.16 1.42Z" />
          </svg>
        )}
      </button>
    </div>
  );
}