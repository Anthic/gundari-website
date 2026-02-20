import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  // Simple GSAP fade-in on load
  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 w-full z-50 bg-[#1E1E1E] text-white px-6 py-4 lg:px-12"
    >
      <div className="max-w-450 mx-auto flex items-center justify-between">
        {/* Left: Logo/Icon */}
        <div className="flex-1">
          <a href="/" className="absolute top-1/2 left-5 -translate-y-1/2">
            <img
              className="h-7 w-auto brightness-0 invert"
              src="https://www.gundari.com/wp-content/themes/vg-twig/assets/img/logo-icon_2.svg"
              alt="Gundari Resort"
              width="22"
              height="24"
            ></img>
          </a>
        </div>

        {/* Center: Branding */}
        <div className="flex-1 flex justify-center items-center ">
          <img
            src="https://www.gundari.com/wp-content/themes/vg-twig/assets/img/logo-text.svg"
            alt="Gundari Resort"
            width="126"
            height="21"
            fetchPriority="high"
            decoding="sync"
            className="brightness-0 invert"
          ></img>
        </div>

        {/* Right: Desktop Links */}
        <div className="hidden md:flex flex-1 justify-end items-center gap-8 text-xs tracking-widest font-light">
          <a
            href="#book"
            className="text-[#eae7e]  font-normal leading-4.5 hover:opacity-50 transition-opacity"
          >
            BOOK NOW
          </a>
          <a
            href="#menu"
            className="text-[#eae7e]  font-normal leading-4.5 hover:opacity-50 transition-opacity"
          >
            MENU
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex-1 flex justify-end">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-xs tracking-widest"
          >
            {isOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-[#121212] flex flex-col items-center justify-center gap-8 text-2xl tracking-[0.3em] font-serif uppercase animate-in fade-in duration-300">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-xs tracking-widest-[0.1em]"
          >
            CLOSE
          </button>
          <a href="#book" onClick={() => setIsOpen(false)}>
            Book Now
          </a>
          <a href="#menu" onClick={() => setIsOpen(false)}>
            Menu
          </a>
          <a href="#about" onClick={() => setIsOpen(false)}>
            About
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
