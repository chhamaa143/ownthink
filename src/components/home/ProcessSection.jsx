import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";

const steps = [
  { title: "Discover", text: "Understand business goals." },
  { title: "Strategize", text: "Build the right marketing plan." },
  { title: "Execute", text: "Launch campaigns and creative work." },
  { title: "Optimize", text: "Review performance and improve." },
];

export default function ProcessSection() {
  return (
    <section className="section-y bg-brand-surface/40">
      <div className="container-x">
        <SectionHeading label="How We Work" title="Our" highlight="Process" />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="card relative"
            >
              <span className="gradient-text text-5xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-brand-muted sm:text-base">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}