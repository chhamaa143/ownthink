import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";

const reasons = [
  "Customized strategies",
  "Transparent communication",
  "Creative execution",
  "Affordable solutions",
  "Focus on measurable business objectives",
  "Dedicated support",
];

export default function WhyChooseUs() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading label="Why OwnThink" title="Why Choose" highlight="Us" />

        <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <motion.li
              key={r}
              initial={{ opacity: 0, x: i % 2 ? 20 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-brand-surface p-5"
            >
              <CheckCircle2 className="h-6 w-6 shrink-0 text-brand-green" aria-hidden="true" />
              <span className="font-semibold">{r}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}