import { createFileRoute } from "@tanstack/react-router";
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
  const [submittingFor, setSubmittingFor] = useState<string | null>(null);
  const [feedbackFor, setFeedbackFor] = useState<Record<string, string>>({});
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
                          <form
                            className="md:col-span-2 grid md:grid-cols-2 gap-3"
                            onSubmit={async (event) => {
                              event.preventDefault();
                              setFeedbackFor((prev) => ({ ...prev, [j.t]: "" }));
                              setSubmittingFor(j.t);
                              const formData = new FormData(event.currentTarget);
                              const payload = {
                                fullName: String(formData.get("fullName") ?? ""),
                                email: String(formData.get("email") ?? ""),
                                phone: String(formData.get("phone") ?? ""),
                                currentCompany: String(formData.get("currentCompany") ?? ""),
                                experience: String(formData.get("experience") ?? ""),
                                linkedInUrl: String(formData.get("linkedInUrl") ?? ""),
                                message: String(formData.get("message") ?? ""),
                                roleTitle: j.t,
                                department: j.dep,
                                location: j.loc,
                                employmentType: j.type,
                                sourcePath: window.location.pathname,
                                honeypot: String(formData.get("website") ?? ""),
                              };

                              try {
                                const response = await fetch("/api/applications", {
                                  method: "POST",
                                  headers: { "content-type": "application/json" },
                                  body: JSON.stringify(payload),
                                });
                                const result = (await response.json()) as {
                                  ok: boolean;
                                  error?: { message?: string };
                                };
                                if (!response.ok || !result.ok) {
                                  setFeedbackFor((prev) => ({
                                    ...prev,
                                    [j.t]: result.error?.message ?? "Unable to submit application.",
                                  }));
                                  return;
                                }
                                event.currentTarget.reset();
                                setFeedbackFor((prev) => ({
                                  ...prev,
                                  [j.t]: "Application submitted. Our team will contact you soon.",
                                }));
                              } catch {
                                setFeedbackFor((prev) => ({
                                  ...prev,
                                  [j.t]: "Network error. Please try again.",
                                }));
                              } finally {
                                setSubmittingFor(null);
                              }
                            }}
                          >
                            <input required name="fullName" placeholder="Full name" className="w-full bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white placeholder:text-grey-mid focus:border-orange focus:outline-none" />
                            <input required type="email" name="email" placeholder="Email" className="w-full bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white placeholder:text-grey-mid focus:border-orange focus:outline-none" />
                            <input name="phone" placeholder="Phone" className="w-full bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white placeholder:text-grey-mid focus:border-orange focus:outline-none" />
                            <input name="currentCompany" placeholder="Current company (optional)" className="w-full bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white placeholder:text-grey-mid focus:border-orange focus:outline-none" />
                            <input name="experience" placeholder="Experience (e.g. 2 years)" className="w-full bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white placeholder:text-grey-mid focus:border-orange focus:outline-none" />
                            <input name="linkedInUrl" placeholder="LinkedIn URL (optional)" className="w-full bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white placeholder:text-grey-mid focus:border-orange focus:outline-none" />
                            <textarea name="message" rows={3} placeholder="Anything else we should know?" className="md:col-span-2 w-full bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white placeholder:text-grey-mid focus:border-orange focus:outline-none" />
                            <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
                            {feedbackFor[j.t] ? <p className="md:col-span-2 text-sm text-grey-mid">{feedbackFor[j.t]}</p> : null}
                            <button className="btn-primary md:col-span-2 sm:w-fit" type="submit" disabled={submittingFor === j.t}>
                              {submittingFor === j.t ? "Submitting..." : "Apply Now"} <ArrowRight size={16} />
                            </button>
                          </form>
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
