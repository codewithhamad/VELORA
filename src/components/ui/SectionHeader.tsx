// import { FadeInUp } from "@/components/motion/FadeInUp";
// import { cn } from "@/lib/utils";

// interface Props {
//   eyebrow?: string;
//   title: string;
//   description?: string;
//   align?: "left" | "center";
//   className?: string;
// }

// export function SectionHeader({
//   eyebrow,
//   title,
//   description,
//   align = "center",
//   className,
// }: Props) {
//   return (
//     <div
//       className={cn(
//         "max-w-[760px] flex flex-col gap-4",
//         align === "center" ? "mx-auto text-center items-center" : "items-start text-left",
//         className
//       )}
//     >
//       {eyebrow && (
//         <FadeInUp>
//           <span className="label-eyebrow inline-flex items-center gap-2">
//             <span className="accent-dot" />
//             {eyebrow}
//           </span>
//         </FadeInUp>
//       )}
//       <FadeInUp delay={0.05}>
//         <h2 className="text-h2 text-[var(--text-primary)] text-balance">{title}</h2>
//       </FadeInUp>
//       {description && (
//         <FadeInUp delay={0.1}>
//           <p className="text-body-lg text-[var(--text-secondary)] max-w-[560px] text-pretty">
//             {description}
//           </p>
//         </FadeInUp>
//       )}
//     </div>
//   );
// }
// src/components/ui/SectionHeader.tsx
import { FadeInUp } from "@/components/motion/FadeInUp";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center"
          ? "max-w-[720px] mx-auto text-center items-center"
          : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <FadeInUp>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase" as const,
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
                display: "inline-block",
                boxShadow: "0 0 6px var(--accent)",
              }}
            />
            {eyebrow}
          </span>
        </FadeInUp>
      )}

      <FadeInUp delay={0.05}>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: "-0.025em",
            color: "var(--text-primary)",
          }}
        >
          {title}
        </h2>
      </FadeInUp>

      {description && (
        <FadeInUp delay={0.1}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.0625rem",
              fontWeight: 300,
              lineHeight: 1.75,
              color: "var(--text-secondary)",
              maxWidth: "560px",
            }}
          >
            {description}
          </p>
        </FadeInUp>
      )}
    </div>
  );
}
