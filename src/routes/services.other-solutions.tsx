import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Crown, Users, FileCode, Building2, Briefcase, ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/services/other-solutions")({
  head: () => ({ meta: [{ title: "Leadership, Volume, Contract & GCC Hiring | Conquer Hire" }] }),
  component: OtherPage,
});

const blocks = [
  { I: Crown, t: "Leadership Hiring", points: ["C-suite, VP, Director-level placements", "Confidential search execution", "Board advisory & succession planning"] },
  { I: Users, t: "Volume Hiring", points: ["100–1000+ position programs", "BPO, operations, retail scale-ups", "Dedicated delivery pods"] },
  { I: FileCode, t: "Contract Staffing", points: ["Project / fixed-term engagements", "Payroll & compliance management", "Flexible billing models"] },
  { I: Building2, t: "GCC Hiring", points: ["Global Capability Centre setup talent", "Engineering, finance, ops, analytics", "Leadership-down hiring programs"] },
  { I: Briefcase, t: "Recruitment Process Support", points: ["Embedded recruiting teams (RPO)", "Talent advisory consulting", "Hiring infrastructure setup"] },
];

function OtherPage() {
  return (
    <>
      <PageHero tag="Other Solutions" title="Specialized" highlight="Workforce Programs" subtitle="From confidential leadership search to volume hiring engines — purpose-built solutions for every workforce challenge." />
      {blocks.map((b, i) => (
        <section key={b.t} className={i % 2 === 0 ? "bg-navy py-20 relative" : "section-light py-20"}>
          {i % 2 === 0 && <div className="absolute inset-0 grid-overlay opacity-30" />}
          <div className="container-x grid md:grid-cols-12 gap-10 items-center relative">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={`md:col-span-5 ${i % 2 === 1 ? "md:order-2" : ""}`}>
              <div className={`aspect-video rounded-3xl flex items-center justify-center ${i % 2 === 0 ? "glass glow-orange" : "bg-gradient-to-br from-navy to-blue-soft"}`}>
                <b.I size={96} className="text-orange" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="md:col-span-7">
              <div className="label-tag mb-2">0{i + 1}</div>
              <h2 className={`font-display font-bold text-3xl md:text-4xl mb-5 ${i % 2 === 0 ? "text-white" : "text-navy"}`}>{b.t}</h2>
              <ul className="space-y-3">
                {b.points.map((p) => (
                  <li key={p} className="flex gap-3 items-start">
                    <Check size={20} className="text-orange shrink-0 mt-0.5" />
                    <span className={i % 2 === 0 ? "text-grey-mid" : "text-slate-700"}>{p}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className={`${i % 2 === 0 ? "btn-primary" : "btn-primary"} mt-6 inline-flex`}>
                Talk to Us <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </section>
      ))}
    </>
  );
}
