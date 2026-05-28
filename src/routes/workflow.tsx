
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { FadeInUp, Stagger, StaggerItem } from "@/components/motion/FadeInUp";
import { WorkflowDiagram } from "@/components/sections/WorkflowDiagram";
import { FinalCTA } from "@/components/sections/FinalCTA";
import {
  PhoneCall,
  Compass,
  Palette,
  Bot,
  FlaskConical,
  Rocket,
} from "lucide-react";
import { motion } from "framer-motion";

/* ─── Data ───────────────────────────────────────────────────────────────── */

const steps = [
  {
    icon: PhoneCall,
    title: "Discovery Call",
    desc: "We sit down for 30 minutes and map your current funnel, team and goals. Zero pitch — just clarity on where revenue is leaking.",
    accent: "var(--accent)",
    glow: "rgba(79,142,255,0.10)",
    border: "var(--border-accent)",
    duration: "30 min",
  },
  {
    icon: Compass,
    title: "Strategy Planning",
    desc: "A written growth plan: which systems to build first, expected ROI, timelines, and the exact KPIs we'll move.",
    accent: "var(--accent-violet)",
    glow: "rgba(124,92,252,0.08)",
    border: "var(--border-violet)",
    duration: "1–2 days",
  },
  {
    icon: Palette,
    title: "Design & Development",
    desc: "We design and ship the dashboards, landing pages and member experiences your gym needs — on-brand, fast, and responsive.",
    accent: "var(--accent-cyan)",
    glow: "rgba(0,212,255,0.07)",
    border: "rgba(0,212,255,0.25)",
    duration: "Days 1–10",
  },
  {
    icon: Bot,
    title: "AI Automation Setup",
    desc: "Lead capture, qualification, SMS follow-ups, churn alerts and reporting — wired into your existing CRM and calendar.",
    accent: "var(--accent)",
    glow: "rgba(79,142,255,0.10)",
    border: "var(--border-accent)",
    duration: "Days 5–14",
  },
  {
    icon: FlaskConical,
    title: "Testing & Optimization",
    desc: "We A/B test copy, offers and flows for 2–3 weeks. Every improvement is measured and locked in before launch.",
    accent: "var(--accent-violet)",
    glow: "rgba(124,92,252,0.08)",
    border: "var(--border-violet)",
    duration: "Days 14–30",
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    desc: "Go-live with full handover, training and a dedicated Slack channel. We stay on for 60 days of active optimization.",
    accent: "var(--accent-cyan)",
    glow: "rgba(0,212,255,0.07)",
    border: "rgba(0,212,255,0.25)",
    duration: "Day 30+",
  },
];

/* ─── Route ──────────────────────────────────────────────────────────────── */

export const Route = createFileRoute("/workflow")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Our Workflow — GymOS" },
      {
        name: "description",
        content:
          "From discovery call to launch — the 6-step GymOS process for installing AI growth systems in independent gyms.",
      },
      { property: "og:title", content: "Our Workflow — GymOS" },
      { property: "og:description", content: "The 6-step GymOS delivery process." },
      { property: "og:url", content: "/workflow" },
    ],
    links: [{ rel: "canonical", href: "/workflow" }],
  }),
});

/* ─── Page ───────────────────────────────────────────────────────────────── */

function Page() {
  return (
    <PageShell>
      {/* ── Hero ── */}
      <WorkflowHero />

      {/* ── Step list ── */}
      <StepList />

      {/* ── Flow diagram ── */}
      <WorkflowDiagram />

      <FinalCTA />
    </PageShell>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */

function WorkflowHero() {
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
            Our process
          </span>
        </FadeInUp>

        <FadeInUp delay={0.05}>
          <h1
            className="text-h1"
            style={{ marginTop: "1rem", maxWidth: "760px" }}
          >
            A calm, repeatable workflow —{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, var(--accent-violet) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              built to ship without chaos.
            </span>
          </h1>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <p
            className="text-body-lg"
            style={{ marginTop: "1.25rem", maxWidth: "600px" }}
          >
            Six clearly-defined steps. No surprise invoices, no vanity decks —
            just a system installed inside your gym in 30–60 days.
          </p>
        </FadeInUp>

        {/* Timeline bar */}
        <FadeInUp delay={0.15}>
          <div
            style={{
              marginTop: "2.5rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              background: "var(--bg-card)",
              border: "0.5px solid var(--border)",
              borderRadius: "100px",
              padding: "0.5rem 1.25rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                color: "var(--text-muted)",
                letterSpacing: "0.06em",
              }}
            >
              TOTAL TIMELINE
            </span>
            <span
              style={{
                width: "1px",
                height: "12px",
                background: "var(--border)",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.875rem",
                fontWeight: 600,
                color: "var(--accent)",
              }}
            >
              30–60 days to full deployment
            </span>
          </div>
        </FadeInUp>
      </div>

      <div style={{ height: "1px", background: "var(--border)" }} />
    </section>
  );
}

/* ─── Step List ──────────────────────────────────────────────────────────── */

function StepList() {
  return (
    <section
      style={{ paddingBlock: "4rem 5rem", background: "var(--bg-primary)" }}
    >
      <div className="container-wide">
        <Stagger
          className=""
          style={{ display: "flex", flexDirection: "column", gap: "1px" }}
          step={0.07}
        >
          {steps.map((s, i) => (
            <StaggerItem key={s.title}>
              <StepRow step={s} index={i} total={steps.length} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ─── Step Row ───────────────────────────────────────────────────────────── */

interface Step {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  desc: string;
  accent: string;
  glow: string;
  border: string;
  duration: string;
}

function StepRow({
  step: s,
  index: i,
  total,
}: {
  step: Step;
  index: number;
  total: number;
}) {
  const isLast = i === total - 1;

  return (
    <motion.div
      whileHover={{ backgroundColor: "var(--bg-card-hover)" }}
      transition={{ duration: 0.2 }}
      style={{
        background: "var(--bg-card)",
        border: "0.5px solid var(--border)",
        borderRadius:
          i === 0
            ? "var(--radius-lg) var(--radius-lg) 0 0"
            : isLast
            ? "0 0 var(--radius-lg) var(--radius-lg)"
            : "0",
        padding: "1.75rem 2rem",
        display: "grid",
        gridTemplateColumns: "56px 1fr auto",
        gap: "1.5rem",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Hover left accent */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0, opacity: 0 }}
        whileHover={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          left: 0,
          top: "15%",
          bottom: "15%",
          width: "2px",
          background: s.accent,
          transformOrigin: "top",
          borderRadius: "0 2px 2px 0",
        }}
      />

      {/* Icon + number */}
      <div style={{ position: "relative", display: "inline-flex" }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "var(--radius-md)",
            background: s.glow,
            border: `0.5px solid var(--border)`,
            display: "grid",
            placeItems: "center",
            color: s.accent,
            flexShrink: 0,
          }}
        >
          <s.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </div>
        <span
          style={{
            position: "absolute",
            top: "-6px",
            right: "-6px",
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "var(--bg-primary)",
            border: "0.5px solid var(--border)",
            display: "grid",
            placeItems: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "0.5625rem",
            fontWeight: 500,
            color: "var(--text-muted)",
          }}
        >
          {String(i + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Title + desc */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.375rem",
        }}
      >
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.0625rem",
            fontWeight: 600,
            letterSpacing: "-0.015em",
            color: "var(--text-primary)",
            lineHeight: 1.25,
          }}
        >
          {s.title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.875rem",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            fontWeight: 300,
            maxWidth: "640px",
          }}
        >
          {s.desc}
        </p>
      </div>

      {/* Duration badge */}
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.6875rem",
          color: s.accent,
          background: s.glow,
          border: `0.5px solid ${s.border}`,
          borderRadius: "100px",
          padding: "4px 12px",
          whiteSpace: "nowrap" as const,
          letterSpacing: "0.04em",
          flexShrink: 0,
          alignSelf: "flex-start",
        }}
      >
        {s.duration}
      </div>
    </motion.div>
  );
}

export default Page;
