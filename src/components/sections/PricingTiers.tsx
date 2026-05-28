import { Check } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/FadeInUp";
import { cn } from "@/lib/utils";

const services = [
 
  {
    name: "AI Automation Systems",
    sub: "For Existing Websites",
    description:
      "We add powerful AI automation layers to your existing website so you never lose leads again.",
    features: [
      "AI sales chatbot integration",
      "WhatsApp automation sequences",
      "Email follow-up automation",
      "Lead qualification system",
      "CRM workflow automation",
      "Missed lead recovery system"
    ],
    cta: "Activate Automation",
    featured: false
  },
   {
    name: "Website + AI Conversion System",
    sub: "Most Popular",
    description:
      "We rebuild outdated gym websites into high-converting AI powered growth systems that turn visitors into booked trials and members.",
    features: [
      "Premium SaaS-level website redesign",
      "AI chatbot (website + Instagram)",
      "CRM setup with pipeline tracking",
      "Automated lead follow-up (Email + WhatsApp)",
      "Booking + inquiry conversion system",
      "Lead tracking dashboard"
    ],
    cta: "Get Conversion System",
    featured: true
  },

  {
    name: "Full Gym Growth System",
    sub: "Complete Infrastructure",
    description:
      "End-to-end digital system for gyms starting from zero with no website, CRM, or automation.",
    features: [
      "Custom high-converting website",
      "Full AI automation stack",
      "CRM + lead management system",
      "Member onboarding workflows",
      "Retention + churn reduction system",
      "Monthly optimization support"
    ],
    cta: "Build Full System",
    featured: false
  }
];

export function PricingTiers() {
  return (
    <section className="section-pad bg-[var(--bg-primary)]">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Solutions"
          title="Choose the system based on your current stage"
          description="No pricing confusion. Just clear systems that grow your gym."
        />

        <Stagger className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6" step={0.12}>
          {services.map((s, index) => (
            <StaggerItem key={s.name}>
              <div
                className={cn(
                  "relative h-full p-8 rounded-2xl border flex flex-col gap-6 transition-all duration-300 hover:scale-[1.02]",
                  s.featured
                    ? "bg-[var(--bg-card)] border-[rgba(182,255,77,0.5)] shadow-[0_0_50px_var(--accent-glow)] md:scale-105 z-10"
                    : "bg-[var(--bg-card)] border-[var(--border)] hover:border-[var(--border-hover)]"
                )}
              >
                {s.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--accent)] text-[var(--accent-dark)] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="font-[var(--font-display)] font-bold text-[20px]">
                    {s.name}
                  </h3>
                  <p className="text-[13px] text-[var(--text-muted)] mt-1">
                    {s.sub}
                  </p>
                  <p className="text-[14px] text-[var(--text-secondary)] mt-3 leading-relaxed">
                    {s.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-3 flex-1">
                  {s.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-[14px] text-[var(--text-secondary)]"
                    >
                      <Check className="h-4 w-4 text-[var(--accent)] mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[var(--border)]">
                  <CTAButton
                    to="/contact"
                    variant={s.featured ? "primary" : "secondary"}
                    fullWidth
                  >
                    {s.cta}
                  </CTAButton>

                  <p className="text-[12px] text-[var(--text-muted)] text-center mt-3">
                    Strategy-first system build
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
// import { Check } from "lucide-react";
// import { CTAButton } from "@/components/ui/CTAButton";
// import { SectionHeader } from "@/components/ui/SectionHeader";
// import { Stagger, StaggerItem } from "@/components/motion/FadeInUp";
// import { cn } from "@/lib/utils";

// const tiers = [
//   {
//     name: "Foundation",
//     price: "$2,400",
//     cadence: "/ month",
//     sub: "For gyms doing $30k–$80k MRR",
//     features: [
//       "AI lead intake (SMS, email, IG)",
//       "Auto-booking workflow",
//       "Lead-to-tour reporting",
//       "Monthly performance review",
//     ],
//     cta: "Start with Foundation",
//     featured: false,
//   },
//   {
//     name: "Growth OS",
//     price: "$4,800",
//     cadence: "/ month",
//     sub: "Most gyms start here",
//     features: [
//       "Everything in Foundation",
//       "Member retention loop",
//       "Churn risk detection",
//       "Automated win-back campaigns",
//       "Bi-weekly strategy calls",
//       "Priority support",
//     ],
//     cta: "Book audit for Growth OS",
//     featured: true,
//   },
//   {
//     name: "Operator",
//     price: "Custom",
//     cadence: "",
//     sub: "Multi-location & franchises",
//     features: [
//       "Everything in Growth OS",
//       "Multi-location dashboard",
//       "Custom integrations",
//       "Dedicated growth strategist",
//       "Quarterly on-site reviews",
//     ],
//     cta: "Talk to founder",
//     featured: false,
//   },
// ];

// export function PricingTiers() {
//   return (
//     <section className="section-pad bg-[var(--bg-primary)]">
//       <div className="container-wide">
//         <SectionHeader
//           eyebrow="Investment"
//           title="Pricing built for owners. Not for agencies."
//           description="Monthly retainer. No long-term contracts. Cancel anytime — though no client has in 18 months."
//         />
//         <Stagger className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-5" step={0.1}>
//           {tiers.map((t) => (
//             <StaggerItem key={t.name}>
//               <div
//                 className={cn(
//                   "h-full p-8 rounded-xl flex flex-col gap-6 border transition-colors",
//                   t.featured
//                     ? "bg-[var(--bg-card)] border-[rgba(182,255,77,0.35)] shadow-[0_0_40px_var(--accent-glow)]"
//                     : "bg-[var(--bg-card)] border-[var(--border)] hover:border-[var(--border-hover)]"
//                 )}
//               >
//                 <div className="flex items-center justify-between">
//                   <h3 className="font-[var(--font-display)] font-bold text-[20px]">{t.name}</h3>
//                   {t.featured && (
//                     <span className="rounded-full bg-[var(--accent)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--accent-dark)]">
//                       Most picked
//                     </span>
//                   )}
//                 </div>
//                 <div>
//                   <div className="flex items-baseline gap-1">
//                     <span className="font-[var(--font-display)] font-bold text-[40px] tracking-tight">
//                       {t.price}
//                     </span>
//                     <span className="text-[14px] text-[var(--text-muted)]">{t.cadence}</span>
//                   </div>
//                   <div className="text-[13px] text-[var(--text-secondary)] mt-1">{t.sub}</div>
//                 </div>
//                 <ul className="flex flex-col gap-3 flex-1">
//                   {t.features.map((f) => (
//                     <li key={f} className="flex items-start gap-2.5 text-[14px] text-[var(--text-secondary)]">
//                       <Check className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" strokeWidth={2.5} />
//                       <span>{f}</span>
//                     </li>
//                   ))}
//                 </ul>
//                 <div className="pt-4 border-t border-[var(--border)]">
//                   <CTAButton
//                     to="/contact"
//                     variant={t.featured ? "primary" : "secondary"}
//                     fullWidth
//                   >
//                     {t.cta}
//                   </CTAButton>
//                   <p className="text-[12px] text-[var(--text-muted)] text-center mt-3">
//                     No long-term contracts
//                   </p>
//                 </div>
//               </div>
//             </StaggerItem>
//           ))}
//         </Stagger>
//       </div>
//     </section>
//   );
// }



// src/components/sections/PricingTiers.tsx
// import { Check } from "lucide-react";
// import { CTAButton } from "@/components/ui/CTAButton";
// import { SectionHeader } from "@/components/ui/SectionHeader";
// import { Stagger, StaggerItem } from "@/components/motion/FadeInUp";
// import { motion } from "framer-motion";
// import { cn } from "@/lib/utils";

// /* ─── Data ───────────────────────────────────────────────────────────────── */

// const tiers = [
//   {
//     name: "Foundation",
//     price: "$2,400",
//     cadence: "/ month",
//     sub: "For gyms doing $30k–$80k MRR",
//     features: [
//       "AI lead intake (SMS, email, IG)",
//       "Auto-booking workflow",
//       "Lead-to-tour reporting",
//       "Monthly performance review",
//     ],
//     cta: "Start with Foundation",
//     featured: false,
//     accent: "var(--accent)",
//     glow: "rgba(79,142,255,0.06)",
//   },
//   {
//     name: "Growth OS",
//     price: "$4,800",
//     cadence: "/ month",
//     sub: "Most gyms start here",
//     features: [
//       "Everything in Foundation",
//       "Member retention loop",
//       "Churn risk detection",
//       "Automated win-back campaigns",
//       "Bi-weekly strategy calls",
//       "Priority support",
//     ],
//     cta: "Book audit for Growth OS",
//     featured: true,
//     accent: "var(--accent-violet)",
//     glow: "rgba(124,92,252,0.08)",
//   },
//   {
//     name: "Operator",
//     price: "Custom",
//     cadence: "",
//     sub: "Multi-location & franchises",
//     features: [
//       "Everything in Growth OS",
//       "Multi-location dashboard",
//       "Custom integrations",
//       "Dedicated growth strategist",
//       "Quarterly on-site reviews",
//     ],
//     cta: "Talk to founder",
//     featured: false,
//     accent: "var(--accent-cyan)",
//     glow: "rgba(0,212,255,0.06)",
//   },
// ];

// /* ─── Component ──────────────────────────────────────────────────────────── */

// export function PricingTiers() {
//   return (
//     <section
//       className="section-pad"
//       style={{ background: "var(--bg-secondary)" }}
//     >
//       <div className="container-wide">
//         <SectionHeader
//           eyebrow="Investment"
//           title="Pricing built for owners."
//           description="Monthly retainer. No long-term contracts. Cancel anytime — though no client has in 18 months."
//         />

//         <Stagger
//           className=""
//           style={{
//             marginTop: "4rem",
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
//             gap: "1.25rem",
//           }}
//           step={0.09}
//         >
//           {tiers.map((t) => (
//             <StaggerItem key={t.name}>
//               <PricingCard tier={t} />
//             </StaggerItem>
//           ))}
//         </Stagger>

//         <p
//           style={{
//             textAlign: "center",
//             fontFamily: "var(--font-mono)",
//             fontSize: "0.6875rem",
//             color: "var(--text-muted)",
//             letterSpacing: "0.06em",
//             marginTop: "2rem",
//           }}
//         >
//           ALL PLANS · No long-term contracts · Full system ownership · USA gyms only
//         </p>
//       </div>
//     </section>
//   );
// }

// /* ─── Pricing Card ───────────────────────────────────────────────────────── */

// interface Tier {
//   name: string;
//   price: string;
//   cadence: string;
//   sub: string;
//   features: string[];
//   cta: string;
//   featured: boolean;
//   accent: string;
//   glow: string;
// }

// function PricingCard({ tier: t }: { tier: Tier }) {
//   return (
//     <motion.div
//       whileHover={
//         !t.featured
//           ? { borderColor: t.accent.replace("var(", "").replace(")", "") }
//           : {}
//       }
//       style={{
//         height: "100%",
//         padding: "2rem",
//         borderRadius: "var(--radius-lg)",
//         display: "flex",
//         flexDirection: "column",
//         gap: "1.75rem",
//         border: t.featured
//           ? `1px solid ${t.accent}55`
//           : "0.5px solid var(--border)",
//         background: t.featured
//           ? `linear-gradient(160deg, ${t.glow} 0%, var(--bg-card) 60%)`
//           : "var(--bg-card)",
//         boxShadow: t.featured ? `0 0 60px ${t.glow}, 0 0 120px ${t.glow}` : "none",
//         position: "relative",
//         overflow: "hidden",
//         transition: "border-color 0.2s ease, box-shadow 0.2s ease",
//       }}
//     >
//       {/* Featured ambient glow */}
//       {t.featured && (
//         <div
//           aria-hidden="true"
//           style={{
//             position: "absolute",
//             top: "-30%",
//             left: "50%",
//             transform: "translateX(-50%)",
//             width: "200%",
//             height: "60%",
//             background: `radial-gradient(ellipse at top, ${t.glow} 0%, transparent 65%)`,
//             pointerEvents: "none",
//           }}
//         />
//       )}

//       {/* Top edge line */}
//       {t.featured && (
//         <div
//           aria-hidden="true"
//           style={{
//             position: "absolute",
//             top: 0,
//             left: "20%",
//             right: "20%",
//             height: "1px",
//             background: `linear-gradient(90deg, transparent, ${t.accent}, transparent)`,
//           }}
//         />
//       )}

//       {/* Header */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "flex-start",
//           justifyContent: "space-between",
//           gap: "1rem",
//         }}
//       >
//         <h3
//           style={{
//             fontFamily: "var(--font-display)",
//             fontSize: "1.125rem",
//             fontWeight: 700,
//             letterSpacing: "-0.02em",
//             color: "var(--text-primary)",
//           }}
//         >
//           {t.name}
//         </h3>
//         {t.featured && (
//           <span
//             style={{
//               fontFamily: "var(--font-mono)",
//               fontSize: "0.625rem",
//               fontWeight: 500,
//               letterSpacing: "0.1em",
//               textTransform: "uppercase",
//               color: t.accent,
//               background: `${t.accent}18`,
//               border: `0.5px solid ${t.accent}44`,
//               borderRadius: "100px",
//               padding: "3px 10px",
//               whiteSpace: "nowrap",
//             }}
//           >
//             Most picked
//           </span>
//         )}
//       </div>

//       {/* Price */}
//       <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
//         <div style={{ display: "flex", alignItems: "baseline", gap: "0.375rem" }}>
//           <span
//             style={{
//               fontFamily: "var(--font-display)",
//               fontSize: "clamp(2.25rem, 4vw, 2.75rem)",
//               fontWeight: 700,
//               letterSpacing: "-0.04em",
//               lineHeight: 1,
//               color: "var(--text-primary)",
//             }}
//           >
//             {t.price}
//           </span>
//           {t.cadence && (
//             <span
//               style={{
//                 fontFamily: "var(--font-mono)",
//                 fontSize: "0.8125rem",
//                 color: "var(--text-muted)",
//               }}
//             >
//               {t.cadence}
//             </span>
//           )}
//         </div>
//         <p
//           style={{
//             fontFamily: "var(--font-body)",
//             fontSize: "0.8125rem",
//             color: "var(--text-muted)",
//           }}
//         >
//           {t.sub}
//         </p>
//       </div>

//       {/* Features */}
//       <ul
//         style={{
//           display: "flex",
//           flexDirection: "column",
//           gap: "0.75rem",
//           flex: 1,
//         }}
//       >
//         {t.features.map((f) => (
//           <li
//             key={f}
//             style={{
//               display: "flex",
//               alignItems: "flex-start",
//               gap: "0.625rem",
//               fontFamily: "var(--font-body)",
//               fontSize: "0.875rem",
//               color: "var(--text-secondary)",
//               lineHeight: 1.55,
//             }}
//           >
//             <Check
//               style={{
//                 width: "14px",
//                 height: "14px",
//                 color: t.accent,
//                 flexShrink: 0,
//                 marginTop: "2px",
//               }}
//               strokeWidth={2.5}
//             />
//             <span>{f}</span>
//           </li>
//         ))}
//       </ul>

//       {/* CTA */}
//       <div
//         style={{
//           paddingTop: "1.5rem",
//           borderTop: "0.5px solid var(--border)",
//           display: "flex",
//           flexDirection: "column",
//           gap: "0.75rem",
//         }}
//       >
//         <CTAButton
//           to="/contact"
//           variant={t.featured ? "primary" : "secondary"}
//           fullWidth
//         >
//           {t.cta}
//         </CTAButton>
//         <p
//           style={{
//             fontFamily: "var(--font-mono)",
//             fontSize: "0.6875rem",
//             color: "var(--text-muted)",
//             textAlign: "center",
//             letterSpacing: "0.04em",
//           }}
//         >
//           No long-term contracts
//         </p>
//       </div>
//     </motion.div>
//   );
// }
