import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ArrowRight, Clock } from "lucide-react";

export const Route = createFileRoute("/insights/hiring-trends")({
  head: () => ({ meta: [{ title: "Hiring Trends 2025 | Workforce Insights — Conquer Hire" }] }),
  component: TrendsPage,
});

const featured = {
  cat: "AI & Tech",
  t: "The Rise of AI Hiring: What CTOs Need to Know in 2025",
  e: "Generative AI has reshaped engineering org design. We break down what's hiring, what's cooling, and the comp benchmarks you need.",
  read: "8 min read",
};

const articles = [
  { cat: "GCC Hiring", color: "bg-orange/20 text-orange", t: "GCC Expansion in India: A Talent Acquisition Blueprint", e: "Tier-2 cities, hybrid org design, and the new GCC compensation curve.", read: "6 min" },
  { cat: "Enterprise HR", color: "bg-blue-400/20 text-blue-300", t: "Workforce Scaling Without Burning Culture", e: "How fast-growing companies retain identity through 3x headcount expansion.", read: "5 min" },
  { cat: "Recruitment", color: "bg-green-400/20 text-green-300", t: "How to Reduce Offer Dropouts by 60%", e: "Offer-stage friction is fixable. Here's our playbook from 500+ closes.", read: "4 min" },
  { cat: "Leadership", color: "bg-orange/20 text-orange", t: "Leadership Hiring: Why Your Next CXO Should Be Different", e: "A new evaluation framework for next-generation enterprise leaders.", read: "7 min" },
  { cat: "Cloud", color: "bg-blue-400/20 text-blue-300", t: "Cloud Talent in 2026: The Multi-Cloud Reality", e: "Why pure AWS specialists are losing to multi-cloud generalists.", read: "5 min" },
];

function TrendsPage() {
  return (
    <>
      <PageHero tag="Hiring Trends" title="Talent Market" highlight="Intelligence" subtitle="Weekly perspectives on India's hiring market — from our recruiters and account teams." />
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x relative">
          {/* Featured */}
          <Link to="/insights/hiring-trends" className="block bg-gradient-to-br from-navy-mid to-blue-soft border border-white/10 rounded-3xl p-10 hover:border-orange/40 transition group mb-10">
            <div className="label-tag mb-3">Featured · {featured.cat}</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white max-w-3xl group-hover:gradient-text-orange transition">
              {featured.t}
            </h2>
            <p className="text-grey-mid mt-4 max-w-2xl text-lg">{featured.e}</p>
            <div className="mt-6 flex items-center gap-4">
              <Link to="/insights/hiring-trends" className="btn-primary">Read Article <ArrowRight size={16} /></Link>
              <span className="inline-flex items-center gap-1 text-grey-mid text-sm"><Clock size={14} /> {featured.read}</span>
            </div>
          </Link>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 [&>*]:mb-5">
            {articles.map((a, i) => (
              <article key={a.t} className="break-inside-avoid glass rounded-2xl p-6 hover:-translate-y-1 hover:glow-orange-strong transition group">
                <div className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-1 rounded ${a.color}`}>{a.cat}</div>
                <div className="text-xs text-grey-mid mt-3">May {2 + i}, 2026</div>
                <h3 className="font-display font-semibold text-xl mt-2 leading-snug group-hover:text-orange transition">{a.t}</h3>
                <p className="text-grey-mid text-sm mt-3 leading-relaxed">{a.e}</p>
                <div className="flex items-center justify-between mt-5">
                  <Link to="/insights/hiring-trends" className="inline-flex items-center gap-1 text-orange text-sm font-semibold">Read Article <ArrowRight size={14} /></Link>
                  <span className="inline-flex items-center gap-1 text-grey-mid text-xs"><Clock size={12} /> {a.read}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
