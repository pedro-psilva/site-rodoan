import React from 'react';
import { Truck, Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, Shield, Award, Clock, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook', color: 'hover:text-blue-400' },
    { icon: Instagram, href: 'https://www.instagram.com/rodoantransportes', name: 'Instagram', color: 'hover:text-pink-400' },
    { icon: Linkedin, href: '#', name: 'LinkedIn', color: 'hover:text-blue-500' },
    { icon: Twitter, href: '#', name: 'Twitter', color: 'hover:text-sky-400' },
  ];

  const quickLinks = [
    { name: 'Início', href: '#hero' },
    { name: 'Quem Somos', href: '#about' },
    { name: 'Serviços', href: '#services' },
    { name: 'Frota', href: '#fleet' },
    { name: 'Segurança', href: '#security' },
    { name: 'Contato', href: '#contact' },
  ];

  const services = [
    { name: 'Transporte Rodoviário', href: '#services' },
    { name: 'Logística Integrada', href: '#services' },
    { name: 'Rastreamento 24h', href: '#services' },
    { name: 'Seguro Total', href: '#services' },
    { name: 'Consultoria Logística', href: '#services' },
  ];

  const certifications = [
    { icon: Shield, name: 'ISO 9001:2015' },
    { icon: Award, name: 'ANTT Credenciada' },
    { icon: Clock, name: 'Suporte 24/7' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900 text-neutral-300 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          
          {/* Logo e Descrição */}
          <div className="sm:col-span-2 space-y-4 sm:space-y-6">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="relative group">
                <div className="absolute -inset-1 sm:-inset-2 bg-gradient-to-r from-primary-600 to-accent-500 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
                <img 
                  src="/images/logo-rodoan.jpg" 
                  alt="Rodoan Transporte - Líder em Logística" 
                  className="relative h-12 w-auto sm:h-16 rounded-lg shadow-lg"
                />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold font-poppins bg-gradient-to-r from-white to-neutral-300 bg-clip-text text-transparent">
                  Rodoan
                </h2>
                <p className="text-accent-400 font-medium text-xs sm:text-sm tracking-wide">
                  TRANSPORTE EMPRESARIAL
                </p>
              </div>
            </div>
            
            <p className="text-neutral-400 leading-relaxed text-base sm:text-lg max-w-lg">
              Há mais de <span className="text-accent-400 font-semibold">15 anos</span> conectando o Brasil 
              com segurança, tecnologia e confiança. Sua carga é nossa responsabilidade, 
              seu sucesso é nossa meta.
            </p>

            {/* Certificações */}
            <div className="space-y-3 sm:space-y-4">
              <h4 className="text-white font-semibold text-sm sm:text-base">Certificações e Qualidade</h4>
              <div className="flex flex-wrap gap-2 sm:gap-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm rounded-lg px-2 py-1 sm:px-3 sm:py-2 border border-white/10"
                  >
                    <cert.icon className="h-3 w-3 sm:h-4 sm:w-4 text-accent-400" />
                    <span className="text-xs sm:text-sm text-neutral-300">{cert.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Redes Sociais */}
            <div className="space-y-3 sm:space-y-4">
              <h4 className="text-white font-semibold text-sm sm:text-base">Siga-nos</h4>
              <div className="flex space-x-3 sm:space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="group p-2 sm:p-3 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl border border-white/10 hover:border-accent-400/50 transition-all duration-300 hover:scale-110"
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon className={`h-4 w-4 sm:h-5 sm:w-5 text-neutral-400 group-hover:text-accent-400 transition-colors duration-300`} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Links Rápidos */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-lg sm:text-xl font-bold text-white font-poppins">Links Rápidos</h3>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="group flex items-center text-neutral-400 hover:text-accent-400 transition-all duration-200 text-sm sm:text-base"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector(link.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-accent-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-3 sm:pt-4 border-t border-white/10">
              <h4 className="text-white font-semibold mb-2 sm:mb-3 text-sm sm:text-base">Nossos Serviços</h4>
              <ul className="space-y-1 sm:space-y-2">
                {services.slice(0, 3).map((service, index) => (
                  <li key={index}>
                    <a
                      href={service.href}
                      className="text-xs sm:text-sm text-neutral-400 hover:text-accent-400 transition-colors duration-200"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Informações de Contato */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-lg sm:text-xl font-bold text-white font-poppins">Contato</h3>
            
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start space-x-2 sm:space-x-3 p-3 sm:p-4 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl border border-white/10">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-accent-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-medium mb-1 text-sm sm:text-base">Endereço</h4>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    Rua Rio Paranaguá, 1145<br />
                    Parque Riacho das Pedras<br />
                    Contagem - MG, CEP 32280-300
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-2 sm:space-x-3 p-3 sm:p-4 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl border border-white/10">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-accent-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-medium mb-1 text-sm sm:text-base">Telefones</h4>
                  <p className="text-xs sm:text-sm text-neutral-400">
                    (31) 3388-1177<br />
                    (31) 98213-0975 (WhatsApp)
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-2 sm:space-x-3 p-3 sm:p-4 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl border border-white/10">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-accent-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-medium mb-1 text-sm sm:text-base">E-mail</h4>
                  <p className="text-xs sm:text-sm text-neutral-400">
                    contato@rodoan.com.br
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-accent-600/20 to-primary-600/20 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-accent-400/30">
              <h4 className="text-accent-400 font-semibold mb-2 text-sm sm:text-base">Atendimento 24/7</h4>
              <p className="text-xs sm:text-sm text-neutral-300">
                Emergências e suporte técnico disponível 24 horas por dia, 7 dias por semana.
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/20">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-poppins mb-3 sm:mb-4">
              Receba Nossas Novidades
            </h3>
            <p className="text-neutral-400 mb-4 sm:mb-6 text-sm sm:text-base">
              Fique por dentro das inovações em logística e ofertas especiais
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent text-sm sm:text-base"
              />
              <button className="btn btn-accent px-4 sm:px-6 py-2 sm:py-3 whitespace-nowrap text-sm sm:text-base">
                Inscrever-se
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/20">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-3 sm:space-y-4 lg:space-y-0">
            <div className="text-neutral-400 text-xs sm:text-sm text-center lg:text-left">
              <p>&copy; 2024 Rodoan Transporte Ltda. Todos os direitos reservados.</p>
              <p className="mt-1">CNPJ: 00.000.000/0001-00 | ANTT: 000000</p>
            </div>
            
            <div className="flex flex-wrap justify-center lg:justify-end items-center gap-4 sm:gap-6 text-xs sm:text-sm">
              <a href="#" className="text-neutral-400 hover:text-accent-400 transition-colors duration-200">
                Política de Privacidade
              </a>
              <a href="#" className="text-neutral-400 hover:text-accent-400 transition-colors duration-200">
                Termos de Uso
              </a>
              <a href="#" className="text-neutral-400 hover:text-accent-400 transition-colors duration-200">
                Cookies
              </a>
              <button
                onClick={scrollToTop}
                className="flex items-center space-x-1 text-neutral-400 hover:text-accent-400 transition-colors duration-200"
              >
                <ArrowUp className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>Voltar ao Topo</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;