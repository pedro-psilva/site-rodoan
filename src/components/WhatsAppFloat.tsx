import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Phone, Mail, MapPin, Clock, Star, CheckCircle, Truck, Shield, Award, ArrowRight } from 'lucide-react';

const WhatsAppFloat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Mostrar o botão após 3 segundos
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('🚛 Olá! Gostaria de solicitar uma proposta personalizada de transporte.\n\nPreciso de informações sobre:\n\n• Origem:\n• Destino:\n• Tipo de carga:\n• Peso/Volume:\n• Prazo:\n\nAguardo retorno!');
    window.open(`https://wa.me/5511965683093?text=${message}`, '_blank');
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone',
      value: '(11) 96568-3093',
      subtitle: 'WhatsApp disponível',
      action: () => window.open('https://wa.me/5511965683093', '_blank'),
      highlight: true
    },
    {
      icon: Mail,
      title: 'E-mail',
      value: 'contato@rodoan.com.br',
      subtitle: 'Resposta em até 2h',
      action: () => window.open('mailto:contato@rodoan.com.br', '_blank'),
      highlight: false
    },
    {
      icon: MapPin,
      title: 'Endereço',
      value: 'São Paulo, SP',
      subtitle: 'Cobertura nacional',
      action: () => {},
      highlight: false
    },
    {
      icon: Clock,
      title: 'Horário',
      value: '24h / 7 dias',
      subtitle: 'Atendimento contínuo',
      action: () => {},
      highlight: true
    }
  ];

  const stats = [
    { number: '15+', label: 'Anos de Experiência', icon: Award },
    { number: '99.8%', label: 'Taxa de Entrega', icon: CheckCircle },
    { number: '50+', label: 'Veículos na Frota', icon: Truck },
    { number: '24/7', label: 'Monitoramento', icon: Shield }
  ];

  if (!isVisible) return null;

  return (
    <>
      {/* WhatsApp Float Button - Responsivo */}
      <div className="fixed bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group bg-green-500 hover:bg-green-600 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
        >
          <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" />
          
          {/* Pulse Animation */}
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
        </button>
      </div>

      {/* WhatsApp Chat Modal - Responsivo */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-end p-2 sm:p-4 md:p-6">
          <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl lg:rounded-3xl max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl w-full max-h-[90vh] overflow-y-auto animate-scale-in shadow-2xl">
            
            {/* Header */}
            <div className="bg-green-500 text-white p-3 sm:p-4 md:p-6 rounded-t-lg sm:rounded-t-xl md:rounded-t-2xl lg:rounded-t-3xl">
              <div className="flex items-center justify-between mb-2 sm:mb-3 md:mb-4">
                <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
                  <div className="bg-white/20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center">
                    <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold">Rodoan Transportes</h3>
                    <p className="text-green-100 text-xs sm:text-sm md:text-base">Online • Resposta em 5 min</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 sm:p-2 hover:bg-white/20 rounded-lg sm:rounded-xl transition-colors duration-200"
                >
                  <X className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-3 sm:p-4 md:p-6 lg:p-8">
              
              {/* Welcome Message */}
              <div className="bg-green-50 rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 mb-4 sm:mb-6 md:mb-8 border border-green-200">
                <div className="flex items-start space-x-2 sm:space-x-3 md:space-x-4">
                  <div className="bg-green-100 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Truck className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm sm:text-base md:text-lg font-bold text-green-800 mb-1 sm:mb-2">
                      🚛 Olá! Bem-vindo à Rodoan
                    </h4>
                    <p className="text-green-700 text-xs sm:text-sm md:text-base mb-2 sm:mb-3 md:mb-4">
                      Somos especialistas em transporte e logística. Como posso ajudá-lo hoje?
                    </p>
                    <div className="flex items-center space-x-1 sm:space-x-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400 fill-current" />
                      ))}
                      <span className="text-green-700 text-xs sm:text-sm font-medium ml-1 sm:ml-2">
                        4.9 (127 avaliações)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mb-4 sm:mb-6 md:mb-8">
                <h4 className="text-sm sm:text-base md:text-lg font-bold text-secondary-800 mb-3 sm:mb-4 md:mb-6">
                  Ações Rápidas
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                  <button
                    onClick={handleWhatsAppClick}
                    className="bg-green-500 hover:bg-green-600 text-white p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl md:rounded-2xl text-xs sm:text-sm md:text-base font-medium transition-colors duration-200 flex items-center justify-center space-x-1 sm:space-x-2"
                  >
                    <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                    <span>Solicitar Cotação</span>
                  </button>
                  
                  <button
                    onClick={() => window.open('tel:+5511965683093', '_blank')}
                    className="bg-secondary-100 hover:bg-secondary-200 text-secondary-700 p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl md:rounded-2xl text-xs sm:text-sm md:text-base font-medium transition-colors duration-200 flex items-center justify-center space-x-1 sm:space-x-2"
                  >
                    <Phone className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                    <span>Ligar Agora</span>
                  </button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mb-4 sm:mb-6 md:mb-8">
                <h4 className="text-sm sm:text-base md:text-lg font-bold text-secondary-800 mb-3 sm:mb-4 md:mb-6">
                  Informações de Contato
                </h4>
                <div className="space-y-2 sm:space-y-3 md:space-y-4">
                  {contactInfo.map((info, index) => (
                    <div
                      key={index}
                      onClick={info.action}
                      className={`group p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl md:rounded-2xl cursor-pointer transition-all duration-200 hover:scale-105 ${
                        info.highlight ? 'bg-accent-50 border border-accent-200' : 'bg-secondary-50 border border-secondary-200'
                      }`}
                    >
                      <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center ${
                          info.highlight ? 'bg-accent-100' : 'bg-secondary-100'
                        }`}>
                          <info.icon className={`h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 ${
                            info.highlight ? 'text-accent-600' : 'text-secondary-700'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <h5 className={`font-bold text-xs sm:text-sm md:text-base ${
                            info.highlight ? 'text-accent-700' : 'text-secondary-800'
                          }`}>
                            {info.title}
                          </h5>
                          <div className={`text-sm sm:text-base md:text-lg font-bold ${
                            info.highlight ? 'text-accent-600' : 'text-secondary-700'
                          }`}>
                            {info.value}
                          </div>
                          <div className="text-secondary-600 text-xs sm:text-xs md:text-sm">
                            {info.subtitle}
                          </div>
                        </div>
                        {info.highlight && (
                          <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-accent-500 group-hover:translate-x-1 transition-transform duration-200" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="mb-4 sm:mb-6 md:mb-8">
                <h4 className="text-sm sm:text-base md:text-lg font-bold text-secondary-800 mb-3 sm:mb-4 md:mb-6">
                  Nossa Empresa em Números
                </h4>
                <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="bg-secondary-50 p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl md:rounded-2xl text-center border border-secondary-200"
                    >
                      <div className="bg-white w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-1 sm:mb-2">
                        <stat.icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-secondary-700" />
                      </div>
                      <div className="text-lg sm:text-xl md:text-2xl font-bold text-secondary-800 mb-0.5 sm:mb-1">
                        {stat.number}
                      </div>
                      <div className="text-secondary-600 text-xs sm:text-xs md:text-sm font-medium">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main CTA */}
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl md:rounded-2xl text-sm sm:text-base md:text-lg font-bold transition-colors duration-200 flex items-center justify-center space-x-2 sm:space-x-3"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                <span>Iniciar Conversa no WhatsApp</span>
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
              </button>

              {/* Footer */}
              <div className="mt-3 sm:mt-4 md:mt-6 pt-2 sm:pt-3 md:pt-4 border-t border-secondary-200 text-center">
                <p className="text-secondary-500 text-xs sm:text-xs md:text-sm">
                  Resposta garantida em até 5 minutos
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WhatsAppFloat;