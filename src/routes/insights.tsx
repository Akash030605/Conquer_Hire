import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/insights")({
  head: () => ({ meta: [{ title: "Insights | Workforce Intelligence — Conquer Hire" }] }),
  component: InsightsLayout,
});

function InsightsLayout() {
  const loc = useLocation();
  const isRoot = loc.pathname === "/insights" || loc.pathname === "/insights/";
  if (!isRoot) return <Outlet />;
  return (
    <>
      <PageHero tag="Insights" title="Workforce" highlight="Intelligence Hub" subtitle="Reports, hiring trends, and field-level perspectives from our recruitment teams across India." />
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x grid md:grid-cols-2 gap-6 relative">
          {[
            { t: "Hiring Trends", d: "Weekly market intelligence on talent supply, compensation, and demand shifts.", to: "/insights/hiring-trends" },
            { t: "Industry Reports", d: "Deep-dive workforce studies across IT, GCC, and emerging tech.", to: "/insights/industry-reports" },
          ].map((c) => (
            <Link key={c.t} to={c.to} className="glass rounded-2xl p-10 hover:-translate-y-1 hover:glow-orange-strong transition group">
              <h3 className="font-display font-bold text-2xl">{c.t}</h3>
              <p className="text-grey-mid mt-3">{c.d}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-orange font-semibold group-hover:gap-3 transition-all">
                Explore <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
