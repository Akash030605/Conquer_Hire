import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Users, Calculator, Settings, Truck, Briefcase, Headphones, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/services/non-it-hiring")({
  head: () => ({ meta: [{ title: "Non-IT Hiring | HR, Finance, Operations, Sales — Conquer Hire" }] }),
  component: NonITPage,
});

const fns = [
  { I: Users, t: "HR & People", d: "TA leaders, HRBPs, L&D, Total Rewards specialists." },
  { I: Calculator, t: "Finance & Accounts", d: "Controllers, FP&A, Audit, Tax, Treasury talent." },
  { I: Settings, t: "Operations", d: "Process leaders, project managers, transformation." },
  { I: Truck, t: "Manufacturing & Supply Chain", d: "Plant heads, SCM, procurement, quality leaders." },
  { I: Briefcase, t: "Sales & BD", d: "Enterprise sales, key accounts, sales engineering." },
  { I: Headphones, t: "Customer Success & Support", d: "CS managers, support leaders, account ops." },
];

function NonITPage() {
  return (
    <>
      <PageHero tag="Non-IT Hiring" title="Business Function" highlight="Talent Solutions" subtitle="Hiring exceptional professionals across the functions that run your business — from finance to field operations." />
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-3 gap-5 relative">
          {fns.map((f, i) => (
            <motion.div key={f.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-6 hover:-translate-y-1 hover:glow-orange-strong transition group">
              <div className="w-12 h-12 rounded-full bg-orange/15 border border-orange/30 flex items-center justify-center mb-4">
                <f.I size={22} className="text-orange" />
              </div>
              <h3 className="font-display font-semibold text-lg">{f.t}</h3>
              <p className="text-sm text-grey-mid mt-2">{f.d}</p>
              <Link to="/contact" className="mt-4 inline-flex items-center gap-1 text-orange text-sm font-semibold group-hover:gap-2 transition-all">
                Learn More <ArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      <section className="section-light py-20">
        <div className="container-x">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-12">A Function-Aligned Hiring Approach</h2>
          <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 border border-slate-200">
            <div className="flex flex-col items-center gap-3">
              {[
                { l: "Chief Function Officer", w: "60%" },
                { l: "Senior Leadership", w: "75%" },
                { l: "Mid-Level Managers", w: "90%" },
                { l: "Individual Contributors", w: "100%" },
              ].map((row) => (
                <div key={row.l} className="rounded-lg px-5 py-4 text-white font-semibold text-center" style={{ width: row.w, background: "linear-gradient(135deg, #0d0d0d, #1d1d1d)", borderTop: "3px solid #e50914" }}>
                  {row.l}
                </div>
              ))}
            </div>
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="btn-primary">Start a Hiring Conversation <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
