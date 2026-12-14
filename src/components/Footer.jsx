import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";
import { services } from "../data/services";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

const INSTAGRAM_URL = "https://www.instagram.com/ownthink.cp/";
const EMAIL = "ownthink.cp@gmail.com";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-surface">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 text-sm font-semibold gradient-text">Think. Innovate. Grow. 🚀</p>
          <p className="mt-3 text-sm leading-relaxed text-brand-muted">
            We help small businesses get customers online with Meta Ads, social media, websites and AI videos.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest">Quick Links</h3>
          <ul className="mt-4 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-brand-muted transition hover:text-brand-teal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest">Services</h3>
          <ul className="mt-4 space-y-3">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  to={`/services#${s.id}`}
                  className="text-sm text-brand-muted transition hover:text-brand-teal"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest">Get In Touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-brand-muted">
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
              <a href={`mailto:${EMAIL}`} className="break-all transition hover:text-brand-teal">
                {EMAIL}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
              Indore, Madhya Pradesh, India
            </li>
            <li className="flex items-center gap-2">
              {/* Instagram logo (inline SVG: lucide-react has no brand icons) */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0 text-brand-teal"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-brand-teal"
              >
                @ownthink.cp
              </a>
            </li>
          </ul>
          <WhatsAppButton className="mt-5" />
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="container-x py-5 text-center text-xs text-brand-muted">
          © {new Date().getFullYear()} OwnThink. All rights reserved.
        </p>
      </div>
    </footer>
  );
}