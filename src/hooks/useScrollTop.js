import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the top on route change, or to a #section if the URL has one
export default function useScrollTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    // Lazy-loaded pages may not be on screen yet, so retry for ~2 seconds
    let tries = 0;
    const id = hash.slice(1);
    const timer = setInterval(() => {
      const el = document.getElementById(id);
      tries += 1;
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        clearInterval(timer);
      } else if (tries > 20) {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [pathname, hash]);
}