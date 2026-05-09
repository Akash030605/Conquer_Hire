import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ArrowRight, Brain, Cloud, Users, Crown, Building2, TrendingUp, FileCode, Briefcase } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Services | IT Staffing, AI Hiring, GCC & Enterprise Workforce Solutions" }] }),
  component: ServicesLayout,
});

const services = [
  { I: Brain, t: "AI & ML Hiring", d: "Sourcing deep-tech talent for AI/ML/GenAI roles", to: "/services/it-hiring" },
  { I: Cloud, t: "Cloud & DevOps", d: "AWS, Azure, GCP, Kubernetes specialists", to: "/services/it-hiring" },
  { I: Users, t: "IT Staffing", d: "Permanent and contract tech talent at scale", to: "/services/it-hiring" },
  { I: Crown, t: "Leadership Hiring", d: "C-suite to VP-level strategic placements", to: "/services/other-solutions" },
  { I: Building2, t: "GCC Hiring", d: "Global Capability Centre talent solutions", to: "/services/other-solutions" },
  { I: TrendingUp, t: "Volume Hiring", d: "Rapid workforce scaling for high-growth orgs", to: "/services/other-solutions" },
  { I: FileCode, t: "Contract Staffing", d: "Flexible engagement models for projects", to: "/services/other-solutions" },
  { I: Briefcase, t: "Non-IT Hiring", d: "HR, Finance, Operations, Sales professionals", to: "/services/non-it-hiring" },
];

function ServicesLayout() {
  const loc = useLocation();
  const isRoot = loc.pathname === "/services" || loc.pathname === "/services/";
  if (!isRoot) return <Outlet />;
  return (
    <>
      <PageHero tag="What We Do" title="End-to-End" highlight="Workforce Solutions" subtitle="From AI engineers to enterprise leadership — specialized hiring practices built for speed, scale, and complexity." />
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {services.map((s) => (
            <Link key={s.t} to={s.to} className="glass rounded-2xl p-6 hover:-translate-y-1 hover:glow-orange-strong transition group">
              <div className="w-12 h-12 rounded-full bg-orange/15 border border-orange/30 flex items-center justify-center mb-4">
                <s.I size={22} className="text-orange" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{s.t}</h3>
              <p className="text-sm text-grey-mid leading-relaxed">{s.d}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-orange text-sm font-semibold group-hover:gap-2 transition-all">
                Learn more <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
