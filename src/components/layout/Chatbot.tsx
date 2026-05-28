// import { useEffect, useRef, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Bot, MessageSquare, Send, Sparkles, X } from "lucide-react";

// type Msg = { id: string; role: "user" | "bot"; text: string };

// const QUICK = [
//   "What services do you provide?",
//   "How can I contact you?",
//   "Pricing information",
//   "Automation services",
//   "Web development services",
//   "AI integrations",
//   "Portfolio showcase",
// ];

// function reply(input: string): string {
//   const q = input.toLowerCase();
//   if (q.includes("service"))
//     return "We build AI growth systems for gyms: lead capture, automated SMS follow-ups, retention engines, custom dashboards, and full SaaS platforms.";
//   if (q.includes("contact") || q.includes("reach") || q.includes("email"))
//     return "Easiest way: book a free 30-minute audit on the Contact page. Or email hello@gymos.agency — we reply within 24 hours.";
//   if (q.includes("pric") || q.includes("cost") || q.includes("how much"))
//     return "Projects start at $4,500 for a single automation and scale to $25k+ for full SaaS builds. The free audit gives you an exact quote.";
//   if (q.includes("automat"))
//     return "Lead qualification, 2-way SMS, churn alerts, booking flows, reporting — wired into your existing CRM and calendar. Typical setup is 14 days.";
//   if (q.includes("web") || q.includes("develop") || q.includes("site"))
//     return "We design and ship fast, on-brand sites and dashboards in React + TypeScript + Tailwind. Lighthouse 95+ across the board.";
//   if (q.includes("ai") || q.includes("integration") || q.includes("openai"))
//     return "We integrate OpenAI, Anthropic, and custom LLM workflows — from lead scoring to generative audit reports. Always with guardrails.";
//   if (q.includes("portfolio") || q.includes("work") || q.includes("case"))
//     return "Check the Portfolio page for selected work — Iron Forge, Studio L, Combat Athletic and more. Real numbers, no vanity metrics.";
//   if (q.includes("hello") || q.includes("hi") || q.includes("hey"))
//     return "Hey 👋 I'm the GymOS assistant. Ask me anything about our services, pricing, or process.";
//   return "Great question — for anything specific, book a free audit on the Contact page and we'll dig in. Meanwhile, try one of the quick prompts below.";
// }

// export function Chatbot() {
//   const [open, setOpen] = useState(false);
//   const [input, setInput] = useState("");
//   const [typing, setTyping] = useState(false);
//   const [messages, setMessages] = useState<Msg[]>([
//     {
//       id: "init",
//       role: "bot",
//       text: "Hi! I'm the GymOS assistant. How can I help you today?",
//     },
//   ]);
//   const scrollRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
//   }, [messages, typing, open]);

//   const send = (text: string) => {
//     const trimmed = text.trim();
//     if (!trimmed) return;
//     const userMsg: Msg = { id: crypto.randomUUID(), role: "user", text: trimmed };
//     setMessages((m) => [...m, userMsg]);
//     setInput("");
//     setTyping(true);
//     window.setTimeout(() => {
//       setMessages((m) => [
//         ...m,
//         { id: crypto.randomUUID(), role: "bot", text: reply(trimmed) },
//       ]);
//       setTyping(false);
//     }, 750 + Math.random() * 500);
//   };

//   return (
//     <>
//       <motion.button
//         initial={{ scale: 0, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         transition={{ delay: 0.6, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
//         whileHover={{ scale: 1.05 }}
//         whileTap={{ scale: 0.95 }}
//         onClick={() => setOpen((v) => !v)}
//         aria-label={open ? "Close chat" : "Open chat"}
//         className="fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-dark)] shadow-[0_8px_32px_rgba(182,255,77,0.35)] hover:shadow-[0_8px_40px_rgba(182,255,77,0.55)] transition-shadow"
//       >
//         <AnimatePresence mode="wait" initial={false}>
//           {open ? (
//             <motion.span
//               key="x"
//               initial={{ rotate: -90, opacity: 0 }}
//               animate={{ rotate: 0, opacity: 1 }}
//               exit={{ rotate: 90, opacity: 0 }}
//               transition={{ duration: 0.2 }}
//             >
//               <X className="h-5 w-5" strokeWidth={2.5} />
//             </motion.span>
//           ) : (
//             <motion.span
//               key="msg"
//               initial={{ rotate: 90, opacity: 0 }}
//               animate={{ rotate: 0, opacity: 1 }}
//               exit={{ rotate: -90, opacity: 0 }}
//               transition={{ duration: 0.2 }}
//             >
//               <MessageSquare className="h-5 w-5" strokeWidth={2.5} />
//             </motion.span>
//           )}
//         </AnimatePresence>
//       </motion.button>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: 24, scale: 0.96 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 16, scale: 0.96 }}
//             transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
//             className="fixed bottom-24 right-5 z-[60] w-[calc(100vw-2.5rem)] sm:w-[380px] h-[560px] max-h-[calc(100vh-7rem)] rounded-2xl overflow-hidden border border-[var(--border)] bg-[rgba(15,15,20,0.95)] backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex flex-col"
//           >
//             <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)] bg-[rgba(11,11,15,0.6)]">
//               <span className="relative grid h-9 w-9 place-items-center rounded-full bg-[var(--accent-glow)] text-[var(--accent)]">
//                 <Bot className="h-4 w-4" />
//                 <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg-primary)]" />
//               </span>
//               <div className="flex-1 min-w-0">
//                 <div className="text-[13px] font-semibold text-[var(--text-primary)]">
//                   GymOS Assistant
//                 </div>
//                 <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1">
//                   <Sparkles className="h-3 w-3" /> AI · usually replies instantly
//                 </div>
//               </div>
//             </div>

//             <div
//               ref={scrollRef}
//               className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth"
//             >
//               {messages.map((m) => (
//                 <motion.div
//                   key={m.id}
//                   initial={{ opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.25 }}
//                   className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
//                 >
//                   <div
//                     className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
//                       m.role === "user"
//                         ? "bg-[var(--accent)] text-[var(--accent-dark)] rounded-br-sm"
//                         : "bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-primary)] rounded-bl-sm"
//                     }`}
//                   >
//                     {m.text}
//                   </div>
//                 </motion.div>
//               ))}
//               {typing && (
//                 <motion.div
//                   initial={{ opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="flex justify-start"
//                 >
//                   <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
//                     {[0, 1, 2].map((i) => (
//                       <motion.span
//                         key={i}
//                         className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]"
//                         animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
//                         transition={{
//                           duration: 1,
//                           repeat: Infinity,
//                           delay: i * 0.15,
//                           ease: "easeInOut",
//                         }}
//                       />
//                     ))}
//                   </div>
//                 </motion.div>
//               )}
//             </div>

//             {messages.length <= 2 && (
//               <div className="px-4 pb-2 flex flex-wrap gap-1.5">
//                 {QUICK.slice(0, 4).map((q) => (
//                   <button
//                     key={q}
//                     onClick={() => send(q)}
//                     className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1 text-[11.5px] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
//                   >
//                     {q}
//                   </button>
//                 ))}
//               </div>
//             )}

//             <form
//               onSubmit={(e) => {
//                 e.preventDefault();
//                 send(input);
//               }}
//               className="flex items-center gap-2 border-t border-[var(--border)] bg-[rgba(11,11,15,0.6)] px-3 py-3"
//             >
//               <input
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 placeholder="Ask anything…"
//                 className="flex-1 bg-transparent text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none px-2 py-1.5"
//                 maxLength={300}
//               />
//               <button
//                 type="submit"
//                 disabled={!input.trim()}
//                 aria-label="Send"
//                 className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--accent)] text-[var(--accent-dark)] disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.05] transition-transform"
//               >
//                 <Send className="h-4 w-4" strokeWidth={2.5} />
//               </button>
//             </form>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, MessageSquare, Send, Sparkles, X, Zap } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Msg = {
  id: string;
  role: "user" | "bot";
  text: string;
  pricingCard?: PricingTier[];
  cardNote?: string;
};

type PricingTier = { name: string; price: string };

// ─── Quick Prompts ────────────────────────────────────────────────────────────

const QUICK_PROMPTS = [
  "What services do you offer?",
  "How much does it cost?",
  "How long does setup take?",
  "Do I own the system after?",
  "What's included in the free audit?",
];

// ─── Reply Engine ─────────────────────────────────────────────────────────────

type Reply = { text: string; pricingCard?: PricingTier[]; cardNote?: string };

function getReply(input: string): Reply {
  const q = input.toLowerCase();

  // Pricing — highest priority, check first
  if (
    q.includes("price") || q.includes("cost") || q.includes("how much") ||
    q.includes("pricing") || q.includes("pay") || q.includes("fee") ||
    q.includes("charge") || q.includes("budget") || q.includes("afford") ||
    q.includes("expensive") || q.includes("cheap") || q.includes("invest")
  ) {
    return {
      text: "Here's a breakdown of VELORA's three systems:",
      pricingCard: [
        { name: "AI Automation System", price: "From $2,500" },
        { name: "Website + AI Conversion System", price: "From $4,500" },
        { name: "Full Gym Growth Infrastructure", price: "From $7,500" },
      ],
      cardNote:
        "Every project starts with a free audit — that's where we give you an exact quote based on your gym's specific situation. No surprises, no hidden fees.",
    };
  }

  // Services overview
  if (
    q.includes("service") || q.includes("what do you") ||
    q.includes("what does velora") || q.includes("offer") ||
    q.includes("build") || q.includes("help with") || q.includes("provide")
  ) {
    return {
      text:
        "VELORA builds three types of systems for gyms:\n\n→ AI Automation System — for gyms with a website that need automated lead follow-up, CRM, WhatsApp, and booking workflows.\n\n→ Website + AI Conversion System — a full redesign plus the complete automation layer.\n\n→ Full Gym Growth Infrastructure — everything from zero: website, CRM, AI chatbot, automations, retention engine, and dashboard.\n\nEvery build starts with a free growth audit.",
    };
  }

  // WhatsApp / SMS
  if (
    q.includes("whatsapp") || q.includes("sms") || q.includes("text message") ||
    q.includes("messaging") || q.includes("follow up") || q.includes("follow-up")
  ) {
    return {
      text:
        "Yes — WhatsApp automation is a core part of what we build.\n\nWhen a lead comes in, the system sends a personalised WhatsApp message within 90 seconds. If they don't respond, automated follow-up sequences fire over the next 14 days — all without any manual work from your team.",
    };
  }

  // AI Chatbot
  if (q.includes("chatbot") || q.includes("ai chat") || q.includes("chat bot") || q.includes("bot")) {
    return {
      text:
        "We build AI chatbots that work as sales assistants — not just FAQ bots.\n\nThey qualify leads, recommend the right service, collect contact info, and book appointments. Deployable on your website, Instagram DMs, and WhatsApp. Powered by OpenAI and connected to your CRM automatically.",
    };
  }

  // CRM / Pipeline
  if (
    q.includes("crm") || q.includes("pipeline") ||
    q.includes("track leads") || q.includes("lead management") ||
    q.includes("spreadsheet")
  ) {
    return {
      text:
        "Every VELORA build includes a full CRM setup.\n\nLeads are automatically captured, scored, and moved through your pipeline based on their actions — no manual data entry, no spreadsheets. You get a live dashboard showing exactly where every prospect is and what the system is doing next.",
    };
  }

  // Retention / Churn
  if (
    q.includes("retent") || q.includes("churn") ||
    q.includes("member leaving") || q.includes("cancel") ||
    q.includes("keep members") || q.includes("losing members")
  ) {
    return {
      text:
        "Our retention engine monitors every member's attendance patterns.\n\nWhen someone starts missing sessions or shows signs of disengaging, the system flags them and fires an automated check-in message — typically 3 weeks before they would have cancelled. This alone recovers significant monthly revenue, passively.",
    };
  }

  // Free Audit
  if (
    q.includes("audit") || q.includes("free call") ||
    q.includes("consultation") || q.includes("book a call") ||
    q.includes("discovery")
  ) {
    return {
      text:
        "The free growth audit is a 30-minute strategy call.\n\nWe map your current lead flow, identify your three biggest revenue leaks, and show you exactly what we'd build to fix them. No pitch. No obligation. Just clarity on what your gym actually needs.\n\nYou can book directly on the Contact page.",
    };
  }

  // Timeline / Setup duration
  if (
    q.includes("how long") || q.includes("timeline") ||
    q.includes("how fast") || q.includes("days") ||
    q.includes("weeks") || q.includes("delivery") ||
    q.includes("setup time") || q.includes("how quick")
  ) {
    return {
      text:
        "Standard implementation is 14 days from agreement to launch.\n\nThat covers configuration, integration, testing, and going live. More complex builds — multi-location gyms or custom dashboards — may run 21–30 days. We give you a clear timeline upfront and stick to it.",
    };
  }

  // Ownership / Contracts
  if (
    q.includes("own") || q.includes("ownership") ||
    q.includes("lock in") || q.includes("contract") ||
    q.includes("my account") || q.includes("keep the system") ||
    q.includes("cancel anytime")
  ) {
    return {
      text:
        "You own everything. All systems are built on your own accounts — your CRM, your WhatsApp Business number, your automation workflows.\n\nNo long-term contracts either. After the build phase, everything is month-to-month. If you want to run it independently, you can. We're also available for ongoing optimization if you want it.",
    };
  }

  // Client types / Industries
  if (
    q.includes("only gym") || q.includes("clinic") ||
    q.includes("studio") || q.includes("who do you work") ||
    q.includes("industries") || q.includes("type of business") ||
    q.includes("crossfit") || q.includes("mma") || q.includes("boxing") ||
    q.includes("pilates") || q.includes("yoga")
  ) {
    return {
      text:
        "Gyms are VELORA's primary focus — CrossFit boxes, MMA gyms, boxing gyms, boutique fitness studios, pilates and yoga studios, and performance training facilities.\n\nWe also work with SaaS startups, coaches, local service businesses, and e-commerce brands that need the same kind of connected AI infrastructure.",
    };
  }

  // Tech stack
  if (
    q.includes("tech") || q.includes("technology") ||
    q.includes("stack") || q.includes("built with") ||
    q.includes("react") || q.includes("n8n") ||
    q.includes("openai") || q.includes("tools used")
  ) {
    return {
      text:
        "VELORA's tech stack:\n\n→ Frontend: React, Next.js, Tailwind CSS, TypeScript\n→ Backend: Node.js, Express, MongoDB, Supabase\n→ Automation: n8n, Make.com\n→ AI: OpenAI APIs, custom LLM workflows\n→ Messaging: Twilio, WhatsApp Business API, Gmail API\n\nEverything is integrated — not a patchwork of disconnected tools.",
    };
  }

  // Analytics / Reporting / Dashboard
  if (
    q.includes("report") || q.includes("analytics") ||
    q.includes("dashboard") || q.includes("metrics") ||
    q.includes("data") || q.includes("numbers") || q.includes("results")
  ) {
    return {
      text:
        "Every VELORA system includes a live analytics dashboard.\n\nYou see lead conversion rate, member count, retention score, booking volume, and revenue impact — updated in real time. Monthly performance reports are also automated and delivered to you without any manual work.",
    };
  }

  // Website / Redesign
  if (
    q.includes("website") || q.includes("site") || q.includes("redesign") ||
    q.includes("web design") || q.includes("landing page") ||
    q.includes("outdated site") || q.includes("new website")
  ) {
    return {
      text:
        "VELORA builds premium, conversion-focused websites — not brochure sites.\n\nEvery website includes mobile-first design, fast loading (Lighthouse 95+), AI chatbot integration, lead capture forms, CRM connection, and automated follow-up wired in from day one. The goal is always more booked trials and more members, not just a better-looking page.",
    };
  }

  // Portfolio / Case studies
  if (
    q.includes("portfolio") || q.includes("case study") ||
    q.includes("past work") || q.includes("example") ||
    q.includes("show me your work") || q.includes("proof")
  ) {
    return {
      text:
        "The Portfolio page has selected case studies — real gyms with real before/after results. Iron Forge, Studio L, Combat Athletic, and others. You'll see actual conversion rates, lead increases, and retention improvements.\n\nNo vanity metrics — just the numbers that matter for a gym business.",
    };
  }

  // Contact / Email
  if (
    q.includes("contact") || q.includes("email") ||
    q.includes("reach") || q.includes("get in touch") ||
    q.includes("speak to") || q.includes("talk to someone")
  ) {
    return {
      text:
        "Best way to reach us:\n\n→ Book a free audit on the Contact page — fastest route.\n→ Email: hello@velora.agency — we reply within 24 hours.\n\nThe audit call is always the right first step — you'll leave with specific answers for your gym, not a generic quote.",
    };
  }

  // Booking automation
  if (
    q.includes("booking") || q.includes("appointment") ||
    q.includes("schedule") || q.includes("calendar") ||
    q.includes("trial booking") || q.includes("book trial")
  ) {
    return {
      text:
        "VELORA's booking automation connects directly to your existing gym scheduling software.\n\nQualified leads are nudged into booking a trial session automatically — no manual outreach required. Once booked, confirmation and reminder messages fire automatically via SMS and WhatsApp. No-shows trigger a re-engagement sequence.",
    };
  }

  // Greeting
  if (
    q.includes("hello") || q.includes("hi") || q.includes("hey") ||
    q.includes("good morning") || q.includes("good afternoon") ||
    q.includes("start") || q === "?"
  ) {
    return {
      text:
        "Hey 👋 I'm the VELORA assistant. I can help you understand our services, pricing, timelines, or anything about how we build AI growth systems for gyms.\n\nWhat's your gym's biggest challenge right now?",
    };
  }

  // Default / fallback
  return {
    text:
      "Good question — for anything specific to your gym's situation, the free 30-minute audit is the fastest way to get a real answer. We'll map your exact setup and show you what the fix looks like.\n\nYou can book on the Contact page, or try one of the quick questions below.",
  };
}

// ─── Chatbot Component ────────────────────────────────────────────────────────

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [quickShown, setQuickShown] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: "init",
      role: "bot",
      text: "Hey 👋 I'm the VELORA assistant. Ask me anything about our services, pricing, or how we grow gyms with AI.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Msg = { id: crypto.randomUUID(), role: "user", text: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setQuickShown(true); // hide quick prompts after first use

    window.setTimeout(() => {
      const { text: replyText, pricingCard, cardNote } = getReply(trimmed);
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "bot",
          text: replyText,
          pricingCard,
          cardNote,
        },
      ]);
      setTyping(false);
    }, 700 + Math.random() * 500);
  };

  const msgCount = messages.length;
  const showQuicks = !quickShown && msgCount <= 1;

  return (
    <>
      {/* FAB */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open VELORA chat"}
        className="fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-dark)] shadow-[0_8px_32px_rgba(182,255,77,0.3)] hover:shadow-[0_8px_44px_rgba(182,255,77,0.5)] transition-shadow"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X className="h-5 w-5" strokeWidth={2.5} />
            </motion.span>
          ) : (
            <motion.span
              key="msg"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <MessageSquare className="h-5 w-5" strokeWidth={2.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-5 z-[60] w-[calc(100vw-2.5rem)] sm:w-[380px] h-[560px] max-h-[calc(100dvh-7rem)] rounded-2xl overflow-hidden border border-[var(--border)] bg-[rgba(13,13,18,0.97)] backdrop-blur-2xl shadow-[0_24px_72px_rgba(0,0,0,0.65)] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)] bg-[rgba(11,11,15,0.6)] flex-shrink-0">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-[var(--accent-glow)] border border-[rgba(182,255,77,0.2)]">
                <Bot className="h-4 w-4 text-[var(--accent)]" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg-primary)] animate-pulse" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-semibold tracking-[0.01em] text-[var(--text-primary)]">
                  VELORA Assistant
                </div>
                <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1 mt-0.5">
                  <Zap className="h-3 w-3 text-[var(--accent)]" />
                  AI · replies instantly
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="grid h-8 w-8 place-items-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[rgba(255,255,255,0.06)] transition-colors"
              >
                <X className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth"
              style={{ scrollbarWidth: "thin", scrollbarColor: "var(--border) transparent" }}
            >
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-line ${
                      m.role === "user"
                        ? "bg-[var(--accent)] text-[var(--accent-dark)] font-medium rounded-br-sm"
                        : "bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-primary)] rounded-bl-sm"
                    }`}
                  >
                    {m.text}

                    {/* Pricing Card */}
                    {m.pricingCard && (
                      <div className="mt-3 rounded-xl border border-[rgba(182,255,77,0.18)] bg-[rgba(182,255,77,0.06)] p-3 text-[12.5px]">
                        {m.pricingCard.map((tier) => (
                          <div
                            key={tier.name}
                            className="flex items-center justify-between py-1.5 border-b border-[rgba(255,255,255,0.05)] last:border-0"
                          >
                            <span className="text-[var(--text-primary)] font-medium">{tier.name}</span>
                            <span className="text-[var(--accent)] font-semibold ml-3 shrink-0">{tier.price}</span>
                          </div>
                        ))}
                        {m.cardNote && (
                          <p className="mt-2.5 text-[12px] text-[var(--text-secondary)] leading-snug border-t border-[rgba(255,255,255,0.05)] pt-2">
                            {m.cardNote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]"
                        animate={{ opacity: [0.35, 1, 0.35], y: [0, -3, 0] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick prompts */}
            <AnimatePresence>
              {showQuicks && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="px-4 pt-2 pb-2 flex flex-wrap gap-1.5 border-t border-[var(--border)] bg-[rgba(11,11,15,0.4)] overflow-hidden"
                >
                  <span className="w-full text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    Quick questions
                  </span>
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      onClick={() => { setQuickShown(true); send(q); }}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1 text-[11.5px] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[rgba(182,255,77,0.4)] hover:bg-[rgba(182,255,77,0.05)] transition-colors cursor-pointer font-[inherit]"
                    >
                      {q}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex items-center gap-2 border-t border-[var(--border)] bg-[rgba(11,11,15,0.6)] px-3 py-3 flex-shrink-0"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about VELORA…"
                maxLength={300}
                className="flex-1 bg-[var(--bg-secondary)] border border-[var(--border)] focus:border-[var(--border-hover)] rounded-xl px-3 py-2 text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors font-[inherit]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--accent)] text-[var(--accent-dark)] disabled:opacity-35 disabled:cursor-not-allowed hover:scale-[1.06] active:scale-95 transition-transform flex-shrink-0"
              >
                <Send className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}