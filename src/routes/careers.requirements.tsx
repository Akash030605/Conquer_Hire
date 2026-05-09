import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ClipboardList, Phone, Brain, Users, PartyPopper } from "lucide-react";

export const Route = createFileRoute("/careers/requirements")({
  head: () => ({ meta: [{ title: "Hiring Process & Requirements | Careers at Conquer Hire" }] }),
  component: ReqPage,
});

const steps = [
  { I: ClipboardList, t: "Application Review", d: "1–2 days" },
  { I: Phone, t: "Initial Screening Call", d: "20 minutes" },
  { I: Brain, t: "Skill Assessment / Case", d: "Take-home or live" },
  { I: Users, t: "Panel Interview", d: "Functional + cultural" },
  { I: PartyPopper, t: "Offer & Onboarding", d: "Welcome aboard!" },
];

function ReqPage() {
  return (
    <>
      <PageHero tag="Our Process" title="How We" highlight="Hire" subtitle="Five steps designed to be respectful of your time — and rigorous enough to find the right fit." />
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x relative">
          <div className="flex flex-col lg:flex-row gap-3 lg:gap-2 items-stretch">
            {steps.map((s, i) => (
              <div key={s.t} className="flex-1 glass rounded-2xl p-6 text-center relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-orange text-white text-sm font-bold flex items-center justify-center">{i + 1}</div>
                <s.I size={32} className="text-orange mx-auto mt-3 mb-3" />
                <h3 className="font-display font-semibold">{s.t}</h3>
                <p className="text-grey-mid text-sm mt-1">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-light py-20">
        <div className="container-x">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-12">What We Look For</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: "Skills We Value", d: "Sourcing intuition, candidate empathy, structured thinking, and strong written/verbal communication." },
              { t: "Mindset We Seek", d: "Owner-mindset. Willingness to learn fast, take feedback, and operate with urgency without losing care." },
              { t: "Culture We Build", d: "Open, candid, low-ego, high-output. We celebrate wins together and debrief losses honestly." },
            ].map((c) => (
              <div key={c.t} className="bg-white rounded-2xl p-7 border border-slate-200 hover:border-orange/40 transition">
                <h3 className="font-display font-semibold text-xl text-navy">{c.t}</h3>
                <p className="text-slate-600 mt-3">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
