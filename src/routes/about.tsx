
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { FadeInUp, Stagger, StaggerItem } from "@/components/motion/FadeInUp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Compass, Heart, ShieldCheck, Wrench } from "lucide-react";
import { motion } from "framer-motion";

/* ─── Data ───────────────────────────────────────────────────────────────── */

const principles = [
  {
    icon: Compass,
    title: "Specialization over scale",
    desc: "We work with independent US gyms. Only. Saying no to every other industry is how we got this good at this one.",
    accent: "var(--accent)",
    glow: "rgba(79,142,255,0.12)",
  },
  {
    icon: Heart,
    title: "Owner-first, never agency-first",
    desc: "Every system we build is owned by your gym. Every account, every contact, every workflow — yours forever.",
    accent: "var(--accent-violet)",
    glow: "rgba(124,92,252,0.10)",
  },
  {
    icon: ShieldCheck,
    title: "Calm over hyped",
    desc: "We don't run growth-hack experiments on your members. We build infrastructure your team trusts and forgets is there.",
    accent: "var(--accent-cyan)",
    glow: "rgba(0,212,255,0.08)",
  },
  {
    icon: Wrench,
    title: "Build, then step back",
    desc: "We engineer the system, hand over the keys, and review monthly. No ongoing dependency, no inflated retainers.",
    accent: "var(--accent)",
    glow: "rgba(79,142,255,0.12)",
  },
];

const stats = [
  { value: "67", unit: "days", label: "Average time to full ROI" },
  { value: "18", unit: "mo+", label: "Zero client churn streak" },
  { value: "100", unit: "%", label: "Ownership — yours, always" },
];

/* ─── Route ──────────────────────────────────────────────────────────────── */

export const Route = createFileRoute("/about")({
  component: Page,
  head: () => ({
    meta: [
      { title: "About — GymOS" },
      { name: "description", content: "Founder-led growth infrastructure for independent US gym owners. Calm operators. Quiet results." },
      { property: "og:title", content: "About — GymOS" },
      { property: "og:description", content: "Founder-led growth infrastructure for independent US gym owners." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

/* ─── Page ───────────────────────────────────────────────────────────────── */

function Page() {
  return (
    <PageShell>
      {/* ── Hero ── */}
      <HeroSection />

      {/* ── Stats bar ── */}
      <StatsBar />

      {/* ── Origin story ── */}
      <OriginSection />

      {/* ── Principles ── */}
      <PrinciplesSection />

      <FinalCTA />
    </PageShell>
  );
}

/* ─── Hero Section ───────────────────────────────────────────────────────── */

function HeroSection() {
  return (
    <section
      className="section-pad pb-0 relative overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          height: "400px",
          background: "radial-gradient(ellipse at center top, rgba(79,142,255,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-wide relative" style={{ paddingBottom: "4rem" }}>
        <FadeInUp>
          <span className="label-eyebrow">
            <span className="accent-dot" />
            About VELORA
          </span>
        </FadeInUp>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2.5rem",
            marginTop: "1.5rem",
          }}
        >
          {/* Left — headline */}
          <FadeInUp delay={0.05}>
            <h1
              className="text-h1"
              style={{ maxWidth: "860px" }}
            >
              We started VELORA because gym{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-violet) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                owners deserve infrastructure,
              </span>{" "}
              not another marketing agency.
            </h1>
          </FadeInUp>

          {/* Right — positioning statement */}
          <FadeInUp delay={0.1}>
            <div
              style={{
                maxWidth: "640px",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
              }}
            >
              <p className="text-body-lg">
                Most independent gyms aren't losing because of bad marketing. They're losing
                because the system between a lead's first DM and their fourth class{" "}
                <em style={{ color: "var(--text-primary)", fontStyle: "normal", fontWeight: 500 }}>doesn't exist.</em>{" "}
                Front desk drowns. Owner burns out. Members quit silently.
              </p>
              <p className="text-body-lg">
                We build that missing system. Then we step back. And the gym owner gets to
                spend their week coaching, not chasing.
              </p>
            </div>
          </FadeInUp>
        </div>
      </div>

      {/* Bottom rule */}
      <div style={{ height: "1px", background: "var(--border)" }} />
    </section>
  );
}

/* ─── Stats Bar ──────────────────────────────────────────────────────────── */

function StatsBar() {
  return (
    <section style={{ background: "var(--bg-secondary)" }}>
      <div className="container-wide">
        <Stagger
          className=""
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 0,
          }}
          step={0.07}
        >
          {stats.map((s, i) => (
            <StaggerItem key={s.label}>
              <div
                style={{
                  padding: "2.5rem 2rem",
                  borderRight: i < stats.length - 1 ? "0.5px solid var(--border)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.25rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    display: "flex",
                    alignItems: "baseline",
                    gap: "0.25rem",
                  }}
                >
                  <span
                    style={{
                      background: "linear-gradient(135deg, var(--text-primary) 60%, var(--accent))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {s.value}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.875rem",
                      color: "var(--accent)",
                      fontWeight: 500,
                    }}
                  >
                    {s.unit}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.8125rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.01em",
                  }}
                >
                  {s.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <div style={{ height: "1px", background: "var(--border)" }} />
    </section>
  );
}

/* ─── Origin Section ─────────────────────────────────────────────────────── */

function OriginSection() {
  return (
    <section
      className="section-pad"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="container-wide">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          {/* Text column */}
          <div>
            <FadeInUp>
              <span className="label-eyebrow">
                <span className="accent-dot" />
                The problem we exist to solve
              </span>
            </FadeInUp>

            <FadeInUp delay={0.05}>
              <h2
                className="text-h2"
                style={{ marginTop: "1rem", maxWidth: "480px" }}
              >
                The gap between a lead and a loyal member is a system problem.
              </h2>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p className="text-body-lg">
                  The average gym loses 40–60% of its inbound leads not because the leads
                  are bad — but because no one responds in time. There's no automated intake,
                  no follow-up, no CRM capturing who asked what.
                </p>
                <p className="text-body-lg">
                  We came from operators who lived this problem. Not marketers.
                  Not SaaS builders who never coached a class. We understood the gym floor
                  before we wrote a line of automation code.
                </p>
              </div>
            </FadeInUp>
          </div>

          {/* Visual column — problem/solution diagram */}
          <FadeInUp delay={0.15}>
            <ProblemSolutionVisual />
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}

/* ─── Problem / Solution visual ─────────────────────────────────────────── */

function ProblemSolutionVisual() {
  const problems = [
    "Lead sends first DM",
    "No automated response",
    "Owner checks it 4 hours later",
    "Lead already booked elsewhere",
  ];

  const solutions = [
    "Lead sends first DM",
    "AI intake responds in seconds",
    "Trial booked automatically",
    "Member walks in on Monday",
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "1px",
        background: "var(--border)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        border: "0.5px solid var(--border)",
      }}
    >
      {/* Before column */}
      <div style={{ background: "var(--bg-card)", padding: "1.5rem" }}>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.625rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "rgba(255,80,80,0.7)",
            marginBottom: "1.25rem",
          }}
        >
          Before GymOS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
          {problems.map((p, i) => (
            <div
              key={p}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.625rem",
                opacity: i === 0 ? 1 : 0.5 + i * 0.05,
              }}
            >
              <div
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: "rgba(255,80,80,0.5)",
                  marginTop: "7px",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8125rem",
                  color: i === problems.length - 1 ? "rgba(255,80,80,0.8)" : "var(--text-secondary)",
                  lineHeight: 1.5,
                  textDecoration: i === problems.length - 1 ? "line-through" : "none",
                  textDecorationColor: "rgba(255,80,80,0.4)",
                }}
              >
                {p}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* After column */}
      <div
        style={{
          background: "var(--bg-card)",
          padding: "1.5rem",
          borderLeft: "0.5px solid var(--border-accent)",
          position: "relative",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at top right, rgba(79,142,255,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.625rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "1.25rem",
          }}
        >
          With GymOS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
          {solutions.map((s, i) => (
            <div
              key={s}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.625rem",
              }}
            >
              <div
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: i === solutions.length - 1 ? "var(--accent)" : "rgba(79,142,255,0.4)",
                  marginTop: "7px",
                  flexShrink: 0,
                  boxShadow: i === solutions.length - 1 ? "0 0 6px var(--accent)" : "none",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8125rem",
                  color: i === solutions.length - 1 ? "var(--text-primary)" : "var(--text-secondary)",
                  lineHeight: 1.5,
                  fontWeight: i === solutions.length - 1 ? 500 : 300,
                }}
              >
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Principles Section ─────────────────────────────────────────────────── */

function PrinciplesSection() {
  return (
    <section
      className="section-pad"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="container-wide">
        <SectionHeader
          eyebrow="What we believe"
          title="Four principles. Zero exceptions."
        />

        <Stagger
          className=""
          style={{
            marginTop: "3.5rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1px",
            background: "var(--border)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            border: "0.5px solid var(--border)",
          }}
          step={0.08}
        >
          {principles.map((p) => (
            <StaggerItem key={p.title}>
              <PrincipleCard principle={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ─── Principle Card ─────────────────────────────────────────────────────── */

interface Principle {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  desc: string;
  accent: string;
  glow: string;
}

function PrincipleCard({ principle: p }: { principle: Principle }) {
  return (
    <motion.div
      whileHover={{ backgroundColor: "var(--bg-card-hover)" }}
      transition={{ duration: 0.2 }}
      style={{
        background: "var(--bg-card)",
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Hover glow */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)`,
        }}
      />

      {/* Icon */}
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "var(--radius-md)",
          background: p.glow,
          border: `0.5px solid ${p.accent}33`,
          display: "grid",
          placeItems: "center",
          color: p.accent,
        }}
      >
        <p.icon className="h-4 w-4" strokeWidth={1.75} />
      </div>

      {/* Text */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1rem",
            fontWeight: 600,
            letterSpacing: "-0.01em",
            color: "var(--text-primary)",
            lineHeight: 1.3,
          }}
        >
          {p.title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.875rem",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            fontWeight: 300,
          }}
        >
          {p.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default Page;