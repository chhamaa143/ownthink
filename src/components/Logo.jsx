import { Link } from "react-router-dom";

// Reusable brand logo that links to the home page.
// The image is served from public/logo.png, so there is no import to break.
export default function Logo({ size = "h-11 w-11" }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="OwnThink home">
      <img
        src="/logo.png"
        alt="OwnThink logo"
        className={`${size} rounded-full object-cover`}
        width="44"
        height="44"
      />
      <span className="text-xl font-extrabold tracking-tight">
        Own<span className="gradient-text">Think</span>
      </span>
    </Link>
  );
}