import { Target, Lightbulb, BarChart3, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

// Value propositions only. No client counts, awards or statistics.
const values = [
  { icon: Target, title: "Strategy First", text: "Every campaign starts with a clear plan." },
  { icon: Lightbulb, title: "Creative Solutions", text: "Fresh ideas that make your brand stand out." },
  { icon: BarChart3, title: "Data-Driven Marketing", text: "Decisions guided by performance insights." },
  { icon: TrendingUp, title: "Growth Focused", text: "Work aimed at real business objectives." },
];

export default function ValueSection() {
  return (
    <section className="border-y border-white/10 bg-brand-surface/50" aria-label="Our values">
      <div className="container-x grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ icon: Icon, title, text }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-start gap-4"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-teal">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm text-brand-muted">{text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}