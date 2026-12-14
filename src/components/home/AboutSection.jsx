import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="section-y">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute inset-0 rounded-full bg-brand-green/25 blur-3xl" aria-hidden="true" />
          <img
            src="/logo.png"
            alt="OwnThink emblem: Think. Innovate. Grow."
            loading="lazy"
            className="relative w-full rounded-full"
            width="400"
            height="400"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-teal">
            About OwnThink
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            We Help Businesses <span className="gradient-text">Grow Digitally.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
            OwnThink is a digital growth partner helping small businesses build their online presence, connect with their
            target audience and generate meaningful customer enquiries.
          </p>
          <Link to="/about" className="btn-primary mt-8">
            Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}