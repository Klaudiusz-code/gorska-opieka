import React from "react";
import Image from "next/image";
import {
  FaPhoneAlt,
  FaCalendarCheck,
  FaBroom,
  FaTools,
  FaShieldAlt,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#3E2723]">
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="Luksusowy apartament w górach"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-[#3E2723]/90 to-[#3E2723]/70" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-3xl md:max-w-4xl text-white py-12 md:py-20 flex flex-col justify-center min-h-[70vh] md:min-h-[75vh]">

          <div className=" inline-flex max-w-fit items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-emerald-300 text-[11px] font-bold uppercase tracking-widest mb-6">
            <FaShieldAlt className="text-sm" />
            <span className="text-[8px] md:text-[10px]">Zaufany Opiekun Nieruchomości</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-[1.15] tracking-tight mb-6">
            Twój apartament w górach
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-emerald-500">
              zarabia, podczas gdy Ty odpoczywasz.
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-200 font-light max-w-2xl leading-relaxed mb-8 md:mb-8">
            Zapewniamy kompleksową obsługę wynajmu: profesjonalne sprzątanie,
            naprawy techniczne i sprawną obsługę gości.
          </p>

          <div className="flex md:hidden items-center justify-between gap-2 bg-white/5 backdrop-blur-sm p-2 rounded-lg border border-white/5 mb-8">
            <div className="flex flex-col items-center gap-1 text-[#D7CCC8]">
              <FaBroom className="text-emerald-400 text-lg" />
              <span className="text-[9px] font-bold uppercase">Czystość</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-[#D7CCC8]">
              <FaTools className="text-emerald-400 text-lg" />
              <span className="text-[9px] font-bold uppercase">Serwis</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-[#D7CCC8]">
              <FaCalendarCheck className="text-emerald-400 text-lg" />
              <span className="text-[9px] font-bold uppercase">Goście</span>
            </div>
          </div>

          <div className="hidden md:grid grid-cols-3 gap-3 mb-8">
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md p-2.5 rounded-xl border border-white/5">
              <div className="w-9 h-9 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-300">
                <FaBroom />
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Czystość
                </span>
                <span className="block text-sm font-semibold text-white">
                  Standard hotelowy
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md p-2.5 rounded-xl border border-white/5">
              <div className="w-9 h-9 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-300">
                <FaTools />
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Serwis
                </span>
                <span className="block text-sm font-semibold text-white">
                  Szybkie naprawy
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md p-2.5 rounded-xl border border-white/5">
              <div className="w-9 h-9 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-300">
                <FaCalendarCheck />
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Goście
                </span>
                <span className="block text-sm font-semibold text-white">
                  Check-in 24/7
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <a
              href="#contact"
              className="bg-emerald-600 hover:bg-emerald-500 transition-all duration-300 text-white px-8 py-4 rounded-xl font-bold text-center shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_50px_rgba(16,185,129,0.6)] flex items-center justify-center gap-2 group transform hover:-translate-y-1"
            >
              Zleć nam opiekę
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </a>

            <a
              href="tel:+48600000000"
              className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition text-white px-8 py-4 rounded-xl font-bold text-center group"
            >
              <FaPhoneAlt className="group-hover:text-emerald-300 transition-colors" />
              Zadzwoń do nas
            </a>
          </div>
        </div>
      </div>as
    </section>
  );
};

export default Hero;
