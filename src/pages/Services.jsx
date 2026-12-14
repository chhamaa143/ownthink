import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import WhatsAppButton from "../components/WhatsAppButton";
import CTASection from "../components/CTASection";
import { services } from "../data/services";

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        path="/services"
        description="Social media management, Meta Ads and lead generation, website design and development, and AI videos and ad creatives for small businesses."
      />

      <PageHeader
        label="Our Services"
        title="Services Built To"
        highlight="Grow Your Business"
        description="Choose a single service or combine them. We will recommend what fits your goals and budget."
      />

      <div className="container-x space-y-8 py-16 sm:py-20">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            // id matches the "Learn More" links; scroll-mt keeps the sticky navbar from covering the title
            <motion.section
              key={s.id}
              id={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="card scroll-mt-28 grid gap-8 !p-6 sm:!p-10 lg:grid-cols-5"
            >
              <div className="lg:col-span-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-green/25 to-brand-teal/10 text-brand-teal ring-1 ring-brand-green/30">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">{s.title}</h2>
                <p className="mt-3 text-brand-muted sm:text-lg">{s.description}</p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <WhatsAppButton
                    label="Ask on WhatsApp"
                    message={`Hi OwnThink! I visited your website and I'm interested in ${s.title}.`}
                  />
                  <Link to="/contact" className="btn-outline">
                    Request a Quote
                  </Link>
                </div>
              </div>

              <div className={`lg:col-span-2 ${i % 2 ? "" : ""}`}>
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-teal">What&apos;s included</h3>
                <ul className="mt-4 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <Check className="h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.section>
          );
        })}
      </div>

      <CTASection />
    </>
  );
}