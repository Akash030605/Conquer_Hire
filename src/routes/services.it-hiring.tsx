import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Brain, Cloud, Database, ShieldCheck, Layers, Boxes, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";

export const Route = createFileRoute("/services/it-hiring")({
  head: () => ({ meta: [{ title: "IT Hiring | AI, Cloud, Data, Cybersecurity & Full Stack — Conquer Hire" }] }),
  component: ITPage,
});

const specs = [
  { I: Brain, t: "AI & Machine Learning", d: "LLMs, MLOps, Computer Vision, NLP, GenAI Engineers" },
  { I: Cloud, t: "Cloud & DevOps", d: "AWS, Azure, GCP, Terraform, Kubernetes, CI/CD" },
  { I: Database, t: "Data Engineering", d: "Spark, Databricks, Snowflake, dbt, Kafka" },
  { I: ShieldCheck, t: "Cybersecurity", d: "SOC, AppSec, Cloud Security, Compliance" },
  { I: Layers, t: "Full Stack Engineering", d: "React, Node, Java, Python, Microservices" },
  { I: Boxes, t: "SAP / Salesforce / ERP", d: "S/4HANA, CRM, ERP Functional & Technical" },
];

const demand = [
  { skill: "GenAI / LLM", v: 98 },
  { skill: "Cloud (AWS)", v: 92 },
  { skill: "DevOps / SRE", v: 88 },
  { skill: "Data Engg.", v: 85 },
  { skill: "Cybersecurity", v: 81 },
  { skill: "Full Stack", v: 76 },
  { skill: "SAP S/4HANA", v: 64 },
  { skill: "Salesforce", v: 58 },
];

const pipeline = ["Requirement Intake", "Talent Mapping", "Screening", "Client Interview", "Offer & Onboarding"];

function ITPage() {
  return (
    <>
      <PageHero tag="IT Hiring" title="Enterprise" highlight="IT Talent Acquisition" subtitle="Specialized recruiters, deep technology coverage, and a proven hiring model trusted by product companies, services firms, and GCCs.">
        <Link to="/contact" className="btn-outline">Discuss Your Requirement <ArrowRight size={16} /></Link>
      </PageHero>

      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x relative">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-10">Our IT Specializations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {specs.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-6 hover:glow-orange-strong hover:-translate-y-1 transition"
              >
                <div className="w-12 h-12 rounded-full bg-orange/15 border border-orange/30 flex items-center justify-center mb-4">
                  <s.I size={22} className="text-orange" />
                </div>
                <h3 className="font-display font-semibold text-lg">{s.t}</h3>
                <p className="text-sm text-grey-mid mt-2">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-mid py-20 relative">
        <div className="container-x">
          <div className="label-tag mb-2">Market Pulse</div>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-10">Top Tech Skill Demand — 2025</h2>
          <div className="glass rounded-2xl p-6 h-[420px]">
            <ResponsiveContainer>
              <BarChart data={demand} layout="vertical" margin={{ left: 30, right: 30 }}>
                <XAxis type="number" hide domain={[0, 100]} />
                <YAxis type="category" dataKey="skill" stroke="#a6a6a6" tickLine={false} axisLine={false} width={120} />
                <Tooltip cursor={{ fill: "rgba(255,255,255,0.04)" }} contentStyle={{ background: "#151515", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#f2f2f2" }} />
                <Bar dataKey="v" radius={[0, 6, 6, 0]}>
                  {demand.map((_, i) => (
                    <Cell key={i} fill={i % 2 === 0 ? "#e50914" : "#ff3b3b"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="section-light py-20">
        <div className="container-x">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-12">Our Hiring Pipeline</h2>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
            {pipeline.map((p, i) => (
              <div key={p} className="flex flex-col lg:flex-row items-center gap-3 flex-1">
                <div className="bg-white border-2 border-orange/30 rounded-xl px-5 py-4 text-center shadow w-full">
                  <div className="text-xs text-orange font-bold">STEP {i + 1}</div>
                  <div className="font-display font-semibold text-navy mt-1">{p}</div>
                </div>
                {i < pipeline.length - 1 && <ArrowRight className="text-orange shrink-0 hidden lg:block" />}
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="btn-primary">Discuss Your IT Hiring Requirement <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
