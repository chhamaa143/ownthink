import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import ValueSection from "../components/home/ValueSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ProcessSection from "../components/home/ProcessSection";
import CTASection from "../components/CTASection";
import { CheckCircle2 } from "lucide-react";

const audience = [
  "Small businesses in India",
  "International small businesses",
  "Coaches and consultants",
  "Educational institutes",
  "Local service businesses",
  "Startups and entrepreneurs",
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        path="/about"
        description="OwnThink is a digital growth partner in Indore, India, helping small businesses build their online presence and generate customer enquiries."
      />

      <PageHeader
        label="About Us"
        title="We Help Businesses"
        highlight="Grow Digitally."
        description="OwnThink is a digital growth partner helping small businesses build their online presence, connect with their target audience and generate meaningful customer enquiries."
      />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Think. Innovate. <span className="gradient-text">Grow.</span>
            </h2>
            <p className="mt-5 text-brand-muted sm:text-lg">
              We help small businesses get customers online. From Meta Ads and social media content to professional
              websites and AI-powered videos, we focus on practical marketing that supports your business goals.
            </p>
            <p className="mt-4 text-brand-muted sm:text-lg">
              Based in Indore, Madhya Pradesh, we work with businesses across India and internationally.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold">Who we work with</h3>
            <ul className="mt-5 space-y-3">
              {audience.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-xl border border-white/10 bg-brand-surface p-4">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ValueSection />
      <WhyChooseUs />
      <ProcessSection />
      <CTASection />
    </>
  );
}