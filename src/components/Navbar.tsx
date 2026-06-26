import React, { useState, useEffect } from "react";

const navLinks = ["Events", "Programs", "Community", "Ranks"];

const Navbar: React.FC = () => {
  const [active, setActive] = useState("Events");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 flex items-center gap-8 px-8 h-14 transition-all duration-300 ${scrolled ? "bg-[#0a0a0c]/95 backdrop-blur-md" : "bg-[#0a0a0c]/80 backdrop-blur-sm"} border-b border-[#2a2a32]`}
    >
      {/* Logo */}
      <a
        href="#"
        className="font-display font-black text-lg tracking-widest shrink-0"
      >
        <span className="text-[#e5173f]">BOT</span>
        <span className="text-white">LEAGUE</span>
      </a>

      {/* Links */}
      <ul className="hidden md:flex gap-7 list-none flex-1">
        {navLinks.map((link) => (
          <li key={link}>
            <button
              onClick={() => setActive(link)}
              className={`font-heading font-semibold text-sm tracking-wide transition-colors duration-200 pb-0.5 ${
                active === link
                  ? "text-white border-b-2 border-[#e5173f]"
                  : "text-[#888898] hover:text-white"
              }`}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="flex gap-3 ml-auto">
        <button className="px-4 py-1.5 border border-[#2a2a32] text-white font-heading font-semibold text-sm tracking-widest hover:border-[#e5173f] transition-colors duration-200">
          LOGIN
        </button>
        <button className="px-4 py-1.5 bg-[#e5173f] text-white font-heading font-bold text-sm tracking-widest hover:bg-[#c7102f] transition-all duration-200 hover:shadow-[0_0_18px_rgba(229,23,63,0.4)]">
          REGISTER NOW
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
