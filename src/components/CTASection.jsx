import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

// Closing call-to-action banner used on inner pages
export default function CTASection({
  title = "Ready to Grow Your Business Online?",
  text = "Tell us about your business and we will suggest the right next step.",
}) {
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-brand-green/30 bg-gradient-to-br from-brand-surface to-brand-bg p-8 text-center shadow-glow sm:p-12">
          <h2 className="text-2xl font-extrabold sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-muted">{text}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary">
              Get Started <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <WhatsAppButton />
          </div>
        </div>
      </div>
    </section>
  );
}