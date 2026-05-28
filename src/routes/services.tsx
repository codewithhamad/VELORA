// src/routes/services.tsx
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { PricingTiers } from "@/components/sections/PricingTiers";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FadeInUp, Stagger, StaggerItem } from "@/components/motion/FadeInUp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  Bot,
  GitMerge,
  MessageSquare,
  RotateCcw,
  CalendarCheck,
  BarChart3,
} from "lucide-react";
import { motion } from "framer-motion";

/* ─── Route ──────────────────────────────────────────────────────────────── */

export const Route = createFileRoute("/services")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Services & pricing — GymOS" },
      { name: "description", content: "Three tiers built for independent gym owners. Foundation, Growth OS, Operator. No long-term contracts." },
      { property: "og:title", content: "Services & pricing — GymOS" },
      { property: "og:description", content: "Three tiers built for independent gym owners." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
});

/* ─── Service modules data ───────────────────────────────────────────────── */

const modules = [
  {
    icon: Bot,
    label: "01",
    title: "AI Lead Intake",
    tagline: "Every inquiry answered in seconds.",
    desc: "Automated responses across SMS, email, and Instagram DMs. Leads are qualified, logged, and routed — before you see the notification.",
    accent: "var(--accent)",
    glow: "rgba(79,142,255,0.10)",
    border: "var(--border-accent)",
  },
  {
    icon: CalendarCheck,
    label: "02",
    title: "Auto-Booking Workflow",
    tagline: "Trials book themselves.",
    desc: "Interested leads are nudged into a trial booking without any manual outreach. Calendar integrates with your existing gym software.",
    accent: "var(--accent-violet)",
    glow: "rgba(124,92,252,0.08)",
    border: "var(--border-violet)",
  },
  {
    icon: GitMerge,
    label: "03",
    title: "CRM & Pipeline",
    tagline: "Full visibility, zero spreadsheets.",
    desc: "Every lead, every stage, every touchpoint tracked. Automated stage progression keeps your pipeline current without any admin work.",
    accent: "var(--accent-cyan)",
    glow: "rgba(0,212,255,0.07)",
    border: "rgba(0,212,255,0.25)",
  },
  {
    icon: MessageSquare,
    label: "04",
    title: "SMS / Email Sequences",
    tagline: "Follow-up that runs without you.",
    desc: "Multi-step nurture sequences fire based on behavior — not time. Leads who go quiet get re-engaged. Members get reminders before they drift.",
    accent: "var(--accent)",
    glow: "rgba(79,142,255,0.10)",
    border: "var(--border-accent)",
  },
  {
    icon: RotateCcw,
    label: "05",
    title: "Retention Loop",
    tagline: "Stop the silent churn.",
    desc: "Behavioral signals flag at-risk members before they cancel. Automated win-back campaigns and check-ins recover revenue passively.",
    accent: "var(--accent-violet)",
    glow: "rgba(124,92,252,0.08)",
    border: "var(--border-violet)",
  },
  {
    icon: BarChart3,
    label: "06",
    title: "Growth Reporting",
    tagline: "Numbers that tell the real story.",
    desc: "Monthly performance reviews with lead-to-member conversion rates, revenue impact, and system health. You always know what's working.",
    accent: "var(--accent-cyan)",
    glow: "rgba(0,212,255,0.07)",
    border: "rgba(0,212,255,0.25)",
  },
];

/* ─── Page ───────────────────────────────────────────────────────────────── */

function Page() {
  return (
    <PageShell>
      {/* ── Hero ── */}
      <ServicesHero />

      {/* ── Module cards ── */}
      <ServiceModules />

      {/* ── How it works ── */}
      <HowItWorks />

      {/* ── Pricing ── */}
      <PricingTiers />

      <FAQ />
      <FinalCTA />
    </PageShell>
  );
}

/* ─── Services Hero ──────────────────────────────────────────────────────── */

function ServicesHero() {
  return (
    <section
      className="section-pad pb-0 relative overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-5%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "70%",
          height: "360px",
          background: "radial-gradient(ellipse at center top, rgba(79,142,255,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-wide relative" style={{ paddingBottom: "5rem" }}>
        <FadeInUp>
          <span className="label-eyebrow">
            <span className="accent-dot" />
            Services & pricing
          </span>
        </FadeInUp>

        <FadeInUp delay={0.05}>
          <h1
            className="text-h1"
            style={{ marginTop: "1rem", maxWidth: "760px" }}
          >
            Pick the layer of growth infrastructure{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-violet) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              your gym needs next.
            </span>
          </h1>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <p
            className="text-body-lg"
            style={{ marginTop: "1.25rem", maxWidth: "580px" }}
          >
            Every engagement starts with a free growth audit. We only propose what we'd
            build — never a generic package pulled off a shelf.
          </p>
        </FadeInUp>
      </div>

      <div style={{ height: "1px", background: "var(--border)" }} />
    </section>
  );
}

/* ─── Service Modules ────────────────────────────────────────────────────── */

function ServiceModules() {
  return (
    <section
      className="section-pad"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="container-wide">
        <SectionHeader
          eyebrow="What we build"
          title="Six systems. One operating layer."
          description="Each module integrates with the others. The result is a closed loop — leads in, members retained, revenue growing automatically."
        />

        <Stagger
          className=""
          style={{
            marginTop: "3.5rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1px",
            background: "var(--border)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            border: "0.5px solid var(--border)",
          }}
          step={0.07}
        >
          {modules.map((m) => (
            <StaggerItem key={m.title}>
              <ServiceCard module={m} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ─── Service Card ───────────────────────────────────────────────────────── */

interface ServiceModule {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  title: string;
  tagline: string;
  desc: string;
  accent: string;
  glow: string;
  border: string;
}

function ServiceCard({ module: m }: { module: ServiceModule }) {
  return (
    <motion.div
      whileHover={{ backgroundColor: "var(--bg-card-hover)" }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: "var(--bg-card)",
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Top-edge accent line on hover */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileHover={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: `linear-gradient(90deg, transparent 0%, ${m.accent} 50%, transparent 100%)`,
          transformOrigin: "center",
        }}
      />

      {/* Ambient glow on hover */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          position: "absolute",
          top: "-20%",
          left: "-10%",
          width: "120%",
          height: "60%",
          background: `radial-gradient(ellipse at top center, ${m.glow} 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Header row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem" }}>
        {/* Icon */}
        <motion.div
          whileHover={{ borderColor: m.border }}
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "var(--radius-md)",
            background: m.glow,
            border: `0.5px solid var(--border)`,
            display: "grid",
            placeItems: "center",
            color: m.accent,
            flexShrink: 0,
            transition: "border-color 0.2s ease",
          }}
        >
          <m.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </motion.div>

        {/* Number label */}
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.625rem",
            color: "var(--text-muted)",
            letterSpacing: "0.05em",
            paddingTop: "4px",
          }}
        >
          {m.label}
        </span>
      </div>

      {/* Content */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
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
          {m.title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: m.accent,
            letterSpacing: "0.01em",
          }}
        >
          {m.tagline}
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.875rem",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            fontWeight: 300,
            marginTop: "0.25rem",
          }}
        >
          {m.desc}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── How It Works ───────────────────────────────────────────────────────── */

const steps = [
  {
    step: "01",
    title: "Free growth audit",
    desc: "We map your current lead flow, identify the three biggest leaks, and show you exactly what we'd build. No obligation.",
  },
  {
    step: "02",
    title: "System build — 14 days",
    desc: "We configure, integrate, and test every module against your gym's actual tools. You approve everything before it goes live.",
  },
  {
    step: "03",
    title: "Go live + hand over keys",
    desc: "Everything runs on your accounts. We're on call for 30 days to tune the system as real leads come through.",
  },
  {
    step: "04",
    title: "Monthly performance review",
    desc: "We review the numbers together, make adjustments, and identify the next highest-leverage thing to build.",
  },
];

function HowItWorks() {
  return (
    <section
      className="section-pad"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="container-wide">
        <SectionHeader
          eyebrow="How it works"
          title="From audit to revenue in 14 days."
          align="left"
        />

        <Stagger
          className=""
          style={{
            marginTop: "3rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.5rem",
          }}
          step={0.08}
        >
          {steps.map((s, i) => (
            <StaggerItem key={s.step}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {/* Step number + connector line */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.6875rem",
                      fontWeight: 500,
                      color: "var(--accent)",
                      background: "rgba(79,142,255,0.10)",
                      border: "0.5px solid var(--border-accent)",
                      borderRadius: "var(--radius-sm)",
                      padding: "3px 8px",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {s.step}
                  </span>
                  {i < steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      style={{
                        flex: 1,
                        height: "1px",
                        background: "linear-gradient(90deg, var(--border-accent), transparent)",
                      }}
                    />
                  )}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1rem",
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      color: "var(--text-primary)",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.65,
                      fontWeight: 300,
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export default Page;
