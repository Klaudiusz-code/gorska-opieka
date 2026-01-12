import React from "react";
;
import { 
  FaCheck, 
  FaWrench, 
  FaBell, 
  FaCheckCircle
} from "react-icons/fa";

const Process = () => {
  return (
    <section id="process" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-24">
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-2 block">Procedura Standardowa</span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#3E2723]">
            Sprawdzamy 3 razy, zanim zamkną się drzwi.
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20 mb-24">
          
          <div className="w-full md:w-1/2 relative group perspective-1000">
            <div className="absolute -inset-4 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-[2.5rem] opacity-20 blur-xl group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-gradient-to-br from-emerald-500 to-teal-600 rounded-[2.5rem] p-12 shadow-2xl transform transition-transform duration-500 hover:scale-[1.02]">
              
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 max-w-xs mx-auto">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-white/90">
                    <FaCheckCircle className="text-emerald-200" />
                    <div className="h-2 w-24 bg-white/40 rounded-full"></div>
                  </div>
                  <div className="flex items-center gap-3 text-white/90">
                    <FaCheckCircle className="text-emerald-200" />
                    <div className="h-2 w-32 bg-white/40 rounded-full"></div>
                  </div>
                  <div className="flex items-center gap-3 text-white/90">
                    <div className="w-5 h-5 rounded-full border-2 border-white/40"></div>
                    <div className="h-2 w-20 bg-white/40 rounded-full"></div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -left-6 text-9xl font-black text-white/10">01</div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="flex items-center gap-3 mb-4 text-emerald-600 font-bold tracking-widest uppercase text-xs">
              <span>Standard</span>
              <div className="h-px bg-emerald-200 flex-1"></div>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-[#3E2723] mb-6">
              Zero "na oko". Tylko checklisty.
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Gość wyjechał, a my wchodzimy z planem. Sprzątanie to dla nas proces przemysłowy: zdjęcie przed, zdjęcie po, lista odznaczonych punktów.
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="px-4 py-2 bg-emerald-50 text-emerald-700 text-sm font-semibold rounded-lg border border-emerald-100">
                Pościel Hotelowa
              </div>
              <div className="px-4 py-2 bg-emerald-50 text-emerald-700 text-sm font-semibold rounded-lg border border-emerald-100">
                Chemia Premium
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row-reverse items-center gap-12 md:gap-20 mb-24">
          
          <div className="w-full md:w-1/2 relative group">
            <div className="absolute -inset-4 bg-gradient-to-bl from-orange-400 to-amber-500 rounded-[2.5rem] opacity-20 blur-xl group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-gradient-to-bl from-orange-500 to-amber-600 rounded-[2.5rem] p-12 shadow-2xl transform transition-transform duration-500 hover:scale-[1.02]">
              
              <div className="relative z-10 text-center text-white/20">
                <FaWrench className="text-9xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-64 h-64 border-4 border-white/10 rounded-full animate-[spin_10s_linear_infinite]"></div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -right-6 text-9xl font-black text-white/10">02</div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="flex items-center gap-3 mb-4 text-orange-600 font-bold tracking-widest uppercase text-xs">
              <div className="h-px bg-orange-200 flex-1"></div>
              <span>Serwis</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-[#3E2723] mb-6">
              Kontrola techniczna to podstawa.
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Wymieniamy żarówki, czyszczymy filtry w kurtynach, sprawdzamy czy rury nie sychają. Znamy górski klimat i wieziemy na nim.
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="px-4 py-2 bg-orange-50 text-orange-700 text-sm font-semibold rounded-lg border border-orange-100">
                Elektryka
              </div>
              <div className="px-4 py-2 bg-orange-50 text-orange-700 text-sm font-semibold rounded-lg border border-orange-100">
                Hydraulika
              </div>
              <div className="px-4 py-2 bg-orange-50 text-orange-700 text-sm font-semibold rounded-lg border border-orange-100">
                Wykończenie
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          
          <div className="w-full md:w-1/2 relative group">
            <div className="absolute -inset-4 bg-gradient-to-br from-slate-700 to-slate-900 rounded-[2.5rem] opacity-20 blur-xl group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2.5rem] p-12 shadow-2xl transform transition-transform duration-500 hover:scale-[1.02] overflow-hidden">
              
              <div className="relative z-10 bg-white rounded-2xl p-6 shadow-lg max-w-xs mx-auto transform rotate-2 group-hover:rotate-0 transition-transform">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-xs">
                    <FaBell />
                  </div>
                  <div className="flex-1">
                    <div className="h-2 w-12 bg-slate-200 rounded-full mb-1"></div>
                    <div className="h-2 w-20 bg-slate-200 rounded-full"></div>
                  </div>
                </div>
                <div className="text-xs text-slate-400 mb-2">14:32</div>
                <div className="text-sm font-bold text-slate-800">Raport gotowy</div>
                <div className="h-16 w-full bg-slate-100 rounded-lg mt-3 overflow-hidden flex gap-1">
                   <div className="h-full w-1/2 bg-slate-200"></div>
                   <div className="h-full w-1/2 bg-slate-200"></div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 text-9xl font-black text-white/10">03</div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="flex items-center gap-3 mb-4 text-slate-500 font-bold tracking-widest uppercase text-xs">
              <span>Raport</span>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-[#3E2723] mb-6">
              Dowód na twoim telefonie.
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Nie musisz nam wierzyć na słowo. Dostajesz powiadomienie z galerią zdjęć i listą zrobionych rzeczy. Pełna kontrola, zanim goście wrócą.
            </p>
             <div className="flex items-center gap-3 text-emerald-600 font-bold">
                <FaCheckCircle />
                <span>Transparentność 100%</span>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Process;