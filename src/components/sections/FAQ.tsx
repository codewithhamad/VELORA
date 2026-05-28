// import { useState } from "react";
// import { ChevronDown } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { SectionHeader } from "@/components/ui/SectionHeader";
// import { FadeInUp } from "@/components/motion/FadeInUp";

// const items = [
//   {
//     q: "Do you only work with gyms?",
//     a: "Yes — exclusively independent gym owners in the USA. CrossFit, MMA, boxing, boutique, pilates, and performance facilities. We say no to everyone else, including chains.",
//   },
//   {
//     q: "How fast do I see results?",
//     a: "Lead response and booking automation goes live within 14 days. Most clients see their first measurable revenue lift in 30–45 days. Average full ROI in 67 days.",
//   },
//   {
//     q: "Will this replace my front desk?",
//     a: "No — it amplifies them. Your team stops chasing cold leads and spends time on the members who walk through the door. Conversions go up, hours go down.",
//   },
//   {
//     q: "Do I own the system after the engagement?",
//     a: "Yes. Every workflow, every account, every conversation history is yours. We don't lock you in — that's why we don't have a single client churn over 18 months.",
//   },
//   {
//     q: "What if I already use a CRM or gym software?",
//     a: "We integrate with whatever you use — Mindbody, Wodify, ABC, GymMaster, Zen Planner, or any standard CRM. The system layers on top, never replaces.",
//   },
//   {
//     q: "How is pricing structured?",
//     a: "Monthly retainer with no long-term contract. The growth audit is free and tells you exactly what we'd build, what it'd cost, and the projected return — no obligation.",
//   },
// ];

// export function FAQ() {
//   const [open, setOpen] = useState<number | null>(0);
//   return (
//     <section className="section-pad bg-[var(--bg-secondary)]">
//       <div className="container-wide">
//         <SectionHeader
//           eyebrow="Common questions"
//           title="Straight answers."
//           description="No fine print, no over-promising. Here's exactly how we operate."
//         />
//         <FadeInUp delay={0.1} className="mt-14 max-w-[760px] mx-auto flex flex-col gap-3">
//           {items.map((item, i) => {
//             const isOpen = open === i;
//             return (
//               <div
//                 key={item.q}
//                 className="card-base rounded-xl overflow-hidden"
//               >
//                 <button
//                   onClick={() => setOpen(isOpen ? null : i)}
//                   className="w-full flex items-center justify-between gap-6 p-5 md:p-6 text-left"
//                 >
//                   <span className="font-[var(--font-display)] font-bold text-[16px] md:text-[18px] text-[var(--text-primary)]">
//                     {item.q}
//                   </span>
//                   <motion.span
//                     animate={{ rotate: isOpen ? 180 : 0 }}
//                     transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
//                     className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-[var(--border)] text-[var(--text-secondary)]"
//                   >
//                     <ChevronDown className="h-4 w-4" />
//                   </motion.span>
//                 </button>
//                 <AnimatePresence initial={false}>
//                   {isOpen && (
//                     <motion.div
//                       initial={{ height: 0, opacity: 0 }}
//                       animate={{ height: "auto", opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
//                       className="overflow-hidden"
//                     >
//                       <div className="px-5 md:px-6 pb-6 text-[15px] text-[var(--text-secondary)] leading-relaxed">
//                         {item.a}
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             );
//           })}
//         </FadeInUp>
//       </div>
//     </section>
//   );
// }
// src/components/sections/FAQ.tsx
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/motion/FadeInUp";

/* ─── Data ───────────────────────────────────────────────────────────────── */

const items = [
  {
    q: "Do you only work with gyms?",
    a: "Yes — exclusively independent gym owners in the USA. CrossFit, MMA, boxing, boutique, pilates, and performance facilities. We say no to everyone else, including chains.",
  },
  {
    q: "How fast do I see results?",
    a: "Lead response and booking automation goes live within 14 days. Most clients see their first measurable revenue lift in 30–45 days. Average full ROI in 67 days.",
  },
  {
    q: "Will this replace my front desk?",
    a: "No — it amplifies them. Your team stops chasing cold leads and spends time on the members who walk through the door. Conversions go up, hours go down.",
  },
  {
    q: "Do I own the system after the engagement?",
    a: "Yes. Every workflow, every account, every conversation history is yours. We don't lock you in — that's why we don't have a single client churn over 18 months.",
  },
  {
    q: "What if I already use a CRM or gym software?",
    a: "We integrate with whatever you use — Mindbody, Wodify, ABC, GymMaster, Zen Planner, or any standard CRM. The system layers on top, never replaces.",
  },
  {
    q: "How is pricing structured?",
    a: "Monthly retainer with no long-term contract. The growth audit is free and tells you exactly what we'd build, what it'd cost, and the projected return — no obligation.",
  },
];

/* ─── Component ──────────────────────────────────────────────────────────── */

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      className="section-pad"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="container-wide">
        <SectionHeader
          eyebrow="Common questions"
          title="Straight answers."
          description="No fine print, no over-promising. Here's exactly how we operate."
        />

        <FadeInUp
          delay={0.1}
          style={{
            marginTop: "3.5rem",
            maxWidth: "760px",
            marginInline: "auto",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <FAQItem
                key={item.q}
                item={item}
                isOpen={isOpen}
                onToggle={() => setOpen(isOpen ? null : i)}
              />
            );
          })}
        </FadeInUp>
      </div>
    </section>
  );
}

/* ─── FAQ Item ───────────────────────────────────────────────────────────── */

interface FAQItemProps {
  item: { q: string; a: string };
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ item, isOpen, onToggle }: FAQItemProps) {
  return (
    <motion.div
      animate={{
        borderColor: isOpen ? "rgba(79,142,255,0.25)" : "var(--border)",
      }}
      transition={{ duration: 0.2 }}
      style={{
        background: "var(--bg-card)",
        border: "0.5px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Open accent line */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "absolute",
              top: 0,
              left: "15%",
              right: "15%",
              height: "1px",
              background: "linear-gradient(90deg, transparent, var(--accent), transparent)",
            }}
          />
        )}
      </AnimatePresence>

      <button
        onClick={onToggle}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          padding: "1.375rem 1.5rem",
          textAlign: "left",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
        aria-expanded={isOpen}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(0.9375rem, 2vw, 1.0625rem)",
            fontWeight: 600,
            letterSpacing: "-0.01em",
            color: "var(--text-primary)",
            lineHeight: 1.3,
          }}
        >
          {item.q}
        </span>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "var(--radius-sm)",
            border: isOpen
              ? "0.5px solid rgba(79,142,255,0.3)"
              : "0.5px solid var(--border)",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
            color: isOpen ? "var(--accent)" : "var(--text-muted)",
            transition: "border-color 0.2s, color 0.2s",
          }}
        >
          <ChevronDown style={{ width: "14px", height: "14px" }} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                padding: "0 1.5rem 1.5rem",
                fontFamily: "var(--font-body)",
                fontSize: "0.9375rem",
                fontWeight: 300,
                color: "var(--text-secondary)",
                lineHeight: 1.75,
              }}
            >
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
