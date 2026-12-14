import { motion } from "framer-motion";

// Consistent heading block used at the top of every section
export default function SectionHeading({ label, title, highlight, description, align = "center" }) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={`max-w-3xl ${alignment}`}
    >
      {label && (
        <span className="inline-block rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-teal">
          {label}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && <p className="mt-4 text-base text-brand-muted sm:text-lg">{description}</p>}
    </motion.div>
  );
}