import React from "react";
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapPin, 
  FaFacebookF, 
  FaInstagram 
} from "react-icons/fa";

const Topbar = () => {
  return (
    <div className="hidden md:block bg-[#F5F1E6] border-b border-[#E6E1D6]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center py-3 gap-3 md:gap-0 text-[#5D4037] text-xs md:text-sm">

          <div className="flex items-center gap-2 justify-center md:justify-start w-full md:w-auto font-semibold">
            <FaMapPin className="text-[#8D6E63]" />
            <span>Zakopane • Kościelisko</span>
          </div>

          <div className="flex items-center gap-4 justify-center w-full md:w-auto">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-emerald-600 hover:scale-110 transition-all duration-200"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-emerald-600 hover:scale-110 transition-all duration-200"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-2 md:gap-6 font-medium w-full md:w-auto">
            <a 
              href="tel:+48600000000" 
              className="flex items-center gap-2 hover:text-emerald-600 transition-colors"
            >
              <FaPhoneAlt />
              <span className="md:inline">+48 600 000 000</span>
            </a>

            <a 
              href="mailto:gorskaopiekanieruchomosci@onet.pl" 
              className="flex items-center gap-2 hover:text-emerald-600 transition-colors"
            >
              <FaEnvelope />
              <span className="hidden md:inline">gorskaopieka@onet.pl</span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Topbar;
