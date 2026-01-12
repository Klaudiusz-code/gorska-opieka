import React from "react";
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt,
  FaShieldAlt
} from "react-icons/fa";
import { 
  FaFacebookF,
  FaInstagram
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#3E2723] text-[#D7CCC8] pt-12 pb-12 relative overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-24">
          
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 lg:p-10 rounded-3xl">
            
            <div className="mb-8">
              <span className="text-3xl font-serif font-bold text-white tracking-tight block">
                Górska Opieka
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-300 mb-8 max-w-xs">
              Zaufany partner dla właścicieli apartamentów na Podhalu. Zapewniamy kompleksową obsługę w najwyższym standardzie.
            </p>

            <div className="flex gap-4">
              <a href="#" className="group relative">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#8D6E63] border border-white/20 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all duration-300">
                    <FaFacebookF className="text-sm" />
                 </div>
              </a>
              <a href="#" className="group relative">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#8D6E63] border border-white/20 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all duration-300">
                    <FaInstagram className="text-sm" />
                 </div>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-8 font-bold uppercase tracking-wide">
              Menu
            </h4>
            <ul className="space-y-5">
              {['services', 'about', 'process', 'faq', 'contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item}`} className="text-slate-400 hover:text-white transition-colors group inline-flex items-center">
                    <span className="capitalize">{item === 'faq' ? 'Pytania' : item === 'process' ? 'Jak działamy' : item === 'services' ? 'Usługi' : item}</span>
                    <span className="w-0 group-hover:w-4 h-px bg-emerald-600 transition-all duration-300 ml-2"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-serif text-lg mb-8 font-bold uppercase tracking-wide">
              Kontakt
            </h4>
            
            <div className="space-y-5">
              <a href="tel:+48600000000" className="group flex items-start gap-4 p-4 -mx-4 rounded-xl border border-white/5 hover:bg-white/5 transition-colors">
                <div className="w-12 h-12 rounded-full bg-emerald-900/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors flex-shrink-0">
                  <FaPhone className="text-lg" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                    Zadzwoń do nas
                  </div>
                  <div className="text-slate-400 text-xs font-mono mt-1">
                    Dostępny 24/7
                  </div>
                </div>
              </a>

              <a href="mailto:gorskaopiekanieruchomosci@onet.pl" className="group flex items-start gap-4 p-4 -mx-4 rounded-xl border border-white/5 hover:bg-white/5 transition-colors">
                <div className="w-12 h-12 rounded-full bg-emerald-900/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors flex-shrink-0">
                  <FaEnvelope className="text-lg" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors break-words">
                    Napisz do nas
                  </div>
                  <div className="text-slate-400 text-xs font-mono mt-1">
                    Odpowiedz w 24h
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 -mx-4 rounded-xl border border-white/5">
                <div className="w-12 h-12 rounded-full bg-emerald-900/30 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <FaMapMarkerAlt className="text-lg" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold text-white">
                    Zakopane • Kościelisko
                  </div>
                  <div className="text-slate-400 text-xs font-mono mt-1">
                    Małopolska, Polska
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-xs text-slate-500 text-center md:text-left">
            © {new Date().getFullYear()} Górska Opieka Nieruchomości.
            <span className="mx-2 text-slate-700">•</span>
            <a href="/polityka-prywatnosci" className="hover:text-white transition-colors underline decoration-transparent hover:underline decoration-emerald-500 underline-offset-2">
              Polityka Prywatności
            </a>
          </div>

          <div className="flex items-center gap-3 bg-[#2D1B15] px-5 py-2.5 rounded-full border border-white/5 hover:bg-emerald-900/50 transition-colors duration-300">
             <span className="text-[#A1887F] text-[10px] font-bold uppercase tracking-widest">
               Created by
             </span>
             <a 
               href="https://klaudiuszdev.pl" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="text-white hover:text-emerald-400 text-sm font-semibold tracking-wide flex items-center gap-2"
             >
               <span>klaudiuszdev</span>
               <FaShieldAlt className="text-[#A1887F] text-[10px]" />
             </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;