import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Megaphone, Share2, Globe, Clapperboard } from "lucide-react";
import WhatsAppButton from "../WhatsAppButton";

// Decorative dashboard-style graphic. It contains no real data or statistics.
function HeroVisual() {
  const chips = [
    { Icon: Megaphone, pos: "-top-4 right-4 sm:-right-4", delay: "0s" },
    { Icon: Share2, pos: "top-1/3 -left-2 sm:-left-8", delay: "1s" },
    { Icon: Globe, pos: "-bottom-4 left-10", delay: "2s" },
    { Icon: Clapperboard, pos: "bottom-10 -right-2 sm:-right-8", delay: "3s" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
      <div className="absolute -inset-6 rounded-full bg-brand-green/20 blur-3xl" />

      <div className="relative rounded-3xl border border-white/10 bg-brand-surface/90 p-5 shadow-glow backdrop-blur sm:p-6">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-amber-400/70" />
          <span className="h-3 w-3 rounded-full bg-brand-green/80" />
          <span className="ml-auto h-2 w-24 rounded-full bg-white/10" />
        </div>

        <svg viewBox="0 0 320 160" className="mt-6 w-full" role="presentation">
          <defs>
            <linearGradient id="heroLine" x1="0" x2="1">
              <stop offset="0" stopColor="#18B58A" />
              <stop offset="1" stopColor="#20C9B0" />
            </linearGradient>
            <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#18B58A" stopOpacity="0.35" />
              <stop offset="1" stopColor="#18B58A" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[40, 80, 120].map((y) => (
            <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="white" strokeOpacity="0.06" />
          ))}
          <path d="M0 130 C40 120, 60 100, 100 95 S170 70, 210 50 S280 25, 320 12 L320 160 L0 160 Z" fill="url(#heroFill)" />
          <path
            d="M0 130 C40 120, 60 100, 100 95 S170 70, 210 50 S280 25, 320 12"
            fill="none"
            stroke="url(#heroLine)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="320" cy="12" r="6" fill="#20C9B0" />
        </svg>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[60, 85, 45].map((w, i) => (
            <div key={i} className="rounded-xl bg-brand-bg/70 p-3">
              <div className="h-2 w-8 rounded-full bg-brand-teal/60" />
              <div className="mt-3 h-2 rounded-full bg-white/10" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      </div>

      {chips.map(({ Icon, pos, delay }, i) => (
        <div
          key={i}
          className={`absolute ${pos} flex h-12 w-12 animate-float items-center justify-center rounded-2xl border border-white/10 bg-brand-surface text-brand-teal shadow-glow-sm sm:h-14 sm:w-14`}
          style={{ animationDelay: delay }}
        >
          <Icon className="h-6 w-6" />
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brand-green/10 blur-3xl" />

      <div className="container-x relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-2 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-teal">
            Digital Growth Partner
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
            Turn Your Online Presence Into <span className="gradient-text">Business Growth.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
            We help small businesses attract more customers through strategic Meta Ads, engaging social media content,
            professional websites and AI-powered videos.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/contact" className="btn-primary">
              Let&apos;s Grow Together <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn-outline">
              Explore Our Services
            </Link>
            <WhatsAppButton label="Chat on WhatsApp" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="px-4 sm:px-8 lg:px-0"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}