import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu, X, UserRound } from "lucide-react";
import Logo from "../common/Logo";

const navigationLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Investment Strategy", path: "/strategy" },
  { name: "Products", path: "/products" },
  { name: "Insights", path: "/insights" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyles = ({ isActive }) =>
    `relative py-2 text-sm font-medium transition-colors duration-200
    ${
      isActive
        ? "text-nexora-navy after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:bg-nexora-gold"
        : "text-text-secondary hover:text-nexora-gold"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="shrink-0">
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navigationLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkStyles}>
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Action Buttons */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-xl border border-nexora-navy px-5 py-3 text-sm font-medium text-nexora-navy transition-all hover:bg-nexora-navy hover:text-white"
          >
            <UserRound size={18} />
            Login
          </Link>

          <Link
            to="/register"
            className="flex items-center gap-2 rounded-xl bg-nexora-gold px-6 py-3 text-sm font-semibold text-nexora-navy transition-all hover:bg-[#c6a357]"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-nexora-navy hover:bg-gray-100 lg:hidden"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-3">
            {navigationLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={linkStyles}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-gray-200 pt-5">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-nexora-navy px-5 py-3 font-medium text-nexora-navy"
            >
              <UserRound size={18} />
              Login
            </Link>

            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-nexora-gold px-5 py-3 font-semibold text-nexora-navy"
            >
              Get Started
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
