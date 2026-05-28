
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { AuditForm } from "@/components/sections/AuditForm";
import { FadeInUp, Stagger, StaggerItem } from "@/components/motion/FadeInUp";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Wifi,
  Bot,
  TrendingDown,
  MessageSquareOff,
  Smartphone,
  PhoneCall,
  Search,
  Layers,
  Rocket,
  BarChart3,
} from "lucide-react";

/* ─── Route ──────────────────────────────────────────────────────────────── */

export const Route = createFileRoute("/contact")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Book a strategy call — GymOS" },
      {
        name: "description",
        content:
          "Most gym websites lose 40–60% of their leads silently. Book a free 30-minute strategy call and find out exactly where your gym is leaking revenue.",
      },
      { property: "og:title", content: "Book a strategy call — GymOS" },
      {
        property: "og:description",
        content: "Find out exactly where your gym is leaking revenue.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

/* ─── Page ───────────────────────────────────────────────────────────────── */

function Page() {
  return (
    <PageShell>
      <ContactHero />
      <PainSection />
      <ProcessSection />
      <FormSection />
      <ClosingBanner />
    </PageShell>
  );
}

/* ══════════════════════════════════════════════════════════════
   SECTION 1 — HERO
══════════════════════════════════════════════════════════════ */

function ContactHero() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: "var(--bg-primary)",
        paddingTop: "6rem",
        paddingBottom: "5rem",
      }}
    >
      {/* Ambient radial */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "90%",
          height: "500px",
          background:
            "radial-gradient(ellipse at center top, rgba(79,142,255,0.09) 0%, rgba(124,92,252,0.05) 40%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Fine grid texture */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          opacity: 0.3,
          pointerEvents: "none",
          maskImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, transparent 70%)",
        }}
      />

      <div
        className="container-wide"
        style={{
          position: "relative",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.5rem",
        }}
      >
        <FadeInUp>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              fontWeight: 500,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--accent)",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(79,142,255,0.08)",
              border: "0.5px solid rgba(79,142,255,0.25)",
              borderRadius: "100px",
              padding: "5px 14px",
            }}
          >
            <span
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: "var(--accent)",
                boxShadow: "0 0 6px var(--accent)",
                flexShrink: 0,
              }}
            />
            Free 30-min strategy call · No pitch
          </span>
        </FadeInUp>

        <FadeInUp delay={0.06}>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.04,
              color: "var(--text-primary)",
              maxWidth: "880px",
            }}
          >
            Your gym is losing members{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, var(--accent-violet) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              right now.
            </span>
          </h1>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 2vw, 1.125rem)",
              fontWeight: 300,
              lineHeight: 1.75,
              color: "var(--text-secondary)",
              maxWidth: "560px",
            }}
          >
            Not because your coaching is bad. Because the system between a lead's first
            message and their first class doesn't exist. We find it. We fix it. We
            automate it.
          </p>
        </FadeInUp>

        <FadeInUp delay={0.14}>
          <a
            href="#form"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.625rem",
              fontFamily: "var(--font-display)",
              fontSize: "0.9375rem",
              fontWeight: 600,
              letterSpacing: "-0.01em",
              color: "rgb(0 0 0)",
              background: "var(--accent)",
              border: "none",
              borderRadius: "var(--radius-md)",
              padding: "0.875rem 1.75rem",
              textDecoration: "none",
              cursor: "pointer",
              boxShadow: "0 0 28px rgba(79,142,255,0.35)",
              transition: "background 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "#3a7df0";
              (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                "0 0 44px rgba(79,142,255,0.55)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "var(--accent)";
              (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                "0 0 28px rgba(79,142,255,0.35)";
            }}
          >
            Book your free audit
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </FadeInUp>

        {/* Social proof strip */}
        <FadeInUp delay={0.18}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "1.5rem",
              marginTop: "0.5rem",
            }}
          >
            {[
              "47 gyms automated",
              "$3.2M added member revenue",
              "67-day avg. ROI",
              "Zero churn in 18 months",
            ].map((s) => (
              <span
                key={s}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.05em",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                }}
              >
                <span
                  style={{
                    width: "3px",
                    height: "3px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    opacity: 0.6,
                  }}
                />
                {s}
              </span>
            ))}
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   SECTION 2 — PAIN POINTS
══════════════════════════════════════════════════════════════ */

const pains = [
  {
    icon: AlertTriangle,
    title: "Leads die in 5 minutes",
    desc: "If a lead doesn't hear back within 5 minutes of reaching out, conversion probability drops by 80%. Your inbox answers in 4 hours.",
  },
  {
    icon: Wifi,
    title: "Your site loads in 6+ seconds",
    desc: "Every second over 3 costs you 7% of visitors. On mobile, most gym websites lose half their audience before the page even renders.",
  },
  {
    icon: Bot,
    title: "No automated follow-up",
    desc: "A lead submits a form at 10pm. No response until Monday morning. They've already booked a trial at the gym down the street.",
  },
  {
    icon: TrendingDown,
    title: "Members churn silently",
    desc: "No system tracks engagement signals. Members drift away and cancel while you're coaching. No win-back. No retention loop.",
  },
  {
    icon: MessageSquareOff,
    title: "Weak or missing CRM",
    desc: "Leads tracked in a spreadsheet or owner's memory. Zero pipeline visibility. No way to know which source is actually converting.",
  },
  {
    icon: Smartphone,
    title: "Mobile experience breaks",
    desc: "60%+ of your traffic is on mobile. Most gym websites were never designed for it — small CTAs, broken forms, no thumb-reachable booking flow.",
  },
];

function PainSection() {
  return (
    <section
      style={{
        paddingBlock: "5rem",
        background: "var(--bg-secondary)",
        position: "relative",
      }}
    >
      <div className="container-wide">
        <FadeInUp>
          <div
            style={{
              maxWidth: "640px",
              marginBottom: "3rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,80,80,0.8)",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: "rgba(255,80,80,0.8)",
                  boxShadow: "0 0 6px rgba(255,80,80,0.6)",
                }}
              />
              Why gym owners contact us
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.12,
                color: "var(--text-primary)",
                marginTop: "0.75rem",
              }}
            >
              The problems that cost gyms{" "}
              <span style={{ color: "rgba(255,80,80,0.8)" }}>thousands per month</span> — silently.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1rem",
                fontWeight: 300,
                lineHeight: 1.75,
                color: "var(--text-secondary)",
                marginTop: "0.75rem",
              }}
            >
              These aren't rare edge cases. They're the default state of most independent gym
              infrastructure in the USA right now.
            </p>
          </div>
        </FadeInUp>

        <Stagger
          className=""
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1px",
            background: "var(--border)",
            border: "0.5px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
          }}
          step={0.06}
        >
          {pains.map((p) => (
            <StaggerItem key={p.title}>
              <PainCard pain={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function PainCard({
  pain: p,
}: {
  pain: {
    icon: React.ComponentType<{ strokeWidth?: number; style?: React.CSSProperties }>;
    title: string;
    desc: string;
  };
}) {
  return (
    <motion.div
      whileHover={{ backgroundColor: "var(--bg-card-hover)" }}
      transition={{ duration: 0.2 }}
      style={{
        background: "var(--bg-card)",
        padding: "1.75rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.875rem",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <p.icon
        strokeWidth={1.5}
        style={{ width: "20px", height: "20px", color: "rgba(255,80,80,0.65)", flexShrink: 0 }}
      />
      <div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.9375rem",
            fontWeight: 600,
            letterSpacing: "-0.01em",
            color: "var(--text-primary)",
            marginBottom: "0.375rem",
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

/* ══════════════════════════════════════════════════════════════
   SECTION 3 — WHAT HAPPENS AFTER YOU REACH OUT
══════════════════════════════════════════════════════════════ */

const processSteps = [
  {
    num: "01",
    icon: PhoneCall,
    title: "Strategy Call",
    time: "30 min",
    desc: "We map your full member journey — from first DM to month six retention. No pitch. Just a clear picture of what's working and what's leaking.",
    accent: "var(--accent)",
    glow: "rgba(79,142,255,0.10)",
  },
  {
    num: "02",
    icon: Search,
    title: "Gym Audit",
    time: "24–48 hrs",
    desc: "Full analysis: website speed, mobile UX, lead capture gaps, CRM status, follow-up flow. We return a written report with revenue impact estimates.",
    accent: "var(--accent-violet)",
    glow: "rgba(124,92,252,0.08)",
  },
  {
    num: "03",
    icon: Layers,
    title: "System Blueprint",
    time: "2–3 days",
    desc: "We design the exact infrastructure stack for your gym — which automations to build first, projected ROI, tools, and a 30-day deployment timeline.",
    accent: "var(--accent-cyan)",
    glow: "rgba(0,212,255,0.07)",
  },
  {
    num: "04",
    icon: Rocket,
    title: "Build & Automate",
    time: "Weeks 1–3",
    desc: "We build and deploy: website, AI chatbot, CRM, SMS/email flows, booking system. Every piece integrated and tested before it goes live.",
    accent: "var(--accent)",
    glow: "rgba(79,142,255,0.10)",
  },
  {
    num: "05",
    icon: BarChart3,
    title: "Launch & Optimize",
    time: "Ongoing",
    desc: "Go-live with full handover. We stay on for 60 days — measuring, tuning, and building the retention layer. Monthly reviews keep the system compounding.",
    accent: "var(--accent-violet)",
    glow: "rgba(124,92,252,0.08)",
  },
];

function ProcessSection() {
  return (
    <section
      style={{ paddingBlock: "5rem", background: "var(--bg-primary)" }}
    >
      <div className="container-wide">
        <FadeInUp>
          <div style={{ maxWidth: "560px", marginBottom: "3.5rem" }}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--accent)",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: "var(--accent)",
                  boxShadow: "0 0 6px var(--accent)",
                }}
              />
              What happens after you reach out
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.12,
                color: "var(--text-primary)",
                marginTop: "0.75rem",
              }}
            >
              From first message to live system in 30 days.
            </h2>
          </div>
        </FadeInUp>

        <Stagger
          className=""
          style={{ display: "flex", flexDirection: "column", gap: "1px" }}
          step={0.07}
        >
          {processSteps.map((s, i) => (
            <StaggerItem key={s.num}>
              <ProcessRow step={s} index={i} total={processSteps.length} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

interface ProcessStep {
  num: string;
  icon: React.ComponentType<{ strokeWidth?: number; style?: React.CSSProperties }>;
  title: string;
  time: string;
  desc: string;
  accent: string;
  glow: string;
}

function ProcessRow({
  step: s,
  index: i,
  total,
}: {
  step: ProcessStep;
  index: number;
  total: number;
}) {
  const isFirst = i === 0;
  const isLast = i === total - 1;

  return (
    <motion.div
      whileHover={{ backgroundColor: "var(--bg-card-hover)" }}
      transition={{ duration: 0.2 }}
      style={{
        background: "var(--bg-card)",
        border: "0.5px solid var(--border)",
        borderRadius: isFirst
          ? "var(--radius-lg) var(--radius-lg) 0 0"
          : isLast
          ? "0 0 var(--radius-lg) var(--radius-lg)"
          : "0",
        padding: "clamp(1.25rem, 2vw, 1.75rem) clamp(1.25rem, 2vw, 2rem)",
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        gap: "clamp(1rem, 2vw, 1.75rem)",
        alignItems: "center",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left accent on hover */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0, opacity: 0 }}
        whileHover={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          left: 0,
          top: "20%",
          bottom: "20%",
          width: "2px",
          background: s.accent,
          transformOrigin: "top",
          borderRadius: "0 2px 2px 0",
        }}
      />

      {/* Icon block */}
      <div style={{ position: "relative", flexShrink: 0 }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "var(--radius-md)",
            background: s.glow,
            border: "0.5px solid var(--border)",
            display: "grid",
            placeItems: "center",
            color: s.accent,
          }}
        >
          <s.icon strokeWidth={1.5} style={{ width: "18px", height: "18px" }} />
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
            fontSize: "0.5rem",
            fontWeight: 600,
            color: "var(--text-muted)",
          }}
        >
          {s.num}
        </span>
      </div>

      {/* Title + desc */}
      <div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(0.9375rem, 2vw, 1.0625rem)",
            fontWeight: 600,
            letterSpacing: "-0.015em",
            color: "var(--text-primary)",
            lineHeight: 1.25,
            marginBottom: "0.375rem",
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

      {/* Time badge */}
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.6875rem",
          color: s.accent,
          background: s.glow,
          border: `0.5px solid ${s.accent}33`,
          borderRadius: "100px",
          padding: "4px 12px",
          whiteSpace: "nowrap" as const,
          letterSpacing: "0.04em",
          flexShrink: 0,
          alignSelf: "flex-start",
        }}
      >
        {s.time}
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════
   SECTION 4 — FORM
══════════════════════════════════════════════════════════════ */

const trustPoints = [
  "We map your full lead-to-member flow",
  "We identify your three biggest revenue leaks",
  "We show you what the fix looks like — to the dollar",
  "Zero pitch. No follow-up sequence. Just clarity.",
];

function FormSection() {
  return (
    <section
      id="form"
      style={{
        paddingBlock: "5rem",
        background: "var(--bg-secondary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow behind form */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-10%",
          right: "-5%",
          width: "60%",
          height: "70%",
          background:
            "radial-gradient(ellipse at bottom right, rgba(124,92,252,0.06) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-10%",
          left: "-5%",
          width: "50%",
          height: "60%",
          background:
            "radial-gradient(ellipse at top left, rgba(79,142,255,0.05) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="container-wide"
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "clamp(2rem, 5vw, 5rem)",
          alignItems: "start",
        }}
      >
        {/* Left — pitch column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <FadeInUp>
            <div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span
                  style={{
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    boxShadow: "0 0 6px var(--accent)",
                  }}
                />
                30 minutes · zero commitment
              </span>

              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  color: "var(--text-primary)",
                  marginTop: "0.875rem",
                  maxWidth: "440px",
                }}
              >
                Tell us about your gym. We'll find the gaps.
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "1rem",
                  fontWeight: 300,
                  lineHeight: 1.75,
                  color: "var(--text-secondary)",
                  marginTop: "0.875rem",
                  maxWidth: "420px",
                }}
              >
                Two minutes to fill in. We'll come back with exactly what we'd build,
                what it costs, and the projected return — before any call happens.
              </p>
            </div>
          </FadeInUp>

          {/* What you get */}
          <FadeInUp delay={0.07}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.875rem",
              }}
            >
              {trustPoints.map((p) => (
                <div
                  key={p}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                  }}
                >
                  <div
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: "rgba(79,142,255,0.10)",
                      border: "0.5px solid rgba(79,142,255,0.25)",
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                      marginTop: "2px",
                    }}
                  >
                    <svg
                      width="9"
                      height="9"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M2 6l3 3 5-5"
                        stroke="var(--accent)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                      fontWeight: 300,
                    }}
                  >
                    {p}
                  </span>
                </div>
              ))}
            </div>
          </FadeInUp>

          {/* Qualifier note */}
          <FadeInUp delay={0.12}>
            <div
              style={{
                background: "var(--bg-card)",
                border: "0.5px solid var(--border)",
                borderRadius: "var(--radius-md)",
                padding: "1rem 1.25rem",
                fontFamily: "var(--font-body)",
                fontSize: "0.8125rem",
                color: "var(--text-muted)",
                lineHeight: 1.7,
                fontWeight: 300,
              }}
            >
              <strong
                style={{ fontWeight: 500, color: "var(--text-secondary)" }}
              >
                Independent US gym owners only.
              </strong>{" "}
              If that's not you, we'll tell you on the call and point you somewhere that
              actually fits.
            </div>
          </FadeInUp>
        </div>

        {/* Right — form */}
        <FadeInUp delay={0.05}>
          <AuditForm />
        </FadeInUp>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   SECTION 5 — CLOSING BANNER
══════════════════════════════════════════════════════════════ */

function ClosingBanner() {
  return (
    <section
      style={{
        paddingBlock: "5rem",
        background: "var(--bg-primary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(79,142,255,0.07) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="container-content"
        style={{ position: "relative", textAlign: "center" }}
      >
        <FadeInUp>
          <div
            style={{
              background: "var(--bg-card)",
              border: "0.5px solid var(--border)",
              borderRadius: "var(--radius-xl)",
              padding: "clamp(2.5rem, 5vw, 5rem) clamp(1.5rem, 4vw, 4rem)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1.5rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Top edge line */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: "20%",
                right: "20%",
                height: "1px",
                background:
                  "linear-gradient(90deg, transparent, var(--accent-violet), transparent)",
              }}
            />

            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                color: "rgba(255,80,80,0.7)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Your competitors are already upgrading their systems.
            </span>

            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.875rem, 4vw, 3.25rem)",
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.08,
                color: "var(--text-primary)",
                maxWidth: "680px",
              }}
            >
              The gym that moves first{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent) 0%, var(--accent-violet) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                wins the market.
              </span>
            </h2>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1.0625rem",
                fontWeight: 300,
                lineHeight: 1.75,
                color: "var(--text-secondary)",
                maxWidth: "520px",
              }}
            >
              The audit is free. The plan is specific to your gym. The only cost is
              the 30 minutes — and you'll know exactly what your systems are worth after it.
            </p>

            <a
              href="#form"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.625rem",
                fontFamily: "var(--font-display)",
                fontSize: "0.9375rem",
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: "#fff",
                background: "var(--accent)",
                border: "none",
                borderRadius: "var(--radius-md)",
                padding: "0.875rem 1.75rem",
                textDecoration: "none",
                cursor: "pointer",
                boxShadow: "0 0 28px rgba(79,142,255,0.30)",
                transition: "background 0.2s, box-shadow 0.2s",
                marginTop: "0.5rem",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#3a7df0";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  "0 0 44px rgba(79,142,255,0.50)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "var(--accent)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  "0 0 28px rgba(79,142,255,0.30)";
              }}
            >
              Book your free strategy call
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                color: "var(--text-muted)",
                letterSpacing: "0.06em",
                marginTop: "0.25rem",
              }}
            >
              INDEPENDENT GYM OWNERS ONLY · USA · ZERO LONG-TERM CONTRACTS
            </p>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

export default Page;
