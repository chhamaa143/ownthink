import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

// Portfolio card. `project` comes from src/data/projects.js
export default function PortfolioCard({ project, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card group flex h-full flex-col overflow-hidden !p-0"
    >
      {/* Visual placeholder: replace with a real image later */}
      <div
        className={`flex h-48 items-center justify-center bg-gradient-to-br ${project.gradient}`}
        role="img"
        aria-label={`${project.title} preview`}
      >
        <Sparkles className="h-12 w-12 text-white/70 transition duration-500 group-hover:scale-110" aria-hidden="true" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-green">{project.category}</span>
        <h3 className="mt-2 text-lg font-bold">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-brand-muted">{project.description}</p>
      </div>
    </motion.article>
  );
}