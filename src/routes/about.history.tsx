import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { motion } from "framer-motion";

export const Route = createFileRoute("/about/history")({
  head: () => ({ meta: [{ title: "Our Story | Conquer Hire Company History" }] }),
  component: HistoryPage,
});

const milestones = [
  { y: "2021", t: "Founded", d: "Conquer Hire LLP established in Bengaluru with a mission to transform enterprise recruitment." },
  { y: "2022", t: "IT Hiring Division Launched", d: "Expanded into full-cycle IT staffing across product and services companies." },
  { y: "2023", t: "GCC & Product Hiring", d: "Became a preferred partner for Global Capability Centres and product-led companies." },
  { y: "2024", t: "AI & Enterprise Hiring", d: "Launched specialized AI/ML hiring practice and leadership placement division." },
  { y: "2025", t: "Workforce Scaling Expansion", d: "Scaled operations to serve volume hiring, contract staffing, and pan-India enterprise mandates." },
];

function HistoryPage() {
  return (
    <>
      <PageHero tag="Our Journey" title="Built on" highlight="Trust & Outcomes" subtitle="Five years of growing alongside India's most ambitious technology and enterprise teams." />
      <section className="bg-navy py-24 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x relative">
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange/0 via-orange to-orange/0 -translate-x-1/2" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.y}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className={`relative grid grid-cols-2 gap-8 mb-14 ${i % 2 === 0 ? "" : ""}`}
              >
                <div className={`${i % 2 === 0 ? "" : "col-start-2"}`}>
                  {i % 2 === 0 && (
                    <div className="text-right pr-10">
                      <div className="font-display font-extrabold text-5xl gradient-text-orange">{m.y}</div>
                      <h3 className="font-display font-semibold text-2xl mt-2">{m.t}</h3>
                      <p className="text-grey-mid mt-2">{m.d}</p>
                    </div>
                  )}
                  {i % 2 !== 0 && (
                    <div className="pl-10">
                      <div className="font-display font-extrabold text-5xl gradient-text-orange">{m.y}</div>
                      <h3 className="font-display font-semibold text-2xl mt-2">{m.t}</h3>
                      <p className="text-grey-mid mt-2">{m.d}</p>
                    </div>
                  )}
                </div>
                <div className="absolute left-1/2 top-4 -translate-x-1/2">
                  <div className="w-5 h-5 rounded-full bg-orange ring-4 ring-orange/20 animate-pulse" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
