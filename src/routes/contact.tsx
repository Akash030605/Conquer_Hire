import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Mail, Phone, MapPin, MessageCircle, Linkedin, CheckCircle2, ArrowRight } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact Conquer Hire | Hire Top Tech & Enterprise Talent" }] }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  company: z.string().trim().min(2, "Enter your company name").max(120),
  email: z.string().trim().email("Enter a valid work email").max(160),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  industry: z.string().min(1, "Select an industry"),
  requirement: z.string().min(1, "Select a requirement"),
  positions: z.string().max(20).optional().or(z.literal("")),
  message: z.string().max(1500).optional().or(z.literal("")),
});

function ContactPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const res = schema.safeParse(data);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...res.data,
          sourcePath: window.location.pathname,
          honeypot: typeof data.website === "string" ? data.website : "",
        }),
      });
      const payload = (await response.json()) as { ok: boolean; error?: { message?: string } };
      if (!response.ok || !payload.ok) {
        setSubmitError(payload.error?.message ?? "Unable to submit request.");
        return;
      }
      e.currentTarget.reset();
      setSent(true);
    } catch {
      setSubmitError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHero tag="Get in Touch" title="Start a" highlight="Hiring Conversation" subtitle="Tell us your workforce needs — we'll respond within 24 hours." />
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x grid lg:grid-cols-12 gap-8 relative">
          <div className="lg:col-span-7 glass-strong rounded-3xl p-8 md:p-10">
            {sent ? (
              <div className="text-center py-16">
                <CheckCircle2 size={56} className="text-orange mx-auto mb-4" />
                <h3 className="font-display font-bold text-2xl">Thank you!</h3>
                <p className="text-grey-mid mt-2">We'll respond within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Full Name *" name="name" error={errors.name} />
                  <Field label="Company Name *" name="company" error={errors.company} />
                  <Field label="Work Email *" name="email" type="email" error={errors.email} />
                  <Field label="Phone Number" name="phone" type="tel" error={errors.phone} />
                  <SelectField label="Industry *" name="industry" error={errors.industry} options={["IT Services", "Product", "GCC", "BFSI", "Healthcare", "Manufacturing", "Retail", "Other"]} />
                  <SelectField label="Hiring Requirement *" name="requirement" error={errors.requirement} options={["IT Hiring", "Non-IT", "Leadership", "Volume", "Contract", "GCC", "Other"]} />
                </div>
                <Field label="Number of Positions" name="positions" />
                <div>
                  <label className="block text-sm font-semibold mb-2">Message / Details</label>
                  <textarea name="message" rows={4} maxLength={1500} className="w-full bg-white/5 border border-white/15 rounded-md px-4 py-3 text-white placeholder:text-grey-mid focus:border-orange focus:outline-none transition" placeholder="Briefly describe your hiring needs..." />
                </div>
                <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
                {submitError ? <p className="text-sm text-red-400">{submitError}</p> : null}
                <button type="submit" className="btn-primary w-full" disabled={submitting}>
                  {submitting ? "Submitting..." : "Schedule Hiring Discussion"} <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            {[
              { I: Mail, t: "Email", v: "conquerhire@gmail.com", h: "mailto:conquerhire@gmail.com" },
              { I: Phone, t: "Phone", v: "+91 9XXXXXXXXX", h: "tel:+919686866231" },
              { I: MapPin, t: "Office", v: "Bengaluru, Karnataka, India" },
              { I: Linkedin, t: "LinkedIn", v: "/company/conquer-hire", h: "#" },
            ].map((c) => (
              <a key={c.t} href={c.h || "#"} className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/10 transition">
                <div className="w-11 h-11 rounded-full bg-orange/15 border border-orange/30 flex items-center justify-center shrink-0">
                  <c.I size={20} className="text-orange" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-grey-mid">{c.t}</div>
                  <div className="font-semibold">{c.v}</div>
                </div>
              </a>
            ))}
            <a href="https://wa.me/919686866231" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-orange text-white rounded-2xl p-5 font-semibold hover:bg-orange-glow transition">
              <MessageCircle size={22} /> Chat directly on WhatsApp
            </a>
            <div className="glass rounded-2xl p-5 flex items-center gap-3">
              <CheckCircle2 className="text-orange" />
              <div className="text-sm font-semibold">24-Hour Response Promise</div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 h-[260px]">
              <iframe
                src="https://maps.google.com/maps?q=Bengaluru&output=embed"
                title="Conquer Hire Bengaluru"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(0.92) hue-rotate(180deg) saturate(0.6)" }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2">{label}</label>
      <input
        name={name}
        type={type}
        maxLength={200}
        className={`w-full bg-white/5 border rounded-md px-4 py-3 text-white placeholder:text-grey-mid focus:outline-none transition ${
          error ? "border-red-400" : "border-white/15 focus:border-orange"
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

function SelectField({ label, name, options, error }: { label: string; name: string; options: string[]; error?: string }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2">{label}</label>
      <select
        name={name}
        defaultValue=""
        className={`w-full bg-white/5 border rounded-md px-4 py-3 text-white focus:outline-none transition ${
          error ? "border-red-400" : "border-white/15 focus:border-orange"
        }`}
      >
        <option value="" disabled>Select...</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-navy text-white">{o}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
