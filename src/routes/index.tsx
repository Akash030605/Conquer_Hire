import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, ChevronRight, Brain, Cloud, Users, Crown, Building2,
  TrendingUp, FileCode, Briefcase, CheckCircle2, Sparkles,
  Code2, Heart, Factory, ShoppingBag, Banknote, Boxes,
} from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, LineChart, Line } from "recharts";
import { CountUp } from "@/components/site/CountUp";
import { Particles } from "@/components/site/Particles";
import { SectionHeader } from "@/components/site/SectionHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Conquer Hire | Strategic IT & Enterprise Recruitment Partner India" },
      { name: "description", content: "Strategic staffing and talent solutions across AI, Cloud, GCC, Enterprise, Leadership, and Workforce Scaling. 500+ hires, 50K+ candidate network." },
    ],
  }),
  component: HomePage,
});

const sparkData = [3, 5, 4, 7, 6, 9, 8, 11, 10, 14].map((v, i) => ({ i, v }));
const barData = [4, 7, 6, 9, 11, 8, 13, 10].map((v, i) => ({ i, v }));

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="absolute inset-0 grid-overlay opacity-50" />
        <Particles count={30} />
        <div
          className="absolute -right-32 -top-32 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.25), transparent 70%)" }}
        />
        <div className="container-x relative grid lg:grid-cols-12 gap-10 items-center min-h-[calc(100vh-72px)] py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="label-tag mb-5 inline-flex items-center gap-2">
              <Sparkles size={14} /> AI-Powered Workforce Solutions
            </div>
            <h1 className="font-display font-black text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-white">
              Building <span className="gradient-text-orange">High-Performance</span> Teams for Future-Ready Businesses
            </h1>
            <p className="mt-6 text-lg text-grey-mid max-w-xl">
              Strategic staffing and talent solutions across AI, Cloud, GCC, Enterprise, Leadership, and Workforce Scaling.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                Schedule Hiring Discussion <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-outline">Request Talent Support</Link>
              <Link to="/services" className="btn-ghost">Explore Solutions <ChevronRight size={16} /></Link>
            </div>
          </motion.div>

          {/* Floating dashboard mock */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative h-[480px]"
          >
            <div className="absolute top-2 left-2 right-8 glass-strong rounded-2xl p-5 shadow-depth animate-float">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs text-grey-mid uppercase tracking-wider">Active Pipeline</div>
                  <div className="text-lg font-display font-semibold">Hiring Mandates</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div className="space-y-2.5">
                {[
                  { role: "Sr. ML Engineer", co: "Product Co.", st: "Sourcing", c: "bg-orange/20 text-orange" },
                  { role: "DevOps Lead", co: "GCC", st: "Interviewing", c: "bg-blue-400/20 text-blue-300" },
                  { role: "VP Engineering", co: "FinTech", st: "Offered", c: "bg-green-400/20 text-green-300" },
                ].map((r) => (
                  <div key={r.role} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2.5">
                    <div>
                      <div className="text-sm font-medium">{r.role}</div>
                      <div className="text-xs text-grey-mid">{r.co}</div>
                    </div>
                    <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded ${r.c}`}>{r.st}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute top-[260px] left-0 glass-strong rounded-2xl p-4 shadow-depth animate-float-slow w-[220px]" style={{ animationDelay: "1s" }}>
              <div className="text-xs text-grey-mid uppercase tracking-wider">Placement Rate</div>
              <div className="flex items-end justify-between">
                <div className="text-3xl font-display font-bold gradient-text-orange">92%</div>
                <div className="w-20 h-10">
                  <ResponsiveContainer>
                    <LineChart data={sparkData}>
                      <Line type="monotone" dataKey="v" stroke="#fb923c" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 right-0 glass-strong rounded-2xl p-4 shadow-depth animate-float w-[240px]" style={{ animationDelay: "2s" }}>
              <div className="text-xs text-grey-mid uppercase tracking-wider mb-1">Avg. Turnaround</div>
              <div className="text-2xl font-display font-bold text-white mb-2">14 Days</div>
              <div className="h-12">
                <ResponsiveContainer>
                  <BarChart data={barData}>
                    <Bar dataKey="v" fill="#f97316" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-navy-mid border-y border-white/10">
        <div className="container-x py-12 grid grid-cols-2 md:grid-cols-5 gap-8 divide-x divide-white/10">
          {[
            { n: 500, s: "+", l: "Successful Onboardings" },
            { n: 6, s: "+ Yrs", l: "Recruitment Expertise" },
            { n: 50000, s: "+", l: "Candidate Network" },
            { n: 95, s: "%", l: "Client Retention Rate" },
            { n: 14, s: " Days", l: "Avg. Time-to-Hire" },
          ].map((s, i) => (
            <div key={i} className={`px-4 ${i === 0 ? "border-l-0" : ""}`}>
              <div className="font-display font-extrabold text-3xl md:text-4xl gradient-text-orange">
                <CountUp to={s.n} suffix={s.s} />
              </div>
              <div className="mt-1 text-xs md:text-sm text-grey-mid">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CLIENT TRUST */}
      <section className="section-light py-20">
        <div className="container-x">
          <SectionHeader
            light
            title="Trusted by Modern Technology & Enterprise Organizations"
            subtitle="From high-growth startups to global enterprise — we deliver."
          />
          <div className="mt-12 overflow-hidden">
            <div className="flex gap-5 animate-marquee" style={{ width: "max-content" }}>
              {[...Array(2)].flatMap((_, k) =>
                ["LeadSquared", "ConcertAI", "SafeSend", "Morningstar", "Impelsys", "ThoughtFocus"].map((c) => (
                  <div
                    key={`${k}-${c}`}
                    className="group w-[180px] h-[80px] bg-white border border-slate-200 rounded-xl flex items-center justify-center transition hover:-translate-y-1 hover:border-b-orange hover:border-b-2"
                  >
                    <span className="font-display font-bold text-navy text-lg group-hover:text-orange transition">
                      {c}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="gradient-hero relative py-24">
        <div className="absolute inset-0 grid-overlay opacity-40" />
        <div className="container-x relative">
          <SectionHeader tag="What We Do" title="End-to-End Workforce Solutions" subtitle="Specialized hiring practices built for speed, scale, and enterprise complexity." />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { I: Brain, t: "AI & ML Hiring", d: "Sourcing deep-tech talent for AI/ML/GenAI roles" },
              { I: Cloud, t: "Cloud & DevOps", d: "AWS, Azure, GCP, Kubernetes specialists" },
              { I: Users, t: "IT Staffing", d: "Permanent and contract tech talent at scale" },
              { I: Crown, t: "Leadership Hiring", d: "C-suite to VP-level strategic placements" },
              { I: Building2, t: "GCC Hiring", d: "Global Capability Centre talent solutions" },
              { I: TrendingUp, t: "Volume Hiring", d: "Rapid workforce scaling for high-growth orgs" },
              { I: FileCode, t: "Contract Staffing", d: "Flexible engagement models for projects" },
              { I: Briefcase, t: "Non-IT Hiring", d: "HR, Finance, Operations, Sales professionals" },
            ].map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:glow-orange-strong group"
              >
                <div className="w-12 h-12 rounded-full bg-orange/15 border border-orange/30 flex items-center justify-center mb-4 group-hover:bg-orange/25 transition">
                  <s.I size={22} className="text-orange" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{s.t}</h3>
                <p className="text-sm text-grey-mid leading-relaxed">{s.d}</p>
                <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-orange text-sm font-semibold transition-all group-hover:gap-2">
                  Learn more <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="btn-ghost">View All Services <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* WHY CONQUER HIRE */}
      <section className="section-light py-24">
        <div className="container-x grid lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="label-tag mb-3">Why Us</div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-navy leading-tight mb-8">
              Why Organizations Choose Conquer Hire
            </h2>
            {/* Funnel graphic */}
            <div className="space-y-3">
              {[
                { l: "Requirement Intake", w: "100%" },
                { l: "Talent Sourcing", w: "82%" },
                { l: "Screening & Shortlist", w: "55%" },
                { l: "Onboarding", w: "32%" },
              ].map((s, i) => (
                <div key={s.l} className="relative">
                  <div
                    className="h-14 rounded-lg flex items-center px-5 text-white font-semibold shadow-md"
                    style={{
                      width: s.w,
                      background: `linear-gradient(135deg, #0a1628, #1e3a5f)`,
                      borderLeft: "3px solid #f97316",
                    }}
                  >
                    {s.l}
                  </div>
                  {i < 3 && (
                    <div className="ml-6 my-1 h-3 w-px border-l-2 border-dashed border-orange" />
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6">
            {[
              { t: "Strategic Talent Intelligence", d: "Data-driven sourcing with market mapping and competitive benchmarking." },
              { t: "AI-Augmented Screening", d: "Accelerated candidate evaluation using modern assessment frameworks." },
              { t: "Enterprise Hiring Expertise", d: "Deep domain knowledge across IT, GCC, Leadership, and Non-IT verticals." },
              { t: "Speed Without Compromise", d: "Industry-leading 14-day average time-to-hire without quality trade-offs." },
              { t: "Quality Candidate Network", d: "50,000+ pre-vetted professionals across technology and business functions." },
            ].map((f, i) => (
              <motion.div
                key={f.t}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex gap-4 bg-white rounded-xl p-5 border border-slate-200 hover:border-orange/40 hover:shadow-lg transition"
              >
                <div className="w-10 h-10 rounded-full bg-orange flex items-center justify-center shrink-0">
                  <CheckCircle2 size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-navy">{f.t}</h3>
                  <p className="text-sm text-slate-600 mt-1">{f.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-navy py-24 relative">
        <div className="absolute inset-0 grid-overlay opacity-40" />
        <div className="container-x relative">
          <SectionHeader title="Industries We Serve" subtitle="Hiring expertise grounded in vertical knowledge." />
          <div className="mt-12 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
            {[
              { I: Code2, n: "IT Services", d: "Services & GIC partners" },
              { I: Boxes, n: "Product Companies", d: "SaaS & Platforms" },
              { I: Building2, n: "GCCs", d: "Captive & shared services" },
              { I: Banknote, n: "BFSI", d: "Banking, FinTech, Insurance" },
              { I: Heart, n: "Healthcare", d: "HealthTech & Pharma" },
              { I: Factory, n: "Manufacturing", d: "Industry 4.0 talent" },
              { I: ShoppingBag, n: "Retail & E-Comm", d: "D2C & Marketplaces" },
            ].map((c) => (
              <div
                key={c.n}
                className="snap-start shrink-0 w-[240px] h-[280px] glass rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-2 hover:bg-orange/5 transition-all duration-300"
              >
                <c.I size={40} className="text-orange" />
                <div>
                  <h3 className="font-display font-bold text-xl">{c.n}</h3>
                  <p className="text-sm text-grey-mid mt-1">{c.d}</p>
                  <Link to="/services" className="mt-3 inline-flex items-center gap-1 text-orange text-xs font-semibold uppercase tracking-wider">
                    Explore <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS PREVIEW */}
      <section className="section-light py-24">
        <div className="container-x">
          <SectionHeader light title="Workforce Intelligence & Insights" subtitle="Reports, trends, and field-level perspectives from our recruitment teams." />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { c: "AI & Tech", t: "The Rise of AI Hiring: What CTOs Need to Know in 2025", e: "GenAI and ML hiring has shifted from a niche to a mainstream priority." },
              { c: "GCC Hiring", t: "GCC Expansion in India: A Talent Acquisition Blueprint", e: "Global Capability Centres are reshaping enterprise India's hiring playbook." },
              { c: "Enterprise HR", t: "Workforce Scaling Without Burning Culture", e: "How to grow headcount fast without sacrificing what makes your team work." },
              { c: "Recruitment", t: "How to Reduce Offer Dropouts by 60%", e: "Practical levers we use across our 500+ placements every year." },
              { c: "Leadership", t: "Leadership Hiring: Why Your Next CXO Should Be Different", e: "Modern leadership demands a new evaluation framework." },
            ].map((a, i) => (
              <motion.article
                key={a.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`bg-white rounded-2xl overflow-hidden border border-slate-200 hover:-translate-y-1 hover:shadow-xl transition group ${i === 0 ? "lg:col-span-2 lg:row-span-1" : ""}`}
              >
                <div className="h-32 group-hover:brightness-110 transition" style={{ background: "linear-gradient(135deg, #0a1628, #f97316)" }}>
                  <div className="p-4 label-tag !text-white">{a.c}</div>
                </div>
                <div className="p-6">
                  <div className="text-xs text-slate-500">May 2026</div>
                  <h3 className="font-display font-semibold text-lg text-navy mt-2 leading-snug">{a.t}</h3>
                  <p className="text-sm text-slate-600 mt-2">{a.e}</p>
                  <Link to="/insights/hiring-trends" className="mt-3 inline-flex items-center gap-1 text-orange text-sm font-semibold">
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-24 overflow-hidden gradient-hero">
        <div className="absolute inset-0 grid-overlay opacity-50" />
        <Particles count={20} />
        <div className="container-x relative text-center">
          <div className="label-tag mb-4">Ready to Scale?</div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white max-w-3xl mx-auto leading-tight">
            Scale Smarter with Conquer Hire
          </h2>
          <p className="text-grey-mid mt-4 max-w-2xl mx-auto text-lg">
            Partner with India's most forward-thinking recruitment and workforce intelligence company.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary">Request Hiring Support <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn-outline">Schedule Consultation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
