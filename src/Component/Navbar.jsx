import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = ["home", "about", "skills", "projects", "experience", "contact"];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/60 backdrop-blur-xl border-b border-white/40 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
        >
          Portfolio.com
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="relative group transition"
            >
              <span className="group-hover:text-indigo-600 transition">
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </span>
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-10 h-10 rounded-lg bg-white/70 backdrop-blur border border-white/40 shadow flex items-center justify-center text-xl text-gray-700 hover:bg-indigo-50 transition"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/80 backdrop-blur-xl border-t border-white/40 px-6 py-6 space-y-4">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setOpen(false)}
              className="block text-gray-700 font-medium hover:text-indigo-600 transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
