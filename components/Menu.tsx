"use client";

import React, { useState } from "react";
import { FaBars, FaTimes, FaPhoneAlt } from "react-icons/fa";

interface MenuProps {}

const Menu = ({}: MenuProps) => {
  const [open, setOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (open) setOpen(false);
  };

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 64; 
      window.scrollTo({ top, behavior: "smooth" });
    }
    if (open) setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/50 transition-all duration-300">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">

        <a href="/" onClick={scrollToTop} className="h-10 w-auto flex-shrink-0">
          <img src="/logo.jpeg" alt="Górska Opieka" className="h-full w-auto object-contain" />
        </a>

        <nav className="hidden md:flex items-center">
          <a href="#hero" onClick={scrollToTop} className="text-sm text-[#5D4037] font-medium px-2 py-1 hover:text-emerald-600 transition">Strona Główna</a>
          <div className="w-px h-4 bg-slate-300 mx-2" />
          <a href="#about" onClick={() => scrollToSection("#about")} className="text-sm text-[#5D4037] font-medium px-2 py-1 hover:text-emerald-600 transition">O nas</a>
          <div className="w-px h-4 bg-slate-300 mx-2" />
          <a href="#services" onClick={() => scrollToSection("#services")} className="text-sm text-[#5D4037] font-medium px-2 py-1 hover:text-emerald-600 transition">Usługi</a>
          <div className="w-px h-4 bg-slate-300 mx-2" />
          <a href="#process" onClick={() => scrollToSection("#process")} className="text-sm text-[#5D4037] font-medium px-2 py-1 hover:text-emerald-600 transition">Jak działamy</a>
          <div className="w-px h-4 bg-slate-300 mx-2" />
          <a href="#faq" onClick={() => scrollToSection("#faq")} className="text-sm text-[#5D4037] font-medium px-2 py-1 hover:text-emerald-600 transition">Pytania</a>
          <div className="w-px h-4 bg-slate-300 mx-2" />
          <a href="#contact" onClick={() => scrollToSection("#contact")} className="text-sm text-[#5D4037] font-medium px-2 py-1 hover:text-emerald-600 transition">Kontakt</a>
        </nav>

        <div className="hidden md:flex ml-4">
          <a
            href="tel:+48600000000"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 hover:text-emerald-900 border border-emerald-200 hover:border-emerald-300 transition-all duration-300 shadow-sm"
          >
            <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-emerald-600 shadow-sm">
              <FaPhoneAlt size={12} />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wide">Zadzwoń teraz</span>
          </a>
        </div>

        <button className="md:hidden text-[#5D4037] text-2xl p-1" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-white shadow-xl z-50">
          <nav className="flex flex-col px-4 py-4 gap-2 font-medium text-[#3E2723]">
            <a href="#hero" onClick={scrollToTop} className="py-2 text-base border-b border-slate-100 text-left hover:text-emerald-600 transition">Strona Główna</a>
            <a href="#about" onClick={() => scrollToSection("#about")} className="py-2 text-base border-b border-slate-100 text-left hover:text-emerald-600 transition">O nas</a>
            <a href="#services" onClick={() => scrollToSection("#services")} className="py-2 text-base border-b border-slate-100 text-left hover:text-emerald-600 transition">Usługi</a>
            <a href="#process" onClick={() => scrollToSection("#process")} className="py-2 text-base border-b border-slate-100 text-left hover:text-emerald-600 transition">Jak działamy</a>
            <a href="#faq" onClick={() => scrollToSection("#faq")} className="py-2 text-base border-b border-slate-100 text-left hover:text-emerald-600 transition">Pytania</a>
            <a href="#contact" onClick={() => scrollToSection("#contact")} className="py-2 text-base border-b border-slate-100 text-left hover:text-emerald-600 transition">Kontakt</a>

            <a href="tel:+48600000000" className="mt-4 flex items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-3 rounded-md font-semibold shadow-md">
              <FaPhoneAlt /> Zadzwoń teraz
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Menu;
