import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Truck, Shield, Clock, Star, CheckCircle, Award, Zap, MapPin, Users, Wrench } from 'lucide-react';

const Fleet: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const fleetData = [
    {
      id: 1,
      name: 'Truck Tractor Scania R420',
      type: 'Cavalo Mecânico',
      capacity: '25 toneladas',
      features: ['Motor 420cv', 'Suspensão pneumática', 'Cabine climatizada', 'GPS integrado'],
      image: '/images/rodoan-frota-banner.jpeg',
      location: 'São Paulo, SP'
    },
    {
      id: 2,
      name: 'Truck Mercedes-Benz Actros 2651',
      type: 'Truck 6x2',
      capacity: '30 toneladas',
      features: ['Motor 510cv', 'Transmissão automática', 'Sistema de frenagem ABS', 'Monitoramento remoto'],
      image: '/images/rodoan-frota1.jpg',
      location: 'Rio de Janeiro, RJ'
    },
    {
      id: 3,
      name: 'Truck Volvo FH 460',
      type: 'Truck 6x4',
      capacity: '35 toneladas',
      features: ['Motor 460cv', 'Suspensão adaptativa', 'Sistema de segurança avançado', 'Telemetria completa'],
      image: '/images/rodoan-frota2.jpg',
      location: 'Belo Horizonte, MG'
    },
    {
      id: 4,
      name: 'Truck Iveco Stralis 460',
      type: 'Truck 6x2',
      capacity: '28 toneladas',
      features: ['Motor 460cv', 'Cabine espaçosa', 'Sistema de navegação', 'Controle de estabilidade'],
      image: '/images/rodoan-frota3.jpg',
      location: 'Curitiba, PR'
    },
    {
      id: 5,
      name: 'Truck Scania G410',
      type: 'Truck 6x4',
      capacity: '32 toneladas',
      features: ['Motor 410cv', 'Transmissão manual', 'Suspensão robusta', 'Sistema de monitoramento'],
      image: '/images/rodoan-frota4.jpg',
      location: 'Salvador, BA'
    }
  ];

  const stats = [
    { number: '50+', label: 'Veículos na Frota', icon: Truck },
    { number: '99.8%', label: 'Taxa de Entrega', icon: CheckCircle },
    { number: '24/7', label: 'Monitoramento', icon: Clock },
    { number: '15+', label: 'Anos de Experiência', icon: Award }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % fleetData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, fleetData.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % fleetData.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + fleetData.length) % fleetData.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-secondary-50 relative overflow-hidden" id="fleet">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-secondary-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-2 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-full bg-accent-100 border border-accent-200 mb-3 sm:mb-4 md:mb-6">
            <Truck className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 text-accent-600 mr-1.5 sm:mr-2" />
            <span className="text-accent-700 font-medium text-xs sm:text-sm">Frota Moderna</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold font-poppins text-secondary-800 mb-3 sm:mb-4 md:mb-6">
            Nossa <span className="text-primary-600">Frota</span>
          </h2>
          
          <p className="text-base sm:text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed px-2 sm:px-4 lg:px-0">
            Frota moderna e bem equipada para atender todas as suas necessidades de transporte com segurança e eficiência.
          </p>
        </div>

        {/* Fleet Slider - Responsivo */}
        <div className="relative mb-8 sm:mb-12 md:mb-16">
          {/* Main Slide */}
          <div className="relative bg-white rounded-lg sm:rounded-xl md:rounded-2xl lg:rounded-3xl overflow-hidden shadow-card">
            <div className="relative h-48 sm:h-64 md:h-80 lg:h-96">
              <img
                src={fleetData[currentSlide].image}
                alt={fleetData[currentSlide].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="p-3 sm:p-4 md:p-6 lg:p-8">
              <div className="mb-3 sm:mb-4 md:mb-6">
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-secondary-800 mb-1.5 sm:mb-2">
                  {fleetData[currentSlide].name}
                </h3>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 mb-2 sm:mb-3 md:mb-4">
                  <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1.5 bg-secondary-100 text-secondary-700 text-xs sm:text-sm font-medium rounded-full">
                    {fleetData[currentSlide].type}
                  </span>
                  <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1.5 bg-accent-100 text-accent-700 text-xs sm:text-sm font-medium rounded-full">
                    {fleetData[currentSlide].capacity}
                  </span>
                </div>
                <p className="text-secondary-600 text-xs sm:text-sm md:text-base">
                  <MapPin className="inline h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  {fleetData[currentSlide].location}
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4 md:mb-6">
                {fleetData[currentSlide].features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-1.5 sm:space-x-2 md:space-x-3">
                    <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-accent-500 flex-shrink-0" />
                    <span className="text-secondary-700 text-xs sm:text-sm md:text-base">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4">
                <button 
                  onClick={() => {
                    const message = encodeURIComponent('Olá! Gostaria de solicitar uma cotação, segue as informações:\n\n• Origem:\n• Destino:\n• Tipo de carga:\n• Peso/Volume:\n• Prazo:\n\nAguardo retorno!');
                    window.open(`https://wa.me/5511965683093?text=${message}`, '_blank');
                  }}
                  className="btn btn-accent text-xs sm:text-sm md:text-base py-2.5 sm:py-3 md:py-4"
                >
                  <span>Solicitar Cotação</span>
                  <Truck className="ml-2 h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 md:left-6 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white p-2 sm:p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-10"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-secondary-700" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 md:right-6 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white p-2 sm:p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-10"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-secondary-700" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-3 sm:mt-4 md:mt-6 space-x-1.5 sm:space-x-2 md:space-x-3">
            {fleetData.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide 
                    ? 'bg-accent-500 scale-125' 
                    : 'bg-secondary-300 hover:bg-secondary-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Grid - Responsivo */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-12 md:mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl shadow-card text-center animate-fade-in-up hover:shadow-card-hover transition-all duration-300 transform hover:scale-105"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="bg-secondary-100 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4">
                <stat.icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-secondary-700" />
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-800 mb-1 sm:mb-2">
                {stat.number}
              </div>
              <div className="text-secondary-600 text-xs sm:text-sm md:text-base font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 border border-secondary-200 shadow-card">
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 mb-3 sm:mb-4 md:mb-6">
              <div className="p-2 sm:p-3 bg-accent-100 rounded-lg sm:rounded-xl">
                <Shield className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-accent-600" />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-secondary-800 mb-1.5 sm:mb-2">
                  Frota Segura e Confiável
                </h3>
                <p className="text-secondary-600 text-xs sm:text-sm md:text-base">
                  Todos os nossos veículos passam por rigorosa manutenção preventiva
                </p>
              </div>
            </div>
            
            <button 
              onClick={() => {
                const message = encodeURIComponent('🚛 Olá! Gostaria de conhecer melhor a frota da Rodoan e solicitar uma proposta personalizada.\n\nPreciso de informações sobre:\n\n• Tipo de transporte:\n• Origem e destino:\n• Características da carga:\n• Prazo de entrega:\n\nAguardo retorno!');
                window.open(`https://wa.me/5511965683093?text=${message}`, '_blank');
              }}
              className="btn btn-accent text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4"
            >
              <span>Solicitar Proposta Personalizada</span>
              <Truck className="ml-2 h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fleet;