import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CountUp } from "@/components/site/CountUp";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Conquer Hire LLP | Enterprise Talent Intelligence Company Bengaluru" },
      { name: "description", content: "Strategic workforce partners building high-performance teams for enterprise India since 2021." },
    ],
  }),
  component: AboutLayout,
});

function AboutLayout() {
  const loc = useLocation();
  const isRoot = loc.pathname === "/about" || loc.pathname === "/about/";
  if (!isRoot) return <Outlet />;
  return (
    <>
      <PageHero
        tag="About Us"
        title="Strategic Workforce Partners for"
        highlight="Enterprise India"
        subtitle="Conquer Hire LLP is a modern talent intelligence company founded to bridge the gap between enterprise hiring needs and exceptional talent across India and global capability centres."
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/about/why-conquer-hire" className="btn-primary">Why Conquer Hire <ArrowRight size={16} /></Link>
          <Link to="/about/team" className="btn-outline">Meet the Team</Link>
        </div>
      </PageHero>

      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x grid md:grid-cols-3 gap-6 relative">
          {[
            { n: 500, s: "+", l: "Successful Hires" },
            { n: 6, s: "+ Years", l: "Of Recruitment Expertise" },
            { n: 50000, s: "+", l: "Candidate Network" },
          ].map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8"
            >
              <div className="font-display font-extrabold text-5xl gradient-text-orange">
                <CountUp to={m.n} suffix={m.s} />
              </div>
              <div className="mt-2 text-grey-mid">{m.l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-light py-20">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { t: "Why Choose Us", to: "/about/why-conquer-hire" },
            { t: "Company History", to: "/about/history" },
            { t: "Mission & Vision", to: "/about/mission-vision" },
            { t: "Our Team", to: "/about/team" },
          ].map((c) => (
            <Link key={c.t} to={c.to} className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-orange/50 hover:-translate-y-1 transition group">
              <h3 className="font-display font-semibold text-lg text-navy">{c.t}</h3>
              <div className="mt-3 inline-flex items-center gap-1 text-orange text-sm font-semibold group-hover:gap-2 transition-all">
                Learn more <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
