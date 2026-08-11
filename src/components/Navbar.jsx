import React, { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const links = [
    { name: "Home 🏠", href: "#home" },
    { name: "Photos 📸", href: "#memories" },
    { name: "Letter 💌", href: "#letter" },
    { name: "Reasons 💜", href: "#reasons" },
    { name: "Surprise 🎁", href: "#surprise" },
  ];

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50
      ${
        darkMode
          ? "bg-gray-900/80 text-white"
          : "bg-white/75 text-gray-800"
      }
      backdrop-blur-lg shadow-md transition-all duration-300`}
    >
      <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2"
        >
          <div className="text-2xl font-extrabold text-pink-600
            group-hover:scale-105 transition">
            ANURADHA ❤️
          </div>

          <span
            className="hidden sm:block text-xs bg-pink-100
            text-pink-600 px-3 py-1 rounded-full font-semibold"
          >
            BESTIE ✨
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">

          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-medium transition
              hover:text-pink-600 group"
            >
              {link.name}

              {/* Underline animation */}
              <span
                className="absolute -bottom-2 left-0 w-0 h-0.5
                bg-pink-600 group-hover:w-full
                transition-all duration-300"
              />
            </a>
          ))}

          {/* Dark Mode */}
          <button
            onClick={toggleDarkMode}
            className="w-10 h-10 rounded-full bg-pink-100
            hover:bg-pink-200 transition flex items-center
            justify-center text-lg"
            title="Toggle theme"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

        </div>

        {/* Mobile Buttons */}
        <div className="md:hidden flex items-center gap-2">

          <button
            onClick={toggleDarkMode}
            className="w-10 h-10 rounded-full bg-pink-100
            flex items-center justify-center"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-10 h-10 rounded-full bg-pink-100
            text-pink-600 text-xl"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={`md:hidden px-5 pb-5 ${
            darkMode ? "bg-gray-900" : "bg-white"
          }`}
        >
          <div className="flex flex-col gap-2">

            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-xl font-medium
                hover:bg-pink-50 hover:text-pink-600
                transition"
              >
                {link.name}
              </a>
            ))}

          </div>
        </div>
      )}

      {/* Floating Hearts */}
      <div className="absolute -bottom-3 left-1/2
        -translate-x-1/2 text-xs opacity-70">
        💕 ✨ 💕
      </div>
    </nav>
  );
}