import { Quote } from "lucide-react";
import SectionHeading from "../SectionHeading";
import { testimonials } from "../../data/testimonials";

export default function Testimonials() {
  return (
    <section className="section-y bg-brand-surface/40">
      <div className="container-x">
        <SectionHeading label="Testimonials" title="What Our Clients" highlight="Say" />

        {testimonials.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card">
                <Quote className="h-8 w-8 text-brand-teal" aria-hidden="true" />
                <blockquote className="mt-4 text-brand-muted">{t.quote}</blockquote>
                <figcaption className="mt-5 font-semibold">
                  {t.name}
                  {t.business && <span className="block text-sm font-normal text-brand-muted">{t.business}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          // Placeholder shown until genuine reviews are added in src/data/testimonials.js
          <div className="mx-auto mt-12 max-w-xl rounded-3xl border border-dashed border-white/20 p-8 text-center">
            <Quote className="mx-auto h-8 w-8 text-brand-teal" aria-hidden="true" />
            <p className="mt-4 font-semibold">Placeholder: no reviews yet</p>
            <p className="mt-2 text-sm text-brand-muted">
              Genuine client reviews will appear here once we have them. We never publish made-up testimonials.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}