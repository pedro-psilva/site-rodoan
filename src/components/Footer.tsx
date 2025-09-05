import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Logo e Descrição */}
          <div>
            <img 
              src="/images/logo-rodoan.jpg" 
              alt="Rodoan Transporte" 
              className="h-16 w-auto rounded-lg mb-4"
            />
            <p className="text-secondary-300 leading-relaxed">
              Conectando o Brasil com segurança, tecnologia e confiança.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="#hero" className="text-secondary-300 hover:text-accent-500 transition-colors">Início</a></li>
              <li><a href="#about" className="text-secondary-300 hover:text-accent-500 transition-colors">Quem Somos</a></li>
              <li><a href="#services" className="text-secondary-300 hover:text-accent-500 transition-colors">Serviços</a></li>
              <li><a href="#fleet" className="text-secondary-300 hover:text-accent-500 transition-colors">Frota e Equipamentos</a></li>

              <li><a href="#gallery" className="text-secondary-300 hover:text-accent-500 transition-colors">Galeria</a></li>
              <li><a href="#contact" className="text-secondary-300 hover:text-accent-500 transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Informações de Contato */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contato</h3>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-accent-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-secondary-300 text-sm">
                    Rua Rio Paranaguá, 1145<br />
                    Parque Riacho das Pedras<br />
                    Contagem - MG
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-accent-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-secondary-300 text-sm">
                    (31) 3388-1177<br />
                    (31) 98213-0975 (WhatsApp)
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-accent-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-secondary-300 text-sm">
                    contato@rodoan.com.br
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-secondary-700 text-center">
          <p className="text-secondary-400 text-sm">
            &copy; 2025 Rodoan Logística e Transportes Ltda. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;