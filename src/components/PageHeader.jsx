import { motion } from "framer-motion";

// Page title block (the <h1>) shown at the top of every inner page
export default function PageHeader({ label, title, highlight, description }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-green/15 blur-3xl" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container-x relative py-14 text-center sm:py-20"
      >
        {label && (
          <span className="inline-block rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-teal">
            {label}
          </span>
        )}
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          {title} {highlight && <span className="gradient-text">{highlight}</span>}
        </h1>
        {description && <p className="mx-auto mt-5 max-w-2xl text-base text-brand-muted sm:text-lg">{description}</p>}
      </motion.div>
    </section>
  );
}