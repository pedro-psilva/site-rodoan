import React, { useState, useEffect } from 'react';
import { ArrowRight, Shield, Clock, Star, CheckCircle, Play, Award, Zap, Truck, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const benefits = [
    { icon: Shield, text: "Seguro Incluso", highlight: true },
    { icon: Clock, text: "Entrega Rápida", highlight: false },
    { icon: Star, text: "5 Estrelas", highlight: false },
    { icon: Award, text: "Certificado ISO", highlight: true },
  ];

  const stats = [
    { number: "15+", label: "Anos de Experiência", icon: Award },
    { number: "50k+", label: "Cargas Entregues", icon: CheckCircle },
    { number: "99.8%", label: "Taxa de Sucesso", icon: Star },
    { number: "24/7", label: "Suporte", icon: Clock },
    { number: "120+", label: "Veículos", icon: Truck },
    { number: "100%", label: "Brasil", icon: MapPin },
  ];

  // Auto slide dos benefícios
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % benefits.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background - 60% (tons neutros claros) */}
      <div className="absolute inset-0">
        {/* Imagem de Caminhão */}
        <div className="absolute inset-0">
          <img
            src="/images/rodoan-frota-banner.jpeg"
            alt="Frota Rodoan"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        
        {/* Background neutro */}
        <div className="absolute inset-0 bg-secondary-50/60"></div>

        {/* Elementos Flutuantes Modernos - Responsivos */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Orbs Animados - Ajustados para mobile */}
          <div className="absolute top-10 left-4 w-8 h-8 sm:top-20 sm:left-10 sm:w-16 sm:h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 bg-primary-200/30 rounded-full blur-md sm:blur-lg md:blur-xl animate-float"></div>
          <div className="absolute top-20 right-4 w-6 h-6 sm:top-40 sm:right-20 sm:w-12 sm:h-12 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-accent-200/40 rounded-full blur-md sm:blur-lg md:blur-xl animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-16 left-1/4 w-6 h-6 sm:bottom-32 sm:w-8 sm:h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 bg-secondary-200/50 rounded-full blur-sm sm:blur-md md:blur-lg animate-float" style={{animationDelay: '4s'}}></div>
          
          {/* Linhas Dinâmicas - Ocultas em mobile para melhor performance */}
          <div className="hidden sm:block absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-300/50 to-transparent animate-pulse"></div>
          <div className="hidden sm:block absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-300/40 to-transparent animate-pulse" style={{animationDelay: '2s'}}></div>
          
          {/* Partículas Flutuantes - Reduzidas em mobile */}
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full animate-float ${
                i % 3 === 0 ? 'bg-primary-300/50' : 
                i % 3 === 1 ? 'bg-secondary-300/60' : 
                'bg-accent-300/50'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
          
          {/* Coluna Esquerda - Conteúdo */}
          <div className="text-center lg:text-left space-y-4 sm:space-y-6 lg:space-y-8 animate-fade-in-up">
            
            {/* Badge de Destaque - 10% (cor de destaque) */}
            <div className="inline-flex items-center px-2 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-full bg-accent-100 border border-accent-200">
              <Zap className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 text-accent-600 mr-1.5 sm:mr-2" />
              <span className="text-accent-700 font-medium text-xs sm:text-sm">Liderança em Transporte Nacional</span>
            </div>

            {/* Título Principal - 30% (texto/elementos) */}
            <div className="space-y-2 sm:space-y-3 md:space-y-4">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold font-poppins text-secondary-800 leading-tight">
                <span className="block">Transporte</span>
                <span className="block text-primary-600">
                  Empresarial
                </span>
                <span className="block text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl text-secondary-700">
                  de Excelência
                </span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-secondary-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed px-2 sm:px-4 lg:px-0">
                Economize até <span className="text-accent-600 font-bold">40%</span> no seu frete com 
                nossa tecnologia avançada de rastreamento e{' '}
                <span className="text-accent-600 font-bold">seguro incluso</span>
              </p>
            </div>

            {/* CTA Principal - 10% (cor de destaque) */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 justify-center lg:justify-start px-2 sm:px-4 lg:px-0">
              <button 
                onClick={() => {
                  const message = encodeURIComponent('🚛 Olá! Gostaria de solicitar uma cotação grátis de transporte. Preciso de informações sobre:\n\n• Origem:\n• Destino:\n• Tipo de carga:\n• Peso/Volume:\n• Prazo:\n\nAguardo retorno!');
                  window.open(`https://wa.me/5511965683093?text=${message}`, '_blank');
                }}
                className="group btn btn-accent text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4"
              >
                <span>Solicitar Cotação Grátis</span>
                <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>

          {/* Coluna Direita - Estatísticas - Ocultas quando largura < 900px */}
          <div className="hidden min-[900px]:block animate-fade-in-right px-2 sm:px-4 lg:px-0">
            <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-2 sm:p-3 md:p-4 lg:p-6 border border-secondary-200 hover:shadow-lg transition-all duration-300 hover:scale-105 group shadow-card"
                  style={{
                    animationDelay: `${index * 200}ms`,
                    animation: 'fadeInUp 0.8s ease-out forwards'
                  }}
                >
                  <div className="flex items-center space-x-1.5 sm:space-x-2 md:space-x-3 lg:space-x-4">
                    <div className="p-1.5 sm:p-2 md:p-3 bg-accent-100 rounded-lg sm:rounded-xl group-hover:bg-accent-200 transition-colors duration-300">
                      <stat.icon className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 text-accent-600" />
                    </div>
                    <div>
                      <div className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-secondary-800 font-poppins">
                        {stat.number}
                      </div>
                      <div className="text-secondary-600 text-xs sm:text-sm font-medium leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Vídeo (Placeholder) */}
      {isVideoPlaying && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-4 sm:p-6 max-w-2xl w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-secondary-800">Como Funciona o Rodoan</h3>
              <button
                onClick={() => setIsVideoPlaying(false)}
                className="p-2 hover:bg-secondary-100 rounded-lg transition-colors duration-200"
              >
                ×
              </button>
            </div>
            <div className="aspect-video bg-secondary-200 rounded-lg flex items-center justify-center">
              <p className="text-secondary-600">Vídeo explicativo em desenvolvimento</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;