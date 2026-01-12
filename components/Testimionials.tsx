import React from "react";
import { FaQuoteRight, FaStar, FaUser } from "react-icons/fa";

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#F5F1E6] border-t border-slate-100">
      <div className="container mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-3 block">
            Referencje
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#3E2723]">
            Opinie zadowolonych klientów
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-transparent hover:border-emerald-500 relative">
            
            <div className="absolute top-6 right-6 text-emerald-50 text-6xl">
              <FaQuoteRight />
            </div>

            <div className="flex gap-1 text-amber-400 mb-6">
              {[...Array(5)].map((_, i) => <FaStar key={i} className="text-sm" />)}
            </div>

            <p className="text-[#5D4037] text-lg leading-relaxed mb-8 font-serif italic">
              "Mam apartament od 5 lat i zawsze był stres. Od kiedy przejęliście stery, nie muszę się martwić o nic. Ostatnio gość zatopił łazienkę – oni załatwili to zanim zdążyłem się zorientować."
            </p>

            <div className="flex items-center gap-3 border-t border-slate-100 pt-6">
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700">
                <FaUser />
              </div>
              <div>
                <div className="text-sm font-bold text-[#3E2723]">Właściciel</div>
                <div className="text-xs text-slate-400">Kościelisko</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-transparent hover:border-emerald-500 relative">
            <div className="absolute top-6 right-6 text-emerald-50 text-6xl">
              <FaQuoteRight />
            </div>
            <div className="flex gap-1 text-amber-400 mb-6">
              {[...Array(5)].map((_, i) => <FaStar key={i} className="text-sm" />)}
            </div>
            <p className="text-[#5D4037] text-lg leading-relaxed mb-8 font-serif italic">
              "Standard sprzątania jest po prostu wyższy niż u konkurencji. Zawsze dostaję zdjęcia 'po' i 'przed'. Mój apartament wygląda teraz lepiej, niż ja bym go posprzątał."
            </p>
            <div className="flex items-center gap-3 border-t border-slate-100 pt-6">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-700">
                <FaUser />
              </div>
              <div>
                <div className="text-sm font-bold text-[#3E2723]">Inwestor</div>
                <div className="text-xs text-slate-400">Zakopane Centrum</div>
              </div>
            </div>
          </div>

          {/* KARTA 3 */}
          <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-transparent hover:border-emerald-500 relative">
            <div className="absolute top-6 right-6 text-emerald-50 text-6xl">
              <FaQuoteRight />
            </div>
            <div className="flex gap-1 text-amber-400 mb-6">
              {[...Array(5)].map((_, i) => <FaStar key={i} className="text-sm" />)}
            </div>
            <p className="text-[#5D4037] text-lg leading-relaxed mb-8 font-serif italic">
              "Szukaliśmy ekipy, która po prostu weźmie odpowiedzialność. Nie trzeba mi dzwonić i sprawdzać, czy zamknęli okna. Wiedzą, co robią, są punktualni i uczciwi."
            </p>
            <div className="flex items-center gap-3 border-t border-slate-100 pt-6">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-700">
                <FaUser />
              </div>
              <div>
                <div className="text-sm font-bold text-[#3E2723]">Partner</div>
                <div className="text-xs text-slate-400">Warszawa</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;