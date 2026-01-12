'use client'

import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Co się dzieje, gdy apartament stoi pusty?",
      answer: "Koszty są minimalne. Regularnie monitorujemy techniczną kondycję (wilgoć, okna), aby zapobiec zniszczeniom wynikającym z braku nadzoru."
    },
    {
      question: "Jak wygląda kwestia dostępu do apartamentu?",
      answer: "Przyjmujemy klucze do depozytu lub współpracujemy z instalatorami Smart Lock. Bezpieczeństwo Twojego mienia jest dla nas absolutnym priorytetem."
    },
    {
      question: "Czy jesteście ubezpieczeni?",
      answer: "Tak. Posiadamy pełne OC działalności oraz polisę na mienie powierzone. Jesteśmy w pełni odpowiedzialni za powierzone nam obiekty."
    },
    {
      question: "Jak szybko reagujecie na awarie?",
      answer: "Jesteśmy na miejscu w Zakopanem. W kryzysowych sytuacjach reagujemy do 60 minut. Drobne naprawy są raportowane i realizowane w cyklu 24h."
    },
    {
      question: "Jak wygląda rozliczenie?",
      answer: "Przejrzystość. Po każdym miesiącu otrzymujesz zestawienie kosztów zużycia (prąd, woda, chemia) oraz wykaz wykonanych prac. Bez ukrytych opłat."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#3E2723] tracking-tight">
            Pytania
          </h2>
          <div className="h-1 w-20 bg-emerald-600 mt-4"></div>
        </div>

        <div className="flex flex-col">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`py-8 border-b border-slate-100 group cursor-pointer ${index === 0 ? 'border-t' : ''}`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex justify-between items-center group-hover:pr-2 transition-all duration-300">
                <h3 className="text-lg md:text-xl font-medium text-[#3E2723] pr-6 leading-snug">
                  {faq.question}
                </h3>
                <div className={`w-8 h-8 flex items-center justify-center transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}>
                  <FaPlus className="text-slate-300" />
                </div>
              </div>
              
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-40 mt-4' : 'max-h-0'}`}
              >
                <p className="text-slate-500 leading-relaxed text-lg font-light">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
