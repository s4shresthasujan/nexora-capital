import { Link } from "react-router-dom";

function Logo() {
  return (
    <Link to="/" className="inline-flex flex-col">
      <div className="flex items-center gap-1">
        <span className="font-heading text-xl font-bold text-nexora-navy">
          NEXORA
        </span>
        <span className="font-heading text-xl font-bold text-nexora-gold">
          CAPITAL
        </span>
      </div>
      <span className="mt-1 text-center text-[9px] font-semibold  tracking-[0.3em] text-text-secondary">
        INVEST WITH PURPOSE
      </span>
    </Link>
  );
}

export default Logo;
