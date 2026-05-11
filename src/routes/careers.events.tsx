import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/careers/events")({
  head: () => ({ meta: [{ title: "Life at Conquer Hire | Events & Culture" }] }),
  component: EventsPage,
});

const events = [
  { e: "🏖", n: "Team Day Out", m: "Mar 2025", g: "linear-gradient(135deg, #0d0d0d, #e50914)" },
  { e: "🪔", n: "Diwali Celebrations", m: "Nov 2024", g: "linear-gradient(135deg, #e50914, #ff3b3b)" },
  { e: "📊", n: "Quarterly All-Hands", m: "Apr 2025", g: "linear-gradient(135deg, #1d1d1d, #0d0d0d)" },
  { e: "🎮", n: "Friday Game Nights", m: "Weekly", g: "linear-gradient(135deg, #0d0d0d, #151515)" },
  { e: "🎉", n: "New Hire Welcome Week", m: "Monthly", g: "linear-gradient(135deg, #ff3b3b, #e50914)" },
  { e: "🧘", n: "Wellness Wednesday", m: "Weekly", g: "linear-gradient(135deg, #151515, #e50914)" },
  { e: "🏆", n: "Annual Awards Night", m: "Dec 2024", g: "linear-gradient(135deg, #0d0d0d, #ff3b3b)" },
  { e: "🚀", n: "Product Launch Demos", m: "Quarterly", g: "linear-gradient(135deg, #1d1d1d, #e50914)" },
  { e: "🥗", n: "Lunch & Learn", m: "Weekly", g: "linear-gradient(135deg, #e50914, #1d1d1d)" },
  { e: "🎂", n: "Birthday Bash", m: "Monthly", g: "linear-gradient(135deg, #ff3b3b, #151515)" },
  { e: "🏃", n: "Run Club", m: "Weekends", g: "linear-gradient(135deg, #0d0d0d, #1d1d1d)" },
  { e: "🎄", n: "Year-End Party", m: "Dec 2024", g: "linear-gradient(135deg, #e50914, #0d0d0d)" },
];

function EventsPage() {
  return (
    <>
      <PageHero tag="Our Culture" title="Life at" highlight="Conquer Hire" subtitle="We work hard, celebrate harder — and grow together." />
      <section className="bg-navy py-20 relative">
        <div className="absolute inset-0 grid-overlay opacity-30" />
        <div className="container-x relative">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {events.map((ev, i) => (
              <div
                key={ev.n}
                className="aspect-square rounded-2xl relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:brightness-110 group"
                style={{
                  background: ev.g,
                  gridRow: i % 5 === 0 ? "span 2" : "span 1",
                }}
              >
                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/80 bg-black/20 self-start px-2 py-1 rounded">{ev.m}</span>
                  <div>
                    <div className="text-5xl mb-2">{ev.e}</div>
                    <div className="font-display font-bold text-white text-lg leading-tight">{ev.n}</div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-navy/80 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <div className="text-white font-display font-bold text-xl text-center px-4">{ev.n}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-light py-20">
        <div className="container-x grid md:grid-cols-3 gap-6">
          {[
            "We celebrate every win",
            "We grow as one team",
            "We build careers, not just jobs",
          ].map((v) => (
            <div key={v} className="bg-white rounded-2xl p-8 border border-slate-200 text-center">
              <h3 className="font-display font-semibold text-xl text-navy">{v}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
