import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { TrendingUp, Globe, BookOpen, Heart, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({ meta: [{ title: "Careers at Conquer Hire | Join India's Premium Recruitment Brand" }] }),
  component: CareersLayout,
});

function CareersLayout() {
  const loc = useLocation();
  const isRoot = loc.pathname === "/careers" || loc.pathname === "/careers/";
  if (!isRoot) return <Outlet />;
  return (
    <>
      <PageHero tag="Careers" title="Join the Team Building" highlight="India's Best Hiring Company" subtitle="We move fast, learn faster, and build careers — not just jobs. If recruitment excites you, we want to meet you.">
        <div className="flex flex-wrap gap-3">
          <Link to="/careers/positions" className="btn-primary">View Open Roles <ArrowRight size={16} /></Link>
          <Link to="/careers/events" className="btn-outline">Explore Events</Link>
        </div>
      </PageHero>
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {[
            { I: TrendingUp, t: "Fast Growth" },
            { I: Globe, t: "Open Culture" },
            { I: BookOpen, t: "Learning First" },
            { I: Heart, t: "Impact Driven" },
          ].map((c) => (
            <div key={c.t} className="glass rounded-2xl p-6 text-center hover:-translate-y-1 transition">
              <c.I size={28} className="text-orange mx-auto mb-3" />
              <div className="font-display font-semibold">{c.t}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="section-light py-20">
        <div className="container-x grid md:grid-cols-3 gap-5">
          {[
            { t: "Open Positions", d: "Internships & full-time roles", to: "/careers/positions" },
            { t: "Requirements", d: "How we hire — our process", to: "/careers/requirements" },
            { t: "Events at Conquer Hire", d: "Life, culture, and celebrations", to: "/careers/events" },
          ].map((c) => (
            <Link key={c.t} to={c.to} className="bg-white rounded-2xl p-7 border border-slate-200 hover:border-orange/50 hover:-translate-y-1 transition group">
              <h3 className="font-display font-semibold text-xl text-navy">{c.t}</h3>
              <p className="text-slate-600 mt-2">{c.d}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-orange font-semibold group-hover:gap-2 transition-all">
                Explore <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
