import React from 'react';
import Link from 'next/link';
import { getCurrentYear } from '@/lib/utils';

const Footer: React.FC = () => {
  const currentYear = getCurrentYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">Cri-Car Auto</h3>
            <p className="text-gray-300 mb-4">
              La tua concessionaria di fiducia per auto usate e nuove. 
              Qualità, trasparenza e professionalità al servizio dei nostri clienti.
            </p>
            <div className="space-y-2 text-sm text-gray-300">
              <p>📍 Via Roma 123, 12345 Milano</p>
              <p>📞 +39 000 000 0000</p>
              <p>✉️ info@cri-car-auto.it</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Link Rapidi</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/" 
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/auto" 
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Catalogo Auto
                </Link>
              </li>
              <li>
                <Link 
                  href="/chi-siamo" 
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Chi Siamo
                </Link>
              </li>
              <li>
                <Link 
                  href="/contatti" 
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  Contatti
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Servizi</h4>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-300">Auto Usate</span>
              </li>
              <li>
                <span className="text-gray-300">Auto Nuove</span>
              </li>
              <li>
                <span className="text-gray-300">Finanziamenti</span>
              </li>
              <li>
                <span className="text-gray-300">Assicurazioni</span>
              </li>
              <li>
                <span className="text-gray-300">Assistenza</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Cri-Car Auto. Tutti i diritti riservati.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link 
                href="/privacy" 
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/cookie" 
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
              >
                Cookie Policy
              </Link>
              <Link 
                href="/termini" 
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
              >
                Termini e Condizioni
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export { Footer }; 