import { useState, useRef } from "react";
import { CTAButton } from "@/components/ui/CTAButton";
import { FadeInUp } from "@/components/motion/FadeInUp";
import { Check, AlertCircle, Loader2 } from "lucide-react";

/* ─── Config ─────────────────────────────────────────────────────────────── */

const WEBHOOK_URL =
  "https://hamadali113309.app.n8n.cloud/webhook/e6e27340-06ce-487a-b165-18b89a8809a1";

/* ─── Types ──────────────────────────────────────────────────────────────── */

type Status = "idle" | "loading" | "success" | "error";

interface FormPayload {
  name: string;
  email: string;
  phone: string;
  gym_name: string;
  gym_city: string;
  gym_type: string;
  active_type: string;
  bottleneck: string;
}

/* ─── Main Component ─────────────────────────────────────────────────────── */

export function AuditForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload: FormPayload = {
      name:        (data.get("name")        as string).trim(),
      email:       (data.get("email")       as string).trim().toLowerCase(),
      phone:       (data.get("phone")       as string).trim(),
      gym_name:    (data.get("gym_name")    as string).trim(),
      gym_city:    (data.get("gym_city")    as string).trim(),
      gym_type:    (data.get("gym_type")    as string),
      active_type: (data.get("active_type") as string),
      bottleneck:  (data.get("bottleneck")  as string).trim(),
    };

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        // n8n returns 200 on success; anything else is unexpected
        throw new Error(`Server responded with ${res.status}`);
      }

      setStatus("success");
    } catch (err) {
      console.error("[AuditForm] Webhook error:", err);
      setStatus("error");
      setErrorMsg(
        "Something went wrong on our end. Please email us directly at hamad@verio.io or try again."
      );
    }
  }

  /* ── Success state ────────────────────────────────────────────────────── */
  if (status === "success") {
    return (
      <div className="card-base rounded-2xl p-8 md:p-10">
        <FadeInUp className="flex flex-col items-center text-center gap-4 py-8">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-[var(--accent-glow)] text-[var(--accent)]">
            <Check className="h-6 w-6" strokeWidth={2.5} />
          </span>
          <h3 className="text-h3">Request received.</h3>
          <p className="text-[15px] text-[var(--text-secondary)] max-w-[420px]">
            We'll review your gym and reach out within one business day to schedule
            your free 30-minute growth audit.
          </p>
        </FadeInUp>
      </div>
    );
  }

  /* ── Form state ───────────────────────────────────────────────────────── */
  return (
    <div className="card-base rounded-2xl p-8 md:p-10">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
        noValidate
      >
        {/* Header */}
        <FadeInUp>
          <div className="flex flex-col gap-1.5">
            <span className="label-eyebrow !text-[var(--text-muted)]">Step 1 of 1</span>
            <h2 className="text-h2">Tell us about your gym.</h2>
            <p className="text-[15px] text-[var(--text-secondary)] mt-1">
              Two minutes. We'll come back with what we'd build, what it'd cost, and a
              projected return — before any call.
            </p>
          </div>
        </FadeInUp>

        {/* Row 1 — Name + Email */}
        <FadeInUp delay={0.05} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Your name"
            name="name"
            placeholder="Alex Johnson"
            required
            disabled={status === "loading"}
          />
          <Field
            label="Email"
            name="email"
            type="email"
            placeholder="alex@crossfitpeak.com"
            required
            disabled={status === "loading"}
          />
        </FadeInUp>

        {/* Row 2 — Phone + Gym name */}
        <FadeInUp delay={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Phone number"
            name="phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            disabled={status === "loading"}
          />
          <Field
            label="Gym name"
            name="gym_name"
            placeholder="CrossFit Peak"
            required
            disabled={status === "loading"}
          />
        </FadeInUp>

        {/* Row 3 — City */}
        <FadeInUp delay={0.1}>
          <Field
            label="City, State"
            name="gym_city"
            placeholder="Austin, TX"
            required
            disabled={status === "loading"}
          />
        </FadeInUp>

        {/* Gym type */}
        <FadeInUp delay={0.12}>
          <Select
            label="Gym type"
            name="gym_type"
            required
            disabled={status === "loading"}
            options={[
              "CrossFit",
              "MMA / Boxing",
              "Boutique fitness",
              "Pilates / Yoga",
              "Performance training",
              "Other",
            ]}
          />
        </FadeInUp>

        {/* Active members */}
        <FadeInUp delay={0.15}>
          <Select
            label="Active members"
            name="active_type"
            required
            disabled={status === "loading"}
            options={["< 100", "100–250", "250–500", "500–1000", "1000+"]}
          />
        </FadeInUp>

        {/* Bottleneck */}
        <FadeInUp delay={0.18}>
          <label className="flex flex-col gap-2">
            <span className="text-[13px] font-medium text-[var(--text-primary)]">
              What's the biggest growth bottleneck right now?
            </span>
            <textarea
              name="bottleneck"
              rows={4}
              required
              disabled={status === "loading"}
              className="rounded-md bg-[var(--bg-primary)] border border-[var(--border)] px-3.5 py-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none disabled:opacity-50"
              placeholder="Leads going cold, members quitting silently, no time for follow-up…"
            />
          </label>
        </FadeInUp>

        {/* Error banner */}
        {status === "error" && (
          <FadeInUp>
            <div
              className="flex items-start gap-3 rounded-md border px-4 py-3"
              style={{
                background: "rgba(255,80,80,0.06)",
                borderColor: "rgba(255,80,80,0.25)",
              }}
            >
              <AlertCircle
                className="h-4 w-4 mt-0.5 flex-shrink-0"
                style={{ color: "rgba(255,80,80,0.8)" }}
              />
              <p
                className="text-[13px] leading-relaxed"
                style={{ color: "rgba(255,80,80,0.9)" }}
              >
                {errorMsg}
              </p>
            </div>
          </FadeInUp>
        )}

        {/* Submit */}
        <FadeInUp delay={0.22} className="pt-2">
          <CTAButton
            type="submit"
            size="lg"
            fullWidth
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending…
              </span>
            ) : (
              "Request free audit"
            )}
          </CTAButton>
          <p className="text-[12px] text-[var(--text-muted)] text-center mt-3">
            No obligation. We respond in under 24 hours.
          </p>
        </FadeInUp>
      </form>
    </div>
  );
}

/* ─── Field ──────────────────────────────────────────────────────────────── */

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  disabled,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[13px] font-medium text-[var(--text-primary)]">
        {label}
        {required && (
          <span style={{ color: "var(--accent)", marginLeft: "2px" }}>*</span>
        )}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        disabled={disabled}
        placeholder={placeholder}
        className="rounded-md bg-[var(--bg-primary)] border border-[var(--border)] px-3.5 py-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors disabled:opacity-50"
      />
    </label>
  );
}

/* ─── Select ─────────────────────────────────────────────────────────────── */

function Select({
  label,
  name,
  options,
  required,
  disabled,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[13px] font-medium text-[var(--text-primary)]">
        {label}
        {required && (
          <span style={{ color: "var(--accent)", marginLeft: "2px" }}>*</span>
        )}
      </span>
      <select
        name={name}
        defaultValue=""
        required={required}
        disabled={disabled}
        className="rounded-md bg-[var(--bg-primary)] border border-[var(--border)] px-3.5 py-3 text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] transition-colors disabled:opacity-50"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
