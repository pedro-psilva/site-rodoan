import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Satellite, Calendar, Shield, Truck, Package, Clock, Users, Zap, MapPin, Award, Star, CheckCircle } from 'lucide-react';

const Fleet: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const fleetImages = [
    {
      url: '/images/rodoan-frota1.jpg',
      caption: 'Frota Premium',
      description: 'Veículos com menos de 5 anos de uso',
      highlight: '120+ Cavalos'
    },
    {
      url: '/images/rodoan-frota2.jpg',
      caption: 'Tecnologia Avançada',
      description: 'Monitoramento em tempo real via GPS',
      highlight: 'GPS Ativo'
    },
    {
      url: '/images/rodoan-frota3.jpg',
      caption: 'Segurança Garantida',
      description: 'Programa rigoroso de manutenção',
      highlight: '100% Seguro'
    },
    {
      url: '/images/rodoan-frota4.jpg',
      caption: 'Marcas Premium',
      description: 'Scania, Volvo, Mercedes',
      highlight: '440 CV Média'
    },
    {
      url: '/images/rodoan-frota5.jpg',
      caption: 'Cobertura Nacional',
      description: 'Atendimento em todo o território brasileiro',
      highlight: '100% Brasil'
    },
    {
      url: '/images/rodoan-carga-trator.jpg',
      caption: 'Cargas Especiais',
      description: 'Transporte de cargas pesadas e sobredimensionadas',
      highlight: '27T Capacidade'
    }
  ];

  const features = [
    {
      icon: Calendar,
      title: 'Frota Moderna',
      description: 'Veículos com menos de 5 anos de uso',
      highlight: '120+ Cavalos'
    },
    {
      icon: Satellite,
      title: 'Rastreamento 24h',
      description: 'Monitoramento em tempo real via GPS',
      highlight: 'GPS Ativo'
    },
    {
      icon: Shield,
      title: 'Manutenção Preventiva',
      description: 'Programa rigoroso de manutenção',
      highlight: 'Preventiva'
    },
    {
      icon: Truck,
      title: 'Motoristas Qualificados',
      description: 'Equipe experiente e treinada',
      highlight: 'Experientes'
    },
    {
      icon: Package,
      title: 'Carretas Secas',
      description: 'Capacidade até 27 toneladas',
      highlight: '180+ Carretas'
    },
    {
      icon: Clock,
      title: 'Trucks Urbanos',
      description: 'Para cargas urbanas',
      highlight: '80+ Trucks'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % fleetImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % fleetImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + fleetImages.length) % fleetImages.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-neutral-50 to-white relative overflow-hidden" id="fleet">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary-600 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-500/20 border border-primary-400/30 backdrop-blur-sm mb-6">
            <Truck className="h-4 w-4 text-primary-600 mr-2" />
            <span className="text-primary-700 font-medium text-sm">Frota Premium</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold font-poppins text-secondary-800 mb-6">
            Tecnologia e <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Segurança</span>
          </h2>
          
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Nossa frota é constantemente renovada e equipada com a mais avançada tecnologia para garantir a máxima segurança e eficiência no transporte da sua carga.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Features Grid */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group bg-white p-6 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:scale-105 border border-neutral-100 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-primary-500 to-primary-600 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-secondary-800 mb-1 group-hover:text-primary-600 transition-colors duration-200">
                        {feature.title}
                      </h3>
                      <p className="text-secondary-600 text-sm mb-2">{feature.description}</p>
                      <div className="inline-flex items-center px-2 py-1 bg-accent-100 text-accent-700 text-xs font-medium rounded-full">
                        {feature.highlight}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-primary-600/10 to-accent-500/10 rounded-2xl p-6 border border-primary-200/50">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary-500/20 rounded-xl">
                  <Star className="h-8 w-8 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-secondary-800 mb-1">
                    Frota Certificada
                  </h3>
                  <p className="text-secondary-600 text-sm">
                    Todos os veículos possuem certificação ANTT e passam por inspeções rigorosas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slider com Gradiente */}
          <div className="relative">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              {fleetImages.map((image, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ${
                    index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                  }`}
                >
                  <img
                    src={image.url}
                    alt={image.caption}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Gradiente sobre a imagem */}
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/90 via-secondary-900/40 to-transparent"></div>
                  
                  {/* Conteúdo sobreposto */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="flex items-end justify-between">
                      <div className="text-white">
                        <h3 className="text-2xl font-bold mb-2 text-white drop-shadow-lg">{image.caption}</h3>
                        <p className="text-white text-lg mb-3 drop-shadow-md font-medium">{image.description}</p>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-5 w-5 text-yellow-300 drop-shadow-lg" />
                          <span className="text-yellow-200 font-semibold drop-shadow-lg text-lg">{image.highlight}</span>
                        </div>
                      </div>
                      
                      {/* Indicador de slide */}
                      <div className="text-white text-sm font-bold drop-shadow-lg bg-black/20 px-3 py-1 rounded-full">
                        {index + 1} / {fleetImages.length}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {fleetImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-accent-400 scale-125' 
                        : 'bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Fleet Statistics */}
        <div className="mt-20">
          <div className="text-center mb-12 animate-fade-in-up">
            <h3 className="text-4xl font-bold font-poppins text-secondary-800 mb-4">
              Nossa <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Frota em Números</span>
            </h3>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Conheça os números que fazem da Rodoan uma das principais transportadoras do Brasil
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Truck, value: '120+', label: 'Cavalos Mecânicos', subtitle: 'Scania, Volvo, Mercedes', color: 'primary' },
              { icon: Package, value: '180+', label: 'Carretas Secas', subtitle: 'Capacidade até 27 toneladas', color: 'accent' },
              { icon: Users, value: '80+', label: 'Trucks', subtitle: 'Para cargas urbanas', color: 'primary' }
            ].map((stat, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-card hover:shadow-card-hover text-center transition-all duration-300 hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`h-16 w-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${
                  stat.color === 'primary' 
                    ? 'bg-primary-500/20 text-primary-600' 
                    : 'bg-accent-500/20 text-accent-600'
                }`}>
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className={`text-4xl font-bold mb-2 ${
                  stat.color === 'primary' ? 'text-primary-600' : 'text-accent-600'
                }`}>
                  {stat.value}
                </div>
                <div className="text-xl font-semibold text-secondary-800 mb-2">{stat.label}</div>
                <div className={`text-sm ${stat.subtitle.includes('Scania') ? 'text-green-800 font-semibold' : 'text-secondary-600'}`}>{stat.subtitle}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Vehicle Types */}
        <div className="mt-20">
          <div className="text-center mb-12 animate-fade-in-up">
            <h3 className="text-4xl font-bold font-poppins text-secondary-800 mb-4">
              Tipos de <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Veículos</span>
            </h3>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Frota diversificada para atender todas as suas necessidades de transporte
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Truck,
                title: 'Cavalos Mecânicos',
                description: 'Scania, Volvo e Mercedes com alta potência',
                features: ['120+ unidades', '440 CV de potência', 'Tecnologia avançada'],
                color: 'primary'
              },
              {
                icon: Package,
                title: 'Carretas Secas',
                description: 'Carretas para cargas secas com máxima capacidade',
                features: ['180+ carretas', 'Capacidade: 27 toneladas', 'Rastreamento 24h'],
                color: 'accent'
              },
              {
                icon: Zap,
                title: 'Trucks Urbanos',
                description: 'Veículos ágeis para entregas urbanas',
                features: ['80+ trucks', 'Cargas urbanas', 'Acesso facilitado'],
                color: 'primary'
              }
            ].map((type, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`h-16 w-16 rounded-2xl flex items-center justify-center mb-6 ${
                  type.color === 'primary' 
                    ? 'bg-primary-500/20 text-primary-600' 
                    : 'bg-accent-500/20 text-accent-600'
                }`}>
                  <type.icon className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-bold text-secondary-800 mb-3">{type.title}</h4>
                <p className={`mb-6 leading-relaxed ${type.description.includes('Scania') ? 'text-green-800 font-semibold' : 'text-secondary-600'}`}>{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-secondary-600">
                      <div className={`w-2 h-2 rounded-full mr-3 ${
                        type.color === 'primary' ? 'bg-primary-500' : 'bg-accent-500'
                      }`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fleet;