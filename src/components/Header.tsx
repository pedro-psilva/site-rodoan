import React, { useState, useEffect } from 'react';
import { Menu, X, Truck, Phone, Mail, Shield, ArrowRight } from 'lucide-react';

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  const menuItems = [
    { name: 'Início', href: '#hero', icon: 'home' },
    { name: 'Quem Somos', href: '#about', icon: 'info' },
    { name: 'Serviços', href: '#services', icon: 'service' },
    { name: 'Frota e Equipamentos', href: '#fleet', icon: 'truck' },

    { name: 'Galeria', href: '#gallery', icon: 'gallery' },
    { name: 'Contato', href: '#contact', icon: 'contact' },
  ];

  // Detectar scroll para efeito de header transparente e visibilidade
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
      
      // Controlar visibilidade do header baseado na direção do scroll
      if (scrollTop > lastScrollY && scrollTop > 100) {
        // Rolando para baixo - esconder header
        setIsVisible(false);
      } else if (scrollTop < lastScrollY) {
        // Rolando para cima - mostrar header
        setIsVisible(true);
      }
      
      setLastScrollY(scrollTop);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Detectar seção ativa baseada no scroll
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = menuItems.map(item => item.href.replace('#', ''));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const handleMenuClick = (href: string) => {
    setIsMenuOpen(false);
    
    // Smooth scroll para a seção
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <>
      {/* Top Bar - Informações de Contato */}
      <div className="hidden lg:block bg-secondary-800 text-white py-2 fixed top-0 left-0 right-0 z-50">
        <div className="w-full">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6 pl-10">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-accent-500" />
                <span>(31) 3388-1177</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-accent-500" />
                <span>contato@rodoan.com.br</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 pr-10">
              <Shield className="h-4 w-4 text-accent-500" />
              <span>Transporte Seguro 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header 
        className={`fixed top-0 lg:top-8 left-0 right-0 z-40 transition-all duration-500 ease-out ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-corporate border-b border-secondary-200/50' 
            : 'bg-white/90 backdrop-blur-sm shadow-lg'
        } ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="w-full">
          <div className="flex items-center h-16 sm:h-20">
            
            {/* Logo Section */}
            <div className="flex items-center flex-shrink-0 mr-auto pl-10">
              <div className="relative group">
                <div className="absolute -inset-1 sm:-inset-2 bg-secondary-200 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <img 
                  src="/images/logo-rodoan-transp.png" 
                  alt="Rodoan Transporte - Líder em Logística" 
                  className="relative h-10 w-auto sm:h-14 rounded-lg transition-all duration-300"
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1 flex-shrink-0 ml-auto">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMenuClick(item.href);
                  }}
                  className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-200 group ${
                    activeSection === item.href.replace('#', '')
                                      ? 'text-accent-500 bg-secondary-100'
                : 'text-secondary-600 hover:text-accent-500 hover:bg-secondary-100/50'
                  }`}
                >
                  {item.name}
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-accent-500 transform origin-left transition-transform duration-200 ${
                    activeSection === item.href.replace('#', '') 
                      ? 'scale-x-100' 
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}></span>
                </a>
              ))}
              
              {/* CTA Button */}
              <div className="ml-6 pr-10">
                <button 
                  onClick={() => {
                    const message = encodeURIComponent('🚛 Olá! Gostaria de solicitar uma cotação grátis de transporte. Preciso de informações sobre:\n\n• Origem:\n• Destino:\n• Tipo de carga:\n• Peso/Volume:\n• Prazo:\n\nAguardo retorno!');
                    window.open(`https://wa.me/5531982130975?text=${message}`, '_blank');
                  }}
                  className="btn btn-accent group text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
                >
                  <span>Cotação Grátis</span>
                  <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </nav>

            {/* Mobile menu button */}
            <button
              className="lg:hidden relative p-2 rounded-lg text-secondary-600 hover:text-accent-500 hover:bg-secondary-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-500"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
            >
              <div className="relative w-6 h-6">
                <span className={`absolute top-0 left-0 w-full h-0.5 bg-current transform transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2.5' : ''
                }`}></span>
                <span className={`absolute top-2.5 left-0 w-full h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}></span>
                <span className={`absolute top-5 left-0 w-full h-0.5 bg-current transform transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''
                }`}></span>
              </div>
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <div className="py-4 space-y-2 border-t border-secondary-200">
              {menuItems.map((item, index) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMenuClick(item.href);
                  }}
                  className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 transform ${
                    activeSection === item.href.replace('#', '')
                                      ? 'text-accent-500 bg-secondary-100 translate-x-2'
                : 'text-secondary-600 hover:text-accent-500 hover:bg-secondary-100/50 hover:translate-x-2'
                  }`}
                  style={{ 
                    animationDelay: `${index * 50}ms`,
                    animation: isMenuOpen ? 'slideInLeft 0.3s ease-out forwards' : 'none'
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-sm sm:text-base">{item.name}</span>
                    {activeSection === item.href.replace('#', '') && (
                      <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></div>
                    )}
                  </div>
                </a>
              ))}
              
              {/* Mobile CTA */}
              <div className="pt-4 border-t border-secondary-200 mx-4">
                <button 
                  onClick={() => {
                    const message = encodeURIComponent('🚛 Olá! Gostaria de solicitar uma cotação grátis de transporte. Preciso de informações sobre:\n\n• Origem:\n• Destino:\n• Tipo de carga:\n• Peso/Volume:\n• Prazo:\n\nAguardo retorno!');
                    window.open(`https://wa.me/5531982130975?text=${message}`, '_blank');
                  }}
                  className="w-full btn btn-accent text-sm sm:text-base px-4 sm:px-6 py-3"
                >
                  <span>Solicitar Cotação Grátis</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>

              {/* Mobile Contact Info */}
              <div className="pt-4 mx-4 space-y-3">
                <div className="flex items-center space-x-3 text-xs sm:text-sm text-secondary-500">
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-accent-500" />
                  <span>(31) 3388-1177</span>
                </div>
                <div className="flex items-center space-x-3 text-xs sm:text-sm text-secondary-500">
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 text-accent-500" />
                  <span>contato@rodoan.com.br</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>


    </>
  );
};

export default Header;