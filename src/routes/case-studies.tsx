// import { createFileRoute } from "@tanstack/react-router";
// import { PageShell } from "@/components/layout/PageShell";
// import { FadeInUp, Stagger, StaggerItem } from "@/components/motion/FadeInUp";
// import { SectionHeader } from "@/components/ui/SectionHeader";
// import { Tag } from "@/components/ui/Tag";
// import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";
// import { MetricsRow } from "@/components/sections/MetricsRow";
// import { FinalCTA } from "@/components/sections/FinalCTA";
// import { ArrowUpRight } from "lucide-react";

// const cases = [
//   {
//     tag: "GROWTH",
//     name: "Iron Forge CrossFit",
//     city: "Austin, TX",
//     headline: "+38 members in 6 weeks. Zero new ad spend.",
//     metric: "+$4,826 MRR",
//     sub: "Lead-to-tour 34% → 71%",
//   },
//   {
//     tag: "RETENTION",
//     name: "Studio L Pilates",
//     city: "Charlotte, NC",
//     headline: "Cut monthly churn by 71%. Saved one full coach salary.",
//     metric: "−71% churn",
//     sub: "Quiet quitters caught early",
//   },
//   {
//     tag: "OPERATIONS",
//     name: "Combat Athletic",
//     city: "San Diego, CA",
//     headline: "Replaced a marketing hire and three spreadsheets in 30 days.",
//     metric: "$72k saved",
//     sub: "Front desk 11 hrs/wk back",
//   },
//   {
//     tag: "GROWTH",
//     name: "Northside Boxing",
//     city: "Chicago, IL",
//     headline: "Filled four new fundamentals classes from existing pipeline.",
//     metric: "+62 members",
//     sub: "All from cold leads",
//   },
// ];

// export const Route = createFileRoute("/case-studies")({
//   component: Page,
//   head: () => ({
//     meta: [
//       { title: "Case studies — GymOS" },
//       { name: "description", content: "Independent US gyms — real results. Member growth, retention, and operational efficiency." },
//       { property: "og:title", content: "Case studies — GymOS" },
//       { property: "og:description", content: "Real results from independent US gyms." },
//       { property: "og:url", content: "/case-studies" },
//     ],
//     links: [{ rel: "canonical", href: "/case-studies" }],
//   }),
// });

// function Page() {
//   return (
//     <PageShell>
//       <section className="section-pad pb-12">
//         <div className="container-wide">
//           <FadeInUp>
//             <span className="label-eyebrow">Case studies</span>
//             <h1 className="text-h1 mt-3 max-w-[760px] text-balance">
//               47 independent gyms. One playbook. Quietly compounding.
//             </h1>
//           </FadeInUp>
//         </div>
//       </section>
//       <MetricsRow />
//       <section className="section-pad">
//         <div className="container-wide">
//           <SectionHeader
//             eyebrow="Selected work"
//             title="Built for owners, not for portfolios."
//           />
//           <Stagger className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5" step={0.1}>
//             {cases.map((c) => (
//               <StaggerItem key={c.name}>
//                 <div className="card-base card-accent-hover h-full p-7 rounded-xl flex flex-col gap-5 group">
//                   <div className="flex items-center justify-between">
//                     <Tag variant="accent">{c.tag}</Tag>
//                     <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
//                   </div>
//                   <div>
//                     <div className="text-[12px] text-[var(--text-muted)]">{c.city}</div>
//                     <h3 className="text-[20px] font-[var(--font-display)] font-bold mt-1">{c.name}</h3>
//                   </div>
//                   <p className="text-[16px] text-[var(--text-primary)] leading-snug">{c.headline}</p>
//                   <div className="pt-4 mt-auto border-t border-[var(--border)] flex items-baseline justify-between">
//                     <span className="font-[var(--font-display)] font-bold text-[24px] text-[var(--accent)]">{c.metric}</span>
//                     <span className="text-[12px] text-[var(--text-muted)]">{c.sub}</span>
//                   </div>
//                 </div>
//               </StaggerItem>
//             ))}
//           </Stagger>
//         </div>
//       </section>
//       <section className="section-pad bg-[var(--bg-secondary)]">
//         <div className="container-wide">
//           <SectionHeader
//             eyebrow="Before vs After"
//             title="What 60 days with GymOS actually looks like."
//           />
//           <div className="mt-12 max-w-[960px] mx-auto">
//             <BeforeAfterSlider />
//           </div>
//         </div>
//       </section>
//       <FinalCTA />
//     </PageShell>
//   );
// }
// src/routes/case-studies.tsx
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { FadeInUp, Stagger, StaggerItem } from "@/components/motion/FadeInUp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";
import { MetricsRow } from "@/components/sections/MetricsRow";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

/* ─── Data ───────────────────────────────────────────────────────────────── */

const cases = [
  {
    tag: "GROWTH",
    tagAccent: "var(--accent)",
    tagGlow: "rgba(79,142,255,0.10)",
    name: "Iron Forge CrossFit",
    city: "Austin, TX",
    headline: "+38 members in 6 weeks. Zero new ad spend.",
    metric: "+$4,826 MRR",
    sub: "Lead-to-tour 34% → 71%",
    detail:
      "Replaced manual DM follow-up with a 3-touch AI sequence. Leads that went cold in 2 days now convert on day 9.",
  },
  {
    tag: "RETENTION",
    tagAccent: "var(--accent-violet)",
    tagGlow: "rgba(124,92,252,0.08)",
    name: "Studio L Pilates",
    city: "Charlotte, NC",
    headline: "Cut monthly churn by 71%. Saved one full coach salary.",
    metric: "−71% churn",
    sub: "Quiet quitters caught early",
    detail:
      "Behavioral signals flagged at-risk members 21 days before their likely cancel. Re-engagement flows recovered 84% of them.",
  },
  {
    tag: "OPERATIONS",
    tagAccent: "var(--accent-cyan)",
    tagGlow: "rgba(0,212,255,0.07)",
    name: "Combat Athletic",
    city: "San Diego, CA",
    headline: "Replaced a marketing hire and three spreadsheets in 30 days.",
    metric: "$72k saved",
    sub: "Front desk 11 hrs/wk back",
    detail:
      "Single CRM integration automated what three part-time staff were manually doing. Owner reinvested the time into programming.",
  },
  {
    tag: "GROWTH",
    tagAccent: "var(--accent)",
    tagGlow: "rgba(79,142,255,0.10)",
    name: "Northside Boxing",
    city: "Chicago, IL",
    headline: "Filled four new fundamentals classes from existing pipeline.",
    metric: "+62 members",
    sub: "All from cold leads",
    detail:
      "Dormant leads from 6+ months ago re-engaged via automated win-back campaign. $0 in new advertising required.",
  },
];

/* ─── Route ──────────────────────────────────────────────────────────────── */

export const Route = createFileRoute("/case-studies")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Case studies — GymOS" },
      { name: "description", content: "Independent US gyms — real results. Member growth, retention, and operational efficiency." },
      { property: "og:title", content: "Case studies — GymOS" },
      { property: "og:description", content: "Real results from independent US gyms." },
      { property: "og:url", content: "/case-studies" },
    ],
    links: [{ rel: "canonical", href: "/case-studies" }],
  }),
});

/* ─── Page ───────────────────────────────────────────────────────────────── */

function Page() {
  return (
    <PageShell>
      {/* ── Hero ── */}
      <CaseStudiesHero />

      {/* ── Metrics ── */}
      <MetricsRow />

      {/* ── Case cards ── */}
      <CaseGrid />

      {/* ── Before / After ── */}
      <BeforeAfterSection />

      <FinalCTA />
    </PageShell>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */

function CaseStudiesHero() {
  return (
    <section
      style={{
        paddingBlock: "5rem 0",
        background: "var(--bg-primary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-5%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "70%",
          height: "320px",
          background:
            "radial-gradient(ellipse at center top, rgba(79,142,255,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-wide relative" style={{ paddingBottom: "4rem" }}>
        <FadeInUp>
          <span className="label-eyebrow">
            <span className="accent-dot" />
            Case studies
          </span>
        </FadeInUp>

        <FadeInUp delay={0.05}>
          <h1
            className="text-h1"
            style={{ marginTop: "1rem", maxWidth: "760px" }}
          >
            47 independent gyms.{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, var(--accent-violet) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              One playbook.
            </span>{" "}
            Quietly compounding.
          </h1>
        </FadeInUp>
      </div>

      <div style={{ height: "1px", background: "var(--border)" }} />
    </section>
  );
}

/* ─── Case Grid ──────────────────────────────────────────────────────────── */

function CaseGrid() {
  return (
    <section
      style={{ paddingBlock: "5rem", background: "var(--bg-primary)" }}
    >
      <div className="container-wide">
        <SectionHeader
          eyebrow="Selected work"
          title="Built for owners, not for portfolios."
          align="left"
        />

        <Stagger
          className=""
          style={{
            marginTop: "3rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.25rem",
          }}
          step={0.09}
        >
          {cases.map((c) => (
            <StaggerItem key={c.name}>
              <CaseCard caseItem={c} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ─── Case Card ──────────────────────────────────────────────────────────── */

interface CaseItem {
  tag: string;
  tagAccent: string;
  tagGlow: string;
  name: string;
  city: string;
  headline: string;
  metric: string;
  sub: string;
  detail: string;
}

function CaseCard({ caseItem: c }: { caseItem: CaseItem }) {
  return (
    <motion.div
      whileHover={{ borderColor: c.tagAccent + "33" }}
      transition={{ duration: 0.2 }}
      style={{
        height: "100%",
        background: "var(--bg-card)",
        border: "0.5px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "1.75rem",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        transition: "border-color 0.2s ease",
      }}
    >
      {/* Hover top line */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          top: 0,
          left: "15%",
          right: "15%",
          height: "1px",
          background: `linear-gradient(90deg, transparent, ${c.tagAccent}, transparent)`,
        }}
      />

      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.625rem",
            fontWeight: 500,
            letterSpacing: "0.1em",
            color: c.tagAccent,
            background: c.tagGlow,
            border: `0.5px solid ${c.tagAccent}33`,
            borderRadius: "100px",
            padding: "3px 10px",
          }}
        >
          {c.tag}
        </span>
        <ArrowUpRight
          style={{
            width: "16px",
            height: "16px",
            color: "var(--text-muted)",
          }}
          strokeWidth={1.5}
        />
      </div>

      {/* Gym info */}
      <div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            color: "var(--text-muted)",
            letterSpacing: "0.04em",
            marginBottom: "0.375rem",
          }}
        >
          {c.city}
        </div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.125rem",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            lineHeight: 1.25,
          }}
        >
          {c.name}
        </h3>
      </div>

      {/* Headline */}
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.9375rem",
          color: "var(--text-primary)",
          lineHeight: 1.55,
          fontWeight: 400,
          flex: 1,
        }}
      >
        {c.headline}
      </p>

      {/* Detail */}
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.8125rem",
          color: "var(--text-secondary)",
          lineHeight: 1.65,
          fontWeight: 300,
        }}
      >
        {c.detail}
      </p>

      {/* Metric bar */}
      <div
        style={{
          paddingTop: "1.25rem",
          borderTop: "0.5px solid var(--border)",
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: "0.75rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.625rem",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: c.tagAccent,
            lineHeight: 1,
          }}
        >
          {c.metric}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            color: "var(--text-muted)",
            letterSpacing: "0.03em",
            textAlign: "right",
          }}
        >
          {c.sub}
        </span>
      </div>
    </motion.div>
  );
}

/* ─── Before / After Section ─────────────────────────────────────────────── */

function BeforeAfterSection() {
  return (
    <section
      style={{ paddingBlock: "5rem", background: "var(--bg-secondary)" }}
    >
      <div className="container-wide">
        <SectionHeader
          eyebrow="Before vs After"
          title="What 60 days with GymOS actually looks like."
        />
        <div
          style={{
            marginTop: "3rem",
            maxWidth: "960px",
            marginInline: "auto",
          }}
        >
          <BeforeAfterSlider />
        </div>
      </div>
    </section>
  );
}

export default Page;