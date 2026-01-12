import React from "react";
import {
  FaMapMarkerAlt,
  FaShieldAlt,
  FaClipboardCheck,
  FaPhoneVolume,
} from "react-icons/fa";

const WhyUs = () => {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-px bg-slate-100"></div>

      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-emerald-600 font-bold uppercase tracking-[0.2em] text-xs mb-3 block">
            DLACZEGO MY
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-[#3E2723] mb-6">
            Twój partner, nie tylko ekipa sprzątająca
          </h2>
          <p className="text-[#5D4037] text-lg leading-relaxed">
            Góry to specyficzne miejsce. Miejsce, gdzie potrzeba szybkości i
            zaufania. Dostarczamy oba.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-[#F5F1E6] rounded-full flex items-center justify-center mb-6 text-[#3E2723] text-3xl transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110">
              <FaMapMarkerAlt />
            </div>
            <h3 className="text-xl font-bold text-[#3E2723] mb-3">
              Jesteśmy na miejscu
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Nie dojeżdżamy z innego miasta. Działamy lokalnie, więc w
              przypadku awarii jesteśmy na miejscu bardzo szybko.
            </p>
          </div>

          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-[#F5F1E6] rounded-full flex items-center justify-center mb-6 text-[#3E2723] text-3xl transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110">
              <FaShieldAlt />
            </div>
            <h3 className="text-xl font-bold text-[#3E2723] mb-3">
              Pełna odpowiedzialność
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Twoja nieruchomość jest ubezpieczona, a my dbamy o nią jak o
              własną. O problemach dowiadujesz się przed gośćmi.
            </p>
          </div>

          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-[#F5F1E6] rounded-full flex items-center justify-center mb-6 text-[#3E2723] text-3xl transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110">
              <FaClipboardCheck />
            </div>
            <h3 className="text-xl font-bold text-[#3E2723] mb-3">
              Widzisz wszystko
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Po każdej wizycie otrzymujesz raport ze zdjęciami. Masz pełną
              kontrolę nad stanem apartamentu.
            </p>
          </div>

          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-[#F5F1E6] rounded-full flex items-center justify-center mb-6 text-[#3E2723] text-3xl transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110">
              <FaPhoneVolume />
            </div>
            <h3 className="text-xl font-bold text-[#3E2723] mb-3">
              Reakcja 24/7
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Awaria, problem z gośćmi, pilna sytuacja? Jesteśmy dostępni o
              każdej porze – telefon lub WhatsApp.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <div className="inline-block p-2 bg-[#F5F1E6] rounded-xl">
            <a
              href="https://wa.me/48600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-10 py-4 rounded-lg shadow-lg transition-all text-lg"
            >
              <FaPhoneVolume className="text-xl" />
              Napisz do nas na WhatsApp
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Odpowiadamy szybko. Bez formularzy, bez zobowiązań.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
