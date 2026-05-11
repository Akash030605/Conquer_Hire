import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type DropItem = { label: string; to: string; desc?: string };

const dropdowns: Record<string, { columns: { title?: string; items: DropItem[] }[] }> = {
  About: {
    columns: [
      {
        items: [
          { label: "About Conquer Hire", to: "/about/about-conquer", desc: "What sets us apart" },
          { label: "Company History", to: "/about/history", desc: "Our journey since 2021" },
          { label: "Mission & Vision", to: "/about/mission-vision", desc: "What drives us forward" },
          { label: "Meet the Growth Enablers", to: "/about/team", desc: "The people behind the work" },
          { label: "Why Choose Conquer Hire", to: "/about/why-conquer-hire", desc: "What sets us apart" },
        ],
      },
    ],
  },
  Services: {
    columns: [
      {
        title: "IT Hiring",
        items: [
          { label: "AI & ML Hiring", to: "/services/it-hiring" },
          { label: "Cloud & DevOps", to: "/services/it-hiring" },
          { label: "Data Engineering", to: "/services/it-hiring" },
          { label: "Cybersecurity", to: "/services/it-hiring" },
          { label: "Full Stack Engineering", to: "/services/it-hiring" },
        ],
      },
      {
        title: "Non-IT & Other",
        items: [
          { label: "Leadership Hiring", to: "/services/other-solutions" },
          { label: "Volume Hiring", to: "/services/other-solutions" },
          { label: "GCC Hiring", to: "/services/other-solutions" },
          { label: "Contract Staffing", to: "/services/other-solutions" },
          { label: "Non-IT Hiring", to: "/services/non-it-hiring" },
        ],
      },
    ],
  },
  Insights: {
    columns: [
      {
        items: [
          { label: "Hiring Trends", to: "/insights/hiring-trends", desc: "Market intelligence weekly" },
          { label: "Industry Reports", to: "/insights/industry-reports", desc: "Deep-dive workforce studies" },
        ],
      },
    ],
  },
  Careers: {
    columns: [
      {
        items: [
          { label: "Open Positions", to: "/careers/positions", desc: "Internships & full-time roles" },
          { label: "Requirements", to: "/careers/requirements", desc: "Our hiring process" },
          { label: "Events at Conquer Hire", to: "/careers/events", desc: "Life & culture" },
        ],
      },
    ],
  },
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(13,13,13,0.9)] backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-[88px]">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/assets/conquer-hire-logo.png"
            alt="Conquer Hire"
            className="h-30 w-auto md:h-[10.5rem]"
            loading="eager"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" onMouseLeave={() => setOpen(null)}>
          <Link to="/" className="nav-link" activeOptions={{ exact: true }}>Home</Link>

          {Object.keys(dropdowns).map((key) => (
            <div
              key={key}
              className="relative"
              onMouseEnter={() => setOpen(key)}
            >
              <button className="nav-link flex items-center gap-1">
                {key === "About" ? "About Us" : key} <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {open === key && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
                  >
                    <div className="glass-strong rounded-2xl p-5 shadow-depth flex gap-6 min-w-[320px]">
                      {dropdowns[key].columns.map((col, i) => (
                        <div key={i} className="min-w-[200px]">
                          {col.title && (
                            <div className="label-tag mb-2">{col.title}</div>
                          )}
                          <ul className="space-y-1">
                            {col.items.map((it) => (
                              <li key={it.label}>
                                <Link
                                  to={it.to}
                                  className="block rounded-md px-3 py-2 hover:bg-white/5 transition group"
                                  onClick={() => setOpen(null)}
                                >
                                  <div className="text-sm font-medium text-white group-hover:text-orange-glow transition">
                                    {it.label}
                                  </div>
                                  {it.desc && (
                                    <div className="text-xs text-grey-mid mt-0.5">{it.desc}</div>
                                  )}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          <Link to="/contact" className="nav-link">Contact Us</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn-primary hidden sm:inline-flex">Request Talent</Link>
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobile(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-50 bg-navy-deep lg:hidden overflow-y-auto"
          >
            <div className="container-x flex items-center justify-between h-[88px]">
              <img src="/assets/conquer-hire-logo.png" alt="Conquer Hire" className="h-14 w-auto" />
              <button onClick={() => setMobile(false)} aria-label="Close menu" className="p-2">
                <X size={24} />
              </button>
            </div>
            <div className="container-x py-6 space-y-2">
              <Link to="/" onClick={() => setMobile(false)} className="block py-3 text-lg font-display font-semibold border-b border-white/10">Home</Link>
              {Object.entries(dropdowns).map(([key, val]) => (
                <details key={key} className="border-b border-white/10 group">
                  <summary className="py-3 text-lg font-display font-semibold cursor-pointer flex items-center justify-between">
                    {key === "About" ? "About Us" : key}
                    <ChevronDown size={16} className="group-open:rotate-180 transition" />
                  </summary>
                  <div className="pb-3 pl-2 space-y-1">
                    {val.columns.flatMap((c) => c.items).map((it) => (
                      <Link key={it.label} to={it.to} onClick={() => setMobile(false)} className="block py-2 text-grey-mid hover:text-orange-glow">
                        {it.label}
                      </Link>
                    ))}
                  </div>
                </details>
              ))}
              <Link to="/contact" onClick={() => setMobile(false)} className="block py-3 text-lg font-display font-semibold border-b border-white/10">Contact Us</Link>
              <Link to="/contact" onClick={() => setMobile(false)} className="btn-primary w-full mt-6">Request Talent</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
