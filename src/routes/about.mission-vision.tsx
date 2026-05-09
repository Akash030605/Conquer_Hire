import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Shield, Zap, Award } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/about/mission-vision")({
  head: () => ({ meta: [{ title: "Mission & Vision | Conquer Hire" }] }),
  component: MVPage,
});

function MVPage() {
  return (
    <>
      <PageHero tag="Purpose" title="What" highlight="Drives Us" subtitle="Our mission, our vision, and the values that guide every hiring decision we make." />
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x grid md:grid-cols-2 gap-6 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl overflow-hidden">
            <div className="p-6 bg-gradient-to-r from-orange to-orange-glow">
              <div className="label-tag !text-white">Our Mission</div>
              <h2 className="font-display font-bold text-2xl text-white mt-1">Mission</h2>
            </div>
            <div className="p-8">
              <p className="text-lg text-grey-mid leading-relaxed">
                Helping organizations build future-ready, high-performance teams that drive business outcomes — through speed, quality, and deep talent intelligence.
              </p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="glass rounded-2xl overflow-hidden">
            <div className="p-6 bg-gradient-to-r from-navy to-blue-soft">
              <div className="label-tag">Our Vision</div>
              <h2 className="font-display font-bold text-2xl text-white mt-1">Vision</h2>
            </div>
            <div className="p-8">
              <p className="text-lg text-grey-mid leading-relaxed">
                To become India's leading strategic workforce and talent intelligence partner — globally recognized for quality, speed, and impact.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="section-light py-20">
        <div className="container-x">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { I: Shield, t: "Integrity", d: "Honest counsel, transparent communication, and lasting relationships built on trust." },
              { I: Zap, t: "Speed", d: "Operational urgency without sacrificing care — because hiring delays cost businesses." },
              { I: Award, t: "Excellence", d: "A relentless standard for the candidates we present and the experience we deliver." },
            ].map((v) => (
              <div key={v.t} className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-orange/40 hover:-translate-y-1 transition text-center">
                <div className="w-14 h-14 rounded-full bg-orange/10 mx-auto flex items-center justify-center mb-4">
                  <v.I size={28} className="text-orange" />
                </div>
                <h3 className="font-display font-semibold text-xl text-navy">{v.t}</h3>
                <p className="text-slate-600 mt-2">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
