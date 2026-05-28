// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { ArrowRight, Inbox, Brain, MessageCircle, CalendarCheck } from "lucide-react";
// import { SectionHeader } from "@/components/ui/SectionHeader";

// gsap.registerPlugin(ScrollTrigger);

// const nodes = [
//   { icon: Inbox, label: "Capture", sub: "All channels" },
//   { icon: Brain, label: "Qualify", sub: "AI scoring" },
//   { icon: MessageCircle, label: "Engage", sub: "2-way SMS" },
//   { icon: CalendarCheck, label: "Book", sub: "Auto calendar" },
// ];

// export function WorkflowDiagram() {
//   const ref = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     if (reduced) return;

//     const ctx = gsap.context(() => {
//       gsap.from(".wf-node", {
//         opacity: 0,
//         y: 24,
//         duration: 0.5,
//         stagger: 0.12,
//         ease: "power3.out",
//         scrollTrigger: { trigger: el, start: "top 70%", once: true },
//       });
//       gsap.fromTo(
//         ".wf-line",
//         { scaleX: 0 },
//         {
//           scaleX: 1,
//           duration: 0.9,
//           ease: "power3.inOut",
//           stagger: 0.12,
//           transformOrigin: "left center",
//           scrollTrigger: { trigger: el, start: "top 65%", once: true },
//         }
//       );
//     }, el);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section className="section-pad bg-[var(--bg-primary)]">
//       <div className="container-wide">
//         <SectionHeader
//           eyebrow="The flow"
//           title="How a lead becomes a member."
//           description="Every interaction logged, scored, and routed automatically — from first DM to first class."
//         />
//         <div ref={ref} className="mt-16 card-base rounded-2xl p-8 md:p-12">
//           <div className="flex flex-col lg:flex-row items-stretch gap-4 lg:gap-2">
//             {nodes.map((n, i) => (
//               <div key={n.label} className="flex flex-col lg:flex-row items-center gap-4 lg:gap-2 flex-1">
//                 <div className="wf-node card-base rounded-xl p-5 w-full flex items-center gap-3 lg:flex-col lg:items-start">
//                   <span className="grid h-10 w-10 place-items-center rounded-md bg-[var(--accent-glow)] text-[var(--accent)] shrink-0">
//                     <n.icon className="h-4 w-4" strokeWidth={2} />
//                   </span>
//                   <div className="lg:mt-2">
//                     <div className="font-[var(--font-display)] font-bold text-[15px] text-[var(--text-primary)]">
//                       {n.label}
//                     </div>
//                     <div className="text-[12px] text-[var(--text-muted)]">{n.sub}</div>
//                   </div>
//                 </div>
//                 {i < nodes.length - 1 && (
//                   <div className="wf-line hidden lg:flex items-center px-1 text-[var(--text-muted)] origin-left">
//                     <span className="h-px w-10 bg-[var(--border-hover)]" />
//                     <ArrowRight className="h-3.5 w-3.5 -ml-1" />
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
// src/components/sections/WorkflowDiagram.tsx
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Inbox, Brain, MessageCircle, CalendarCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

/* ─── Data ───────────────────────────────────────────────────────────────── */

const nodes = [
  {
    icon: Inbox,
    label: "Capture",
    sub: "All channels",
    accent: "var(--accent)",
    glow: "rgba(79,142,255,0.10)",
    detail: "SMS · Email · IG DMs · Website form",
  },
  {
    icon: Brain,
    label: "Qualify",
    sub: "AI scoring",
    accent: "var(--accent-violet)",
    glow: "rgba(124,92,252,0.08)",
    detail: "Intent scored → pipeline stage auto-assigned",
  },
  {
    icon: MessageCircle,
    label: "Engage",
    sub: "2-way SMS",
    accent: "var(--accent-cyan)",
    glow: "rgba(0,212,255,0.07)",
    detail: "Personalised follow-ups in under 90 seconds",
  },
  {
    icon: CalendarCheck,
    label: "Book",
    sub: "Auto calendar",
    accent: "var(--accent)",
    glow: "rgba(79,142,255,0.10)",
    detail: "Trial slots filled without any manual outreach",
  },
];

/* ─── Component ──────────────────────────────────────────────────────────── */

export function WorkflowDiagram() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".wf-node", {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      });
      gsap.fromTo(
        ".wf-line",
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.7,
          ease: "power3.inOut",
          stagger: 0.14,
          transformOrigin: "left center",
          scrollTrigger: { trigger: el, start: "top 65%", once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      style={{
        paddingBlock: "5rem",
        background: "var(--bg-secondary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(79,142,255,0.04) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-wide relative">
        <SectionHeader
          eyebrow="The flow"
          title="How a lead becomes a member."
          description="Every interaction logged, scored, and routed automatically — from first DM to first class."
        />

        <div
          ref={ref}
          style={{
            marginTop: "3.5rem",
            background: "var(--bg-card)",
            border: "0.5px solid var(--border)",
            borderRadius: "var(--radius-xl)",
            padding: "clamp(1.5rem, 3vw, 3rem)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Top accent line */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: "20%",
              right: "20%",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, var(--accent), transparent)",
            }}
          />

          {/* Nodes */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {/* Mobile: stacked list */}
            <div
              className="lg:hidden"
              style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
            >
              {nodes.map((n, i) => (
                <MobileNode key={n.label} node={n} index={i} />
              ))}
            </div>

            {/* Desktop: horizontal row */}
            <div
              className="hidden lg:flex"
              style={{
                alignItems: "stretch",
                gap: "0.5rem",
              }}
            >
              {nodes.map((n, i) => (
                <DesktopNode
                  key={n.label}
                  node={n}
                  index={i}
                  isLast={i === nodes.length - 1}
                />
              ))}
            </div>
          </div>

          {/* Footer meta */}
          <div
            style={{
              marginTop: "2rem",
              paddingTop: "1.25rem",
              borderTop: "0.5px solid var(--border)",
              display: "flex",
              flexWrap: "wrap",
              gap: "1.5rem",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                color: "var(--text-muted)",
                letterSpacing: "0.06em",
              }}
            >
              FULLY AUTOMATED · RUNS 24/7 · ZERO MANUAL INPUT REQUIRED
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <div
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "var(--accent)",
                  boxShadow: "0 0 8px var(--accent)",
                  animation: "pulse 2s ease infinite",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  color: "var(--accent)",
                  letterSpacing: "0.05em",
                }}
              >
                Live
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}

/* ─── Node types ─────────────────────────────────────────────────────────── */

interface FlowNode {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  sub: string;
  accent: string;
  glow: string;
  detail: string;
}

function DesktopNode({
  node: n,
  index: i,
  isLast,
}: {
  node: FlowNode;
  index: number;
  isLast: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        flex: 1,
        gap: "0.5rem",
      }}
    >
      {/* Card */}
      <div
        className="wf-node"
        style={{
          flex: 1,
          background: "var(--bg-secondary)",
          border: "0.5px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: "1.25rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        {/* Step number */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "var(--radius-md)",
              background: n.glow,
              border: "0.5px solid var(--border)",
              display: "grid",
              placeItems: "center",
              color: n.accent,
            }}
          >
            <n.icon className="h-4 w-4" strokeWidth={1.5} />
          </div>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.5625rem",
              color: "var(--text-muted)",
              letterSpacing: "0.05em",
            }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Text */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.9375rem",
              fontWeight: 600,
              letterSpacing: "-0.01em",
              color: "var(--text-primary)",
              marginBottom: "0.25rem",
            }}
          >
            {n.label}
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              color: n.accent,
              letterSpacing: "0.03em",
              marginBottom: "0.5rem",
            }}
          >
            {n.sub}
          </div>
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              lineHeight: 1.6,
              fontWeight: 300,
            }}
          >
            {n.detail}
          </div>
        </div>
      </div>

      {/* Arrow connector */}
      {!isLast && (
        <div
          className="wf-line"
          style={{
            display: "flex",
            alignItems: "center",
            flexShrink: 0,
            color: "var(--text-muted)",
          }}
        >
          <div
            style={{
              width: "24px",
              height: "1px",
              background: "var(--border-hover)",
            }}
          />
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            style={{ marginLeft: "-1px" }}
          >
            <path
              d="M1 5h8M5 1l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

function MobileNode({
  node: n,
  index: i,
}: {
  node: FlowNode;
  index: number;
}) {
  return (
    <div
      className="wf-node"
      style={{
        display: "flex",
        gap: "1rem",
        alignItems: "flex-start",
        background: "var(--bg-secondary)",
        border: "0.5px solid var(--border)",
        borderRadius: "var(--radius-md)",
        padding: "1rem",
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "var(--radius-md)",
          background: n.glow,
          border: "0.5px solid var(--border)",
          display: "grid",
          placeItems: "center",
          color: n.accent,
          flexShrink: 0,
        }}
      >
        <n.icon className="h-4 w-4" strokeWidth={1.5} />
      </div>

      <div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "0.625rem",
            marginBottom: "0.25rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.9375rem",
              fontWeight: 600,
              color: "var(--text-primary)",
            }}
          >
            {n.label}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.625rem",
              color: n.accent,
              letterSpacing: "0.04em",
            }}
          >
            {n.sub}
          </span>
        </div>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.8125rem",
            color: "var(--text-muted)",
            lineHeight: 1.6,
            fontWeight: 300,
          }}
        >
          {n.detail}
        </p>
      </div>
    </div>
  );
}

