import { motion } from "framer-motion";
import { Particles } from "./Particles";
import type { ReactNode } from "react";

export function PageHero({
  tag,
  title,
  highlight,
  subtitle,
  children,
}: {
  tag?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative gradient-hero overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <Particles count={22} />
      <div
        className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(249,115,22,0.18), transparent 70%)" }}
      />
      <div className="container-x relative py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl"
        >
          {tag && <div className="label-tag mb-4">{tag}</div>}
          <h1 className="font-display font-black text-4xl md:text-6xl leading-[1.05] text-white">
            {title}
            {highlight && <> <span className="gradient-text-orange">{highlight}</span></>}
          </h1>
          {subtitle && <p className="mt-5 text-lg text-grey-mid max-w-2xl">{subtitle}</p>}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
