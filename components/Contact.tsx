import React from "react";
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapPin 
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="bg-white">
      <div className="flex flex-col lg:flex-row min-h-[80vh]">
        
  
        <div className="relative w-full lg:w-1/2 h-[40vh] lg:h-auto bg-slate-100 overflow-hidden group">
          <div className="w-full h-full">
            <iframe 
              src="https://maps.google.com/maps?q=Zakopane&t=&z=13&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              loading="lazy"
              title="Mapa Zakopane"
              className="grayscale group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>
          
          <div className="hidden lg:block absolute bottom-8 left-8 bg-white/90 backdrop-blur px-6 py-4 rounded-xl shadow-lg">
            <p className="text-[#3E2723] font-bold flex items-center gap-2">
              <FaMapPin className="text-emerald-600" /> Zakopane
            </p>
          </div>
        </div>

        <div className="w-full lg:w-1/2 bg-[#F5F1E6] p-6 md:p-12 lg:p-20 flex flex-col justify-center relative overflow-hidden">
          
          <div className="lg:hidden absolute top-0 right-0 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>

          <div className="relative z-10 w-full max-w-lg mx-auto space-y-10 lg:max-w-none">
            
            <div>
              <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-2 block">
                Kontakt z nami
              </span>
              <h2 className="text-3xl lg:text-5xl font-bold text-[#3E2723] leading-tight">
                Czekamy na telefon.
              </h2>
            </div>

            <div>
              <a 
                href="tel:+48600000000" 
                className="group block"
              >
                <div className="flex items-center gap-3 text-emerald-700 font-bold uppercase tracking-widest text-xs mb-4">
                  <div className="w-8 h-[2px] bg-emerald-700"></div>
                  <span>Zadzwoń teraz</span>
                </div>
                <div className="text-4xl lg:text-6xl font-black text-[#3E2723] leading-none tracking-tight group-hover:text-emerald-600 transition-colors">
                  +48 600 000 000
                </div>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              <div>
                <div className="flex items-center gap-2 text-[#8D6E63] font-bold uppercase text-xs mb-3">
                  <FaEnvelope className="text-[#3E2723]" />
                  <span>Email</span>
                </div>
                <a href="mailto:gorskaopiekanieruchomosci@onet.pl" className="text-[#3E2723] text-lg font-semibold hover:text-emerald-600 transition-colors block">
                  gorskaopiekanieruchomosci@onet.pl
                </a>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#8D6E63] font-bold uppercase text-xs mb-3">
                  <FaMapPin className="text-[#3E2723]" />
                  <span>Biuro</span>
                </div>
                <p className="text-[#3E2723] text-lg font-medium">
                  Zakopane,<br/>
                  Kościelisko
                </p>
              </div>

            </div>

            <div className="pt-8 border-t border-[#D7CCC8]">
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm font-medium text-[#5D4037]">
                <div>
                  <span className="block text-[#3E2723] font-bold uppercase text-xs mb-1">Pon - Pt</span>
                  08:00 - 20:00
                </div>
                <div>
                  <span className="block text-[#3E2723] font-bold uppercase text-xs mb-1">Sobota</span>
                  09:00 - 18:00
                </div>
                <div>
                  <span className="block text-[#3E2723] font-bold uppercase text-xs mb-1">Awaria</span>
                  24/7
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;