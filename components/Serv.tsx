import React from "react";
import { 
  FaBroom, 
  FaTools, 
  FaClipboardCheck, 
  FaLeaf,
  FaArrowRight
} from "react-icons/fa";

const Services = () => {
  return (
    <section id="services" className="py-24 bg-[#F5F1E6] relative">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-2 block">Nasza Specjalność</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#3E2723] leading-tight">
              Zadbamy o Twój apartament<br/>jak o swój własny.
            </h2>
          </div>
          <div className="hidden md:block text-right mt-6 md:mt-0">
             <p className="text-[#5D4037] max-w-xs text-sm font-medium">
               Nie musisz martwić się o żadne szczegóły. My jesteśmy Twoimi oczami i rękami na miejscu.
             </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <div className="group bg-white rounded-3xl p-10 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-9xl font-black text-slate-50 opacity-30 group-hover:opacity-20 transition-opacity -translate-y-4 translate-x-4">01</div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide mb-6 border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Priorytet
              </div>
              
              <div className="w-14 h-14 bg-[#3E2723] rounded-2xl flex items-center justify-center mb-6 text-white text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <FaBroom />
              </div>
              
              <h3 className="text-2xl font-bold text-[#3E2723] mb-4">Standard Hotelowy</h3>
              <p className="text-slate-500 leading-relaxed mb-8">
                Nie tylko sprzątanie "na czysto". Zapewniamy pranie pościeli, uzupełnianie chemii, dezynfekcję i dbanie o najmniejsze detale, na które zwracają uwagę goście.
              </p>
              
              <a href="#contact" className="inline-flex items-center text-[#5D4037] font-bold text-sm hover:text-emerald-600 transition group/link">
                Szczegóły oferty <FaArrowRight className="ml-2 text-xs group-hover/link:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="group bg-white rounded-3xl p-10 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-9xl font-black text-slate-50 opacity-30 group-hover:opacity-20 transition-opacity -translate-y-4 translate-x-4">02</div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide mb-6 border border-orange-100">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                Reakcja 24/7
              </div>
              
              <div className="w-14 h-14 bg-[#3E2723] rounded-2xl flex items-center justify-center mb-6 text-white text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <FaTools />
              </div>
              
              <h3 className="text-2xl font-bold text-[#3E2723] mb-4">Serwis i Naprawy</h3>
              <p className="text-slate-500 leading-relaxed mb-8">
                Drobne naprawy techniczne, wymiana żarówek, serwis kotłów. Jesteśmy na miejscu w Zakopanem, więc reagujemy szybciej niż firmy spoza regionu.
              </p>
              
              <a href="#contact" className="inline-flex items-center text-[#5D4037] font-bold text-sm hover:text-emerald-600 transition group/link">
                Zgłoś naprawę <FaArrowRight className="ml-2 text-xs group-hover/link:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="group bg-white rounded-3xl p-10 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-9xl font-black text-slate-50 opacity-30 group-hover:opacity-20 transition-opacity -translate-y-4 translate-x-4">03</div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide mb-6 border border-blue-100">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                Transparentność
              </div>
              
              <div className="w-14 h-14 bg-[#3E2723] rounded-2xl flex items-center justify-center mb-6 text-white text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                <FaClipboardCheck />
              </div>
              
              <h3 className="text-2xl font-bold text-[#3E2723] mb-4">Pełna Kontrola</h3>
              <p className="text-slate-500 leading-relaxed mb-8">
                Po każdej wizycie dostajesz szczegółowy raport (checklistę) oraz zdjęcia. Zawsze wiesz, co dzieje się w Twoim apartamencie i w jakim stanie się znajduje.
              </p>
              
              <a href="#contact" className="inline-flex items-center text-[#5D4037] font-bold text-sm hover:text-emerald-600 transition group/link">
                Przykładowy raport <FaArrowRight className="ml-2 text-xs group-hover/link:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>
        
        <div className="mt-12 rounded-2xl bg-[#3E2723] p-8 flex flex-col md:flex-row items-center justify-between text-white gap-6 border border-white/5">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-full text-emerald-300 text-xl">
                    <FaLeaf />
                </div>
                <div>
                    <h4 className="font-bold text-lg">Dbamy o zewnątrz</h4>
                    <p className="text-sm text-[#D7CCC8]">Odśnieżanie zimą, koszenie latem, estetyka posesji.</p>
                </div>
            </div>
            <a href="#contact" className="whitespace-nowrap px-6 py-3 bg-emerald-600 hover:bg-emerald-500 font-bold rounded-lg transition shadow-lg">
                Zapytaj o teren
            </a>
        </div>

      </div>
    </section>
  );
};

export default Services;