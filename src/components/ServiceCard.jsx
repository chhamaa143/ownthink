import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

// One service card. `service` comes from src/data/services.js
export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="card group flex h-full flex-col"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-green/25 to-brand-teal/10 text-brand-teal ring-1 ring-brand-green/30 transition group-hover:shadow-glow-sm">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-muted sm:text-base">{service.description}</p>
      <Link
        to={`/services#${service.id}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition group-hover:gap-3"
      >
        Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </motion.article>
  );
}