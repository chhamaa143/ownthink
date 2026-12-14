import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Home, Compass } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      {/* Tell search engines not to index this page */}
      <Helmet>
        <title>Page Not Found | OwnThink</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <Compass className="h-14 w-14 text-brand-teal" aria-hidden="true" />
      <p className="gradient-text mt-4 text-7xl font-extrabold sm:text-8xl">404</p>
      <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">This page could not be found.</h1>
      <p className="mt-3 max-w-md text-brand-muted">
        The link may be broken or the page may have moved. Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn-primary">
          <Home className="h-4 w-4" aria-hidden="true" /> Back to Home
        </Link>
        <Link to="/contact" className="btn-outline">
          Contact Us
        </Link>
        <WhatsAppButton />
      </div>
    </section>
  );
}