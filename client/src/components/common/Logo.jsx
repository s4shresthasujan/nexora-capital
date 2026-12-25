import { Link } from "react-router-dom";

function Logo() {
  return (
    <Link to="/">
      <div className="flex items-center gap-1">
        <h1 className="font-heading text-nexora-navy">NEXORA</h1>
        <h1 className="font-heading text-nexora-gold">CAPITAL</h1>
      </div>
    </Link>
  );
}

export default Logo;
