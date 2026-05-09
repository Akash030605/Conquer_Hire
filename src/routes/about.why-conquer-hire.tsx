import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { motion } from "framer-motion";
import { Database, Sparkles, Crown, Zap, Network } from "lucide-react";

export const Route = createFileRoute("/about/why-conquer-hire")({
  head: () => ({ meta: [{ title: "Why Choose Conquer Hire | Enterprise Recruitment Excellence" }] }),
  component: WhyPage,
});

const features = [
  { I: Database, t: "Strategic Talent Intelligence", d: "We bring market mapping, competitive benchmarking, and compensation intelligence to every search. Decisions are data-driven, never anecdotal — so you hire with full visibility into the talent landscape." },
  { I: Sparkles, t: "AI-Augmented Screening", d: "Our recruitment workflow combines structured assessments, AI-assisted resume parsing, and rigorous human evaluation. The result: faster shortlists with measurably higher signal-to-noise ratios." },
  { I: Crown, t: "Enterprise Hiring Expertise", d: "From early-stage product teams to global capability centres, we operate across IT, GCC, Leadership and Non-IT verticals. Domain depth means we speak your hiring managers' language." },
  { I: Zap, t: "Speed Without Compromise", d: "An industry-leading 14-day average time-to-hire — powered by an always-warm pipeline, dedicated account teams, and parallel-track sourcing models. Quality is never the trade-off." },
  { I: Network, t: "Quality Candidate Network", d: "50,000+ pre-vetted professionals across technology and business functions, continuously refreshed through community engagement, events, and long-term relationships built since 2021." },
];

function WhyPage() {
  return (
    <>
      <PageHero tag="Why Us" title="Why Organizations Choose" highlight="Conquer Hire" subtitle="Five reasons enterprise hiring leaders trust us with mission-critical mandates." />
      {features.map((f, i) => (
        <section key={f.t} className={i % 2 === 0 ? "bg-navy py-20 relative" : "section-light py-20"}>
          {i % 2 === 0 && <div className="absolute inset-0 grid-overlay opacity-30" />}
          <div className={`container-x grid md:grid-cols-12 gap-10 items-center relative ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:col-span-5 [direction:ltr]"
            >
              <div className={`aspect-square max-w-[320px] rounded-3xl flex items-center justify-center ${i % 2 === 0 ? "glass glow-orange" : "bg-gradient-to-br from-navy to-blue-soft"}`}>
                <f.I size={96} className="text-orange" />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:col-span-7 [direction:ltr]"
            >
              <div className="label-tag mb-2">0{i + 1}</div>
              <h2 className={`font-display font-bold text-3xl md:text-4xl mb-4 ${i % 2 === 0 ? "text-white" : "text-navy"}`}>{f.t}</h2>
              <p className={`text-lg leading-relaxed ${i % 2 === 0 ? "text-grey-mid" : "text-slate-600"}`}>{f.d}</p>
            </motion.div>
          </div>
        </section>
      ))}
    </>
  );
}
