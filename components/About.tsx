import React from "react";


const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 items-center shadow-2xl rounded-3xl overflow-hidden border border-slate-100">
          
          <div className="w-full lg:w-1/2 h-[400px] lg:h-[600px] relative">
            <img 
              src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2000&auto=format&fit=crop" 
              alt="Widok z okna apartamentu w górach"
              className="w-full h-full object-cover"
            />
            
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-md border border-white/50">
              <span className="text-xs font-bold text-[#3E2723] uppercase tracking-wider">
                Zakopane • Widok na Tatry
              </span>
            </div>
          </div>

          <div className="w-full lg:w-1/2 bg-[#F5F1E6] p-8 md:p-16 flex flex-col justify-center relative">
            <div className="relative z-10">
              
              <div className="mb-8">
                <span className="text-emerald-600 font-bold uppercase tracking-[0.2em] text-xs mb-3 block">O nas</span>
                <h2 className="text-3xl md:text-5xl font-bold text-[#3E2723] leading-tight">
                  Twój spokój to nasza <br/>misja codzienna.
                </h2>
              </div>

              <p className="text-lg text-slate-700 leading-relaxed mb-6 font-medium">
                Górska Opieka Nieruchomości powstała z prostego powodu. Własny apartament w górach ma być źródłem przyjemności, a nie listą zadań do odhaczenia w telefonie.
              </p>
              <p className="text-slate-600 leading-relaxed mb-10">
                Dostarczamy pełną obsługę właścicielską. My jesteśmy na miejscu, sprawdzamy jakość, pilnujemy harmonogramu i reagujemy na problemy. Ty dostajesz raport i spokój.
              </p>

              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[#D7CCC8]">
                <div>
                  <div className="text-3xl font-bold text-[#3E2723]">100%</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Zadowolonych</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#3E2723]">24/7</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Kontakt</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;