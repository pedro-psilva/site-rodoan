import React from 'react';
import { CheckCircle, Star, Award, Shield, Truck, Zap, Users, MapPin, ArrowRight, Clock, TrendingUp } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: Truck,
      title: 'Frota Premium',
      description: 'Scania, Volvo e Mercedes com 440 CV de potência média',
      highlight: '440 CV Média',
      color: 'primary'
    },
    {
      icon: Shield,
      title: 'Segurança Total',
      description: 'Rastreamento via satélite 24h e seguro completo',
      highlight: '24/7 Monitorado',
      color: 'accent'
    },
    {
      icon: Users,
      title: 'Motoristas Qualificados',
      description: 'Equipe experiente com treinamento contínuo',
      highlight: '200+ Profissionais',
      color: 'primary'
    },
    {
      icon: Zap,
      title: 'Tecnologia Avançada',
      description: 'Sistema de monitoramento em tempo real',
      highlight: 'GPS Ativo',
      color: 'accent'
    },
    {
      icon: MapPin,
      title: 'Cobertura Nacional',
      description: 'Atendimento em todo o Brasil',
      highlight: '100% Brasil',
      color: 'primary'
    },
    {
      icon: Award,
      title: '15+ Anos de Experiência',
      description: 'Tradição e confiança no mercado',
      highlight: 'Desde 2009',
      color: 'accent'
    }
  ];

  const brands = [
    { name: 'Scania', power: '440 CV', capacity: '30T', image: '/images/rodoan-frota1.jpg' },
    { name: 'Volvo', power: '460 CV', capacity: '30T', image: '/images/rodoan-frota2.jpg' },
    { name: 'Mercedes', power: '420 CV', capacity: '25T', image: '/images/rodoan-frota3.jpg' }
  ];

  const specifications = [
    { title: 'Potência Média', value: '440 CV', icon: Zap, color: 'primary' },
    { title: 'Capacidade Máxima', value: '30 Toneladas', icon: Truck, color: 'accent' },
    { title: 'Motoristas', value: '200+ Qualificados', icon: Users, color: 'primary' },
    { title: 'Cobertura', value: '100% Brasil', icon: MapPin, color: 'accent' }
  ];

  const certifications = [
    { icon: CheckCircle, title: 'ISO 9001', description: 'Gestão da Qualidade', year: '2015' },
    { icon: Shield, title: 'ANTT', description: 'Autorização de Transporte', year: '2009' },
    { icon: Star, title: 'SASSMAQ', description: 'Transporte de Produtos Químicos', year: '2012' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-white to-primary-50 relative overflow-hidden" id="about">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(30)].map((_, i) => (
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
            <Award className="h-4 w-4 text-primary-600 mr-2" />
            <span className="text-primary-700 font-medium text-sm">Líder do Mercado</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold font-poppins text-secondary-800 mb-6">
            Por que Escolher a <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Rodoan</span>
          </h2>
          
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Mais de 15 anos de experiência em transporte rodoviário com a melhor tecnologia e equipe do mercado.
          </p>
        </div>

        {/* Main Reasons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:scale-105 border border-neutral-100 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className={`bg-gradient-to-br w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${
                  reason.color === 'primary' 
                    ? 'from-primary-500 to-primary-600' 
                    : 'from-accent-500 to-accent-600'
                }`}>
                  <reason.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-secondary-800 mb-2 group-hover:text-primary-600 transition-colors duration-200">
                    {reason.title}
                  </h3>
                  <div className="inline-flex items-center px-3 py-1 bg-accent-100 text-accent-700 text-xs font-medium rounded-full mb-2">
                    {reason.highlight}
                  </div>
                </div>
              </div>
              <p className="text-secondary-600 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Brands Section */}
        <div className="mb-20">
          <div className="text-center mb-12 animate-fade-in-up">
            <h3 className="text-4xl font-bold font-poppins text-secondary-800 mb-4">
              Marcas <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Premium</span>
            </h3>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Frota composta pelas melhores marcas do mercado com tecnologia de ponta
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-primary-600 to-primary-700 p-8 rounded-2xl text-white text-center hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up overflow-hidden"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                  <img 
                    src={brand.image} 
                    alt={brand.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-800/40 to-transparent"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <Truck className="h-16 w-16 text-white mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="text-3xl font-bold mb-4 text-white">{brand.name}</h4>
                  <div className="space-y-3">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                      <p className="text-white/90 font-medium">Potência: {brand.power}</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                      <p className="text-white/90 font-medium">Capacidade: {brand.capacity}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Specifications */}
        <div className="mb-20">
          <div className="text-center mb-12 animate-fade-in-up">
            <h3 className="text-4xl font-bold font-poppins text-secondary-800 mb-4">
              Especificações <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Técnicas</span>
            </h3>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Números que comprovam nossa excelência e liderança no mercado
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {specifications.map((spec, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-card hover:shadow-card-hover text-center transition-all duration-300 hover:scale-105 animate-fade-in-up border border-neutral-100"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                  spec.color === 'primary' 
                    ? 'bg-primary-500/20 text-primary-600' 
                    : 'bg-accent-500/20 text-accent-600'
                }`}>
                  <spec.icon className="h-6 w-6" />
                </div>
                <div className={`text-2xl font-bold mb-2 ${
                  spec.color === 'primary' ? 'text-primary-600' : 'text-accent-600'
                }`}>
                  {spec.value}
                </div>
                <div className="text-sm text-secondary-600 font-medium">{spec.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-800 rounded-3xl p-12 text-white overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full">
              {[...Array(15)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-4xl font-bold font-poppins mb-4 text-white">Certificações e Qualidade</h3>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Compromisso com a excelência em todos os nossos serviços e processos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {certifications.map((cert, index) => (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <cert.icon className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold mb-2 text-white">{cert.title}</h4>
                  <p className="text-white/90 mb-2">{cert.description}</p>
                  <div className="inline-flex items-center px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                    Desde {cert.year}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-12 text-center">
              <button className="btn btn-accent text-lg px-8 py-4 group">
                <span>Conheça Nossa História</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;