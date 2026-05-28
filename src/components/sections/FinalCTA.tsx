// import { FadeInUp } from "@/components/motion/FadeInUp";
// import { CTAButton } from "@/components/ui/CTAButton";

// export function FinalCTA() {
//   return (
//     <section className="section-pad bg-[var(--bg-primary)] relative overflow-hidden">
//       <div
//         className="absolute inset-0 opacity-[0.06] pointer-events-none"
//         style={{ background: "radial-gradient(ellipse at center, var(--accent) 0%, transparent 60%)" }}
//       />
//       <div className="relative container-content">
//         <div className="card-base rounded-2xl p-10 md:p-16 text-center flex flex-col items-center gap-6">
//           <FadeInUp>
//             <span className="label-eyebrow inline-flex items-center gap-2">
//               <span className="accent-dot" /> 30 minutes · no commitment
//             </span>
//           </FadeInUp>
//           <FadeInUp delay={0.05}>
//             <h2 className="text-h1 max-w-[680px] text-balance">
//               Find out exactly what your gym is leaving on the table.
//             </h2>
//           </FadeInUp>
//           <FadeInUp delay={0.1}>
//             <p className="text-body-lg max-w-[560px]">
//               On the audit call we'll map your lead flow, identify your three biggest revenue
//               leaks, and show you exactly what the fix looks like. No pitch — just clarity.
//             </p>
//           </FadeInUp>
//           <FadeInUp delay={0.15}>
//             <div className="pt-3">
//               <CTAButton to="/contact" size="lg">Book your free audit</CTAButton>
//             </div>
//           </FadeInUp>
//           <FadeInUp delay={0.2}>
//             <div className="text-[12px] text-[var(--text-muted)] pt-2">
//               Independent gym owners only · USA · No long-term contracts
//             </div>
//           </FadeInUp>
//         </div>
//       </div>
//     </section>
//   );
// }
// src/components/sections/FinalCTA.tsx
import { FadeInUp } from "@/components/motion/FadeInUp";
import { CTAButton } from "@/components/ui/CTAButton";

export function FinalCTA() {
  return (
    <section
      className="section-pad"
      style={{ background: "var(--bg-primary)", position: "relative", overflow: "hidden" }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 100%, rgba(79,142,255,0.07) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-content relative">
        <div
          style={{
            background: "var(--bg-card)",
            border: "0.5px solid var(--border)",
            borderRadius: "var(--radius-xl)",
            padding: "clamp(2.5rem, 5vw, 5rem) clamp(1.5rem, 4vw, 4rem)",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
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
              left: "25%",
              right: "25%",
              height: "1px",
              background: "linear-gradient(90deg, transparent, var(--accent), transparent)",
            }}
          />

          {/* Corner glows */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "-40%",
              left: "-10%",
              width: "60%",
              height: "80%",
              background: "radial-gradient(ellipse at top left, rgba(79,142,255,0.06) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "-40%",
              right: "-10%",
              width: "60%",
              height: "80%",
              background: "radial-gradient(ellipse at top right, rgba(124,92,252,0.05) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <FadeInUp>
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
              30 minutes · no commitment
            </span>
          </FadeInUp>

          <FadeInUp delay={0.05}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.75rem, 4vw, 3rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "var(--text-primary)",
                maxWidth: "680px",
              }}
            >
              Find out exactly what your gym is leaving on the table.
            </h2>
          </FadeInUp>

          <FadeInUp delay={0.1}>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1.0625rem",
                fontWeight: 300,
                lineHeight: 1.75,
                color: "var(--text-secondary)",
                maxWidth: "540px",
              }}
            >
              On the audit call we'll map your lead flow, identify your three biggest
              revenue leaks, and show you exactly what the fix looks like.
              No pitch — just clarity.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.15}>
            <div style={{ paddingTop: "0.5rem" }}>
              <CTAButton to="/contact" size="lg">
                Book your free audit
              </CTAButton>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                color: "var(--text-muted)",
                letterSpacing: "0.06em",
              }}
            >
              INDEPENDENT GYM OWNERS ONLY · USA · NO LONG-TERM CONTRACTS
            </p>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
