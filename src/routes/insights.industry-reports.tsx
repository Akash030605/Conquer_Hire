import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Download, Eye, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export const Route = createFileRoute("/insights/industry-reports")({
  head: () => ({ meta: [{ title: "Industry Reports | Workforce Intelligence — Conquer Hire" }] }),
  component: ReportsPage,
});

const reports = [
  { t: "India IT Talent Market Report", y: "2025", pages: 48, tags: ["IT Hiring", "Compensation", "Demand"] },
  { t: "GCC Hiring Trends & Compensation Benchmark", y: "2025", pages: 36, tags: ["GCC", "Benchmarks"] },
  { t: "AI & Emerging Tech Talent Supply Study", y: "2025", pages: 52, tags: ["AI/ML", "GenAI"] },
  { t: "Leadership Hiring in High-Growth Companies", y: "2025", pages: 28, tags: ["Leadership", "C-suite"] },
];

function MiniChart() {
  const bars = [40, 65, 50, 80, 60, 90, 75];
  return (
    <div className="flex items-end gap-1.5 h-16">
      {bars.map((b, i) => (
        <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-orange to-orange-glow" style={{ height: `${b}%` }} />
      ))}
    </div>
  );
}

function ReportsPage() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState<string | null>(null);
  return (
    <>
      <PageHero tag="Reports" title="Workforce Intelligence" highlight="Reports" subtitle="Annual studies, benchmarks, and deep dives — produced by the Conquer Hire research team." />
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x grid md:grid-cols-2 gap-6 relative">
          {reports.map((r, i) => (
            <motion.div key={r.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="glass rounded-2xl p-7 hover:-translate-y-1 hover:glow-orange-strong transition">
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-lg bg-orange/15 border border-orange/30 flex items-center justify-center">
                  <FileText size={22} className="text-orange" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange bg-orange/10 px-2 py-1 rounded">{r.y}</span>
              </div>
              <MiniChart />
              <h3 className="font-display font-semibold text-xl mt-5 leading-snug">{r.t}</h3>
              <div className="mt-2 text-xs text-grey-mid">{r.pages} pages · PDF</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {r.tags.map((tg) => (
                  <span key={tg} className="text-[11px] text-grey-mid border border-white/10 rounded px-2 py-0.5">{tg}</span>
                ))}
              </div>
              <div className="mt-6 flex gap-2">
                <button className="btn-primary text-sm py-2.5">
                  <Download size={14} /> Download
                </button>
                <button className="btn-outline text-sm py-2.5">
                  <Eye size={14} /> Preview
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <section className="section-light py-16">
        <div className="container-x">
          <div className="bg-gradient-to-r from-navy to-blue-soft rounded-3xl p-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display font-bold text-2xl md:text-3xl text-white">Stay ahead with workforce intelligence.</h3>
              <p className="text-grey-mid mt-2">Get our quarterly reports and trend briefings — straight to your inbox.</p>
            </div>
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={async (e) => {
                e.preventDefault();
                setResultMessage(null);
                setSubmitting(true);
                try {
                  const response = await fetch("/api/newsletter/subscribe", {
                    method: "POST",
                    headers: { "content-type": "application/json" },
                    body: JSON.stringify({
                      email,
                      sourcePath: window.location.pathname,
                      honeypot: "",
                    }),
                  });
                  const payload = (await response.json()) as { ok: boolean; error?: { message?: string } };
                  if (!response.ok || !payload.ok) {
                    setResultMessage(payload.error?.message ?? "Subscription failed.");
                    return;
                  }
                  setEmail("");
                  setResultMessage("Subscribed successfully.");
                } catch {
                  setResultMessage("Network error. Please try again.");
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="flex-1 bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white placeholder:text-grey-mid focus:border-orange focus:outline-none" />
              <button type="submit" className="btn-primary" disabled={submitting}>{submitting ? "Subscribing..." : "Subscribe"}</button>
            </form>
            {resultMessage ? <p className="text-sm text-grey-mid md:col-span-2">{resultMessage}</p> : null}
          </div>
        </div>
      </section>
    </>
  );
}
