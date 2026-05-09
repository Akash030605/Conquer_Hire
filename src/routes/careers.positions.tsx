import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useState } from "react";
import { MapPin, Briefcase, ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/careers/positions")({
  head: () => ({ meta: [{ title: "Open Positions | Careers at Conquer Hire" }] }),
  component: PositionsPage,
});

const departments = ["All", "Recruitment", "Sales", "Operations", "Technology", "Internships"] as const;

const jobs = [
  { t: "Talent Acquisition Executive", dep: "Recruitment", loc: "Bengaluru", type: "Full-time", jd: "Source, screen, and place candidates across IT mandates. 1-3 years experience preferred.", req: ["1-3 years TA experience", "Strong sourcing fundamentals", "Excellent communication"] },
  { t: "Senior Recruiter — IT Vertical", dep: "Recruitment", loc: "Bengaluru", type: "Full-time", jd: "Lead end-to-end IT hiring with focus on AI, Cloud, and Data Engineering roles.", req: ["4+ years IT recruitment", "Tech screening expertise", "Client management experience"] },
  { t: "Business Development Manager", dep: "Sales", loc: "Bengaluru / Remote", type: "Full-time", jd: "Build new client relationships across product and GCC accounts.", req: ["3+ years staffing BD", "Enterprise sales background", "Network in tech ecosystem"] },
  { t: "Recruitment Intern (Summer 2025)", dep: "Internships", loc: "Bengaluru", type: "Internship", jd: "Hands-on exposure to enterprise recruitment — sourcing, screening, account support.", req: ["Final year / fresh grad", "Strong English communication", "Eagerness to learn"] },
  { t: "Client Success Executive", dep: "Operations", loc: "Bengaluru", type: "Full-time", jd: "Own client relationships and ensure delivery satisfaction across mandates.", req: ["2+ years account management", "Client-first mindset", "Coordination skills"] },
  { t: "Data Analyst — Recruitment Intelligence", dep: "Technology", loc: "Bengaluru / Remote", type: "Full-time", jd: "Build dashboards, analyze hiring funnels, and surface market intelligence.", req: ["SQL + Python or R", "BI tools (Looker / Tableau)", "Curiosity for hiring data"] },
];

function PositionsPage() {
  const [filter, setFilter] = useState<typeof departments[number]>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const filtered = filter === "All" ? jobs : jobs.filter((j) => j.dep === filter);

  return (
    <>
      <PageHero tag="Open Roles" title="Find Your" highlight="Next Move" subtitle="Six roles open across recruitment, sales, operations, and technology." />
      <section className="bg-navy py-16 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x relative">
          <div className="flex flex-wrap gap-2 mb-8">
            {departments.map((d) => (
              <button
                key={d}
                onClick={() => setFilter(d)}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
                  filter === d ? "bg-orange text-white" : "glass text-grey-mid hover:text-white"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="space-y-4">
            {filtered.map((j) => {
              const isOpen = openId === j.t;
              return (
                <div key={j.t} className="glass rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenId(isOpen ? null : j.t)}
                    className="w-full p-6 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-white/5 transition"
                  >
                    <div className="flex-1 min-w-[240px]">
                      <h3 className="font-display font-semibold text-lg">{j.t}</h3>
                      <div className="flex flex-wrap gap-3 mt-2 text-xs text-grey-mid">
                        <span className="inline-flex items-center gap-1 bg-orange/15 text-orange px-2 py-1 rounded font-semibold uppercase tracking-wider"><Briefcase size={12} /> {j.dep}</span>
                        <span className="inline-flex items-center gap-1"><MapPin size={12} /> {j.loc}</span>
                        <span>{j.type}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="btn-ghost">Apply Now <ArrowRight size={14} /></span>
                      <ChevronDown size={18} className={`transition ${isOpen ? "rotate-180" : ""}`} />
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-white/10"
                      >
                        <div className="p-6 grid md:grid-cols-2 gap-6">
                          <div>
                            <div className="label-tag mb-2">Job Description</div>
                            <p className="text-grey-mid">{j.jd}</p>
                          </div>
                          <div>
                            <div className="label-tag mb-2">Requirements</div>
                            <ul className="space-y-1.5 text-grey-mid">
                              {j.req.map((r) => (
                                <li key={r}>• {r}</li>
                              ))}
                            </ul>
                          </div>
                          <Link to="/contact" className="btn-primary md:col-span-2 sm:w-fit">Apply Now <ArrowRight size={16} /></Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
