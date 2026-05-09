import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/about/team")({
  head: () => ({ meta: [{ title: "Our Team | Conquer Hire Leadership" }] }),
  component: TeamPage,
});

const team = [
  { n: "Aarav Sharma", r: "Founder & CEO" },
  { n: "Priya Menon", r: "Head of IT Hiring" },
  { n: "Rahul Krishnan", r: "Head of GCC Practice" },
  { n: "Neha Patel", r: "Head of Leadership Hiring" },
  { n: "Vikram Iyer", r: "Director, Operations" },
  { n: "Sanjana Rao", r: "Head of Client Success" },
];

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("");
}

function TeamPage() {
  return (
    <>
      <PageHero tag="Our People" title="Meet the Team Behind" highlight="Every Hire" subtitle="A team of seasoned recruiters, sourcing strategists, and account leaders dedicated to your hiring success." />
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {team.map((m, i) => (
            <motion.div
              key={m.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-8 text-center group hover:-translate-y-1 hover:glow-orange-strong transition"
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-orange to-orange-glow flex items-center justify-center font-display font-bold text-3xl text-white shadow-lg">
                {initials(m.n)}
              </div>
              <h3 className="font-display font-semibold text-xl mt-5">{m.n}</h3>
              <p className="text-grey-mid text-sm mt-1">{m.r}</p>
              <a href="#" className="inline-flex items-center gap-2 text-orange text-sm mt-4 opacity-0 group-hover:opacity-100 transition">
                <Linkedin size={16} /> Connect
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
