import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import SectionHeading from "../SectionHeading";
import WhatsAppButton, { WhatsAppIcon } from "../WhatsAppButton";
import { getWhatsAppNumber } from "../../utils/whatsapp";

const EMAIL = "ownthink.cp@gmail.com";

const emailLink =
  `mailto:${EMAIL}` +
  `?subject=${encodeURIComponent("Project enquiry from OwnThink website")}` +
  `&body=${encodeURIComponent(
    "Hi OwnThink,\n\nI visited your website and would like to discuss a digital marketing project.\n\nName:\nBusiness name:\nService required:\n\nThank you."
  )}`;

// Formats 917224852976 as +91 72248 52976 for display
function formatPhone(n) {
  return n.length === 12 ? `+${n.slice(0, 2)} ${n.slice(2, 7)} ${n.slice(7)}` : n ? `+${n}` : "";
}

export default function ContactSection({ id = "contact" }) {
  const phone = formatPhone(getWhatsAppNumber());

  return (
    <section id={id} className="section-y bg-brand-surface/40">
      <div className="container-x">
        <SectionHeading
          label="Contact"
          title="Let's Build Something"
          highlight="Great Together."
          description="Message us on WhatsApp or send an email. Tell us about your business and we will reply with the next steps."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {/* WhatsApp */}
          <div className="card flex flex-col">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#25D366]">
              <WhatsAppIcon className="h-7 w-7" />
            </span>
            <h3 className="mt-5 text-xl font-bold">Chat on WhatsApp</h3>
            <p className="mt-2 flex-1 text-brand-muted">
              The fastest way to reach us. Tap the button and a chat opens with a ready message.
            </p>
            {phone && (
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold">
                <Phone className="h-4 w-4 text-brand-teal" aria-hidden="true" /> {phone}
              </p>
            )}
            <WhatsAppButton label="Start WhatsApp Chat" className="mt-5 w-full" />
          </div>

          {/* Email */}
          <div className="card flex flex-col">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green/15 text-brand-teal">
              <Mail className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-bold">Send an Email</h3>
            <p className="mt-2 flex-1 text-brand-muted">
              Prefer email? Write to us and we will get back to you.
            </p>
            <p className="mt-4 break-all text-sm font-semibold">{EMAIL}</p>
            <a href={emailLink} className="btn-primary mt-5 w-full">
              Email Us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-brand-muted">
          <MapPin className="h-4 w-4 text-brand-teal" aria-hidden="true" /> Indore, Madhya Pradesh, India
        </p>
      </div>
    </section>
  );
}