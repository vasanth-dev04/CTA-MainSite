import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import ContactFormModal from "./ContactFormModal";
import Button from "../components/Button";

/**
 * Navbar — sticky top navigation with mobile hamburger menu.
 * Turns opaque on scroll; active page link is highlighted.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [location]);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/services", label: "Services" },
    // { to: "/portfolio", label: "Portfolio" },
    { to: "/contact", label: "Contact" },
  ];

  const isHeroPage = true; // Always show transparent start
  const navBg =
    scrolled || menuOpen
      ? "bg-white shadow-sm border-b border-gray-100"
      : "bg-transparent";

  const textColor = scrolled || menuOpen ? "text-brand" : "text-white";
  const logoColor = scrolled || menuOpen ? "#041178" : "#ffffff";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center justify-center w-40 gap-2.5 group "
        >
          {/* <div
            className="w-8 h-8 rounded-sm flex items-center justify-center transition-transform group-hover:scale-105"
            style={{ background: logoColor === '#ffffff' ? 'rgba(255,255,255,0.15)' : '#041178' }}
          >
            <span className="font-display font-800 text-sm" style={{ color: logoColor === '#ffffff' ? '#fff' : '#fff' }}>
              CT
            </span>
          </div>
          <span className={`font-display font-semibold text-sm leading-tight transition-colors ${scrolled || menuOpen ? 'text-brand' : 'text-white'}`}>
            Creative Tech<br />
            <span className="font-normal opacity-80 text-xs">Factory</span>
          </span> */}
          <img
            src="/ctf-logo.png"
            alt=""
            style={{
              filter: logoColor === "#ffffff" ? "invert(1) grayscale(1)": "invert(0%)",
            }}
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `font-body text-sm font-medium transition-colors relative group ${
                  scrolled
                    ? "text-gray-700 hover:text-brand"
                    : "text-white/80 hover:text-white"
                } ${isActive ? (scrolled ? "!text-brand" : "!text-white font-semibold") : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-brand transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    } ${!scrolled ? "!bg-white" : ""}`}
                  />
                </>
              )}
            </NavLink>
          ))}
          <Link
            onClick={() => setContactOpen(true)}
            className="ml-2 bg-brand text-white font-body text-sm font-semibold px-5 py-2.5 rounded-sm hover:bg-brand-dark transition-colors"
            style={{
              background: scrolled ? "#041178" : "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            Let's Talk →
          </Link>
        </div>
        <ContactFormModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
        />

        {/* Mobile hamburger */}
        <button
          className={`lg:hidden p-2 transition-colors ${scrolled || menuOpen ? "text-brand" : "text-white"}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 4l14 14M18 4L4 18" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 6h16M3 12h16M3 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-1">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `font-body text-sm font-medium py-3 border-b border-gray-50 text-gray-700 hover:text-brand transition-colors ${isActive ? "!text-brand font-semibold" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            onClick={() => setContactOpen(true)}
            className="mt-3 bg-brand text-white text-sm font-semibold font-body px-5 py-3 rounded-sm text-center hover:bg-brand-dark transition-colors"
          >
            Let's Talk →
          </Link>
        </div>
      </div>
    </nav>
  );
}
