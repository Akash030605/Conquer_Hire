import { motion } from "framer-motion";

export function SectionHeader({
  tag,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {tag && <div className="label-tag mb-3">{tag}</div>}
      <h2 className={`text-3xl md:text-5xl font-display font-bold leading-tight ${light ? "text-navy" : "text-white"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base md:text-lg ${light ? "text-slate-600" : "text-grey-mid"}`}>{subtitle}</p>
      )}
    </motion.div>
  );
}
