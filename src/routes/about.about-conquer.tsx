import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { motion } from "framer-motion";
import { Target, TrendingUp, Users, Building2, Clock, Award } from "lucide-react";

export const Route = createFileRoute("/about/about-conquer")({
  head: () => ({ meta: [{ title: "About Conquer Hire | Strategic Recruitment Partners" }] }),
  component: RouteComponent,
});

const stats = [
  { value: "2021", label: "Founded", icon: Clock },
  { value: "20+", label: "Years of Leadership Experience", icon: Award },
  { value: "500+", label: "Professionals Onboarded", icon: Users },
];

const expertiseAreas = [
  "AI/ML", "Cloud", "Product Engineering", "Analytics",
  "Operations", "Sales", "BFSI", "Healthcare", "Customer Support"
];

function RouteComponent() {
  return (
    <>
      <PageHero
        tag="About Us"
        title="Building High-Performing Teams That Drive"
        highlight="Business Growth"
        subtitle="Strategic hiring solutions across IT and Non-IT industries — from niche technology to leadership searches and large-scale volume recruitment."
      />

      {/* Main Content Section */}
      <section className="section-light py-20">
        <div className="container-x">
          <div className="grid md:grid-cols-12 gap-12 items-start">
            {/* Left Column - Main Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:col-span-7 space-y-6"
            >
              <div className="label-tag mb-2 text-lg font-bold">Our Philosophy</div>
              <p className="text-lg text-slate-600 leading-relaxed font-bold">
                At Conquer Hire, we believe recruitment is not just about filling positions — it is about building high-performing teams that drive business growth. Backed by deep industry expertise and a strong recruitment legacy, we specialize in delivering strategic hiring solutions across IT and Non-IT industries.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-bold">
                From niche technology hiring and leadership searches to large-scale volume recruitment, our approach combines speed, quality, and market intelligence to help organizations hire the right talent with confidence. Having supported fast-growing start-ups, GCCs, product companies, and enterprise organizations, we focus on creating long-term hiring partnerships through a consultative and result-oriented approach.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-bold">
                Founded in 2021 with leadership experience spanning over two decades in the staffing industry, Conquer Hire has successfully onboarded 500+ professionals across diverse domains. Our expertise includes AI/ML, cloud, product engineering, analytics, operations, sales, BFSI, healthcare, and customer support hiring.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-bold">
                Organizations choose Conquer Hire not just for recruitment support, but for our commitment to understanding business goals, solving hiring challenges, and enabling scalable workforce growth.
              </p>
            </motion.div>

            {/* Right Column - Stats & Expertise */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="md:col-span-5 space-y-8"
            >
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-4">
                {stats.map((stat, i) => (
                  <div key={stat.label} className="glass p-6 rounded-2xl flex items-center gap-4 border border-slate-100">
                    <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center shrink-0">
                      <stat.icon size={24} className="text-orange" />
                    </div>
                    <div>
                      <div className="text-2xl font-display font-bold text-navy">{stat.value}</div>
                      <div className="text-sm text-slate-500">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Expertise Cloud */}
              <div className="glass p-6 rounded-2xl border border-slate-100">
                <h3 className="font-display font-semibold text-navy text-lg mb-4 flex items-center gap-2">
                  <Target size={20} className="text-orange" />
                  Core Expertise
                </h3>
                <div className="flex flex-wrap gap-2">
                  {expertiseAreas.map((area) => (
                    <span key={area} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Trust Badge */}
              <div className="bg-gradient-to-br from-navy to-blue-soft p-6 rounded-2xl text-white">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp size={28} className="text-orange" />
                  <h3 className="font-display font-semibold text-xl">Trusted By</h3>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">
                  Fast-growing start-ups, GCCs, product companies, and enterprise organizations — building long-term hiring partnerships through a consultative and result-oriented approach.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}