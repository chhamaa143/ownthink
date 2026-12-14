import SectionHeading from "../SectionHeading";
import ServiceCard from "../ServiceCard";
import WhatsAppButton from "../WhatsAppButton";
import { services } from "../../data/services";

export default function ServicesSection() {
  return (
    <section className="section-y bg-brand-surface/40">
      <div className="container-x">
        <SectionHeading
          label="What We Do"
          title="Services Built To"
          highlight="Grow Your Business"
          description="Everything a small business needs to get found, get noticed and get customers online."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <WhatsAppButton label="Discuss Your Service on WhatsApp" />
        </div>
      </div>
    </section>
  );
}