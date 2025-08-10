import React from 'react';
import { CheckCircle, Star, Award, Shield, Truck, Zap, Users, MapPin, ArrowRight, Clock, TrendingUp } from 'lucide-react';

type ColorType = 'primary' | 'secondary' | 'accent';

const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: Truck,
      title: 'Frota Premium',
      description: 'Scania, Volvo e Mercedes com 440 CV de potência média',
      highlight: '440 CV Média',
      color: 'primary' as ColorType
    },
    {
      icon: Shield,
      title: 'Segurança Total',
      description: 'Rastreamento via satélite 24h e seguro completo',
      highlight: '24/7 Monitorado',
      color: 'secondary' as ColorType
    },
    {
      icon: Users,
      title: 'Motoristas Qualificados',
      description: 'Equipe experiente com treinamento contínuo',
      highlight: '200+ Profissionais',
      color: 'accent' as ColorType
    },
    {
      icon: Zap,
      title: 'Tecnologia Avançada',
      description: 'Sistema de monitoramento em tempo real',
      highlight: 'GPS Ativo',
      color: 'primary' as ColorType
    },
    {
      icon: MapPin,
      title: 'Cobertura Nacional',
      description: 'Atendimento em todo o Brasil',
      highlight: '100% Brasil',
      color: 'secondary' as ColorType
    },
    {
      icon: Award,
      title: '15+ Anos de Experiência',
      description: 'Tradição e confiança no mercado',
      highlight: 'Desde 2009',
      color: 'accent' as ColorType
    }
  ];

  const brands = [
    { name: 'Scania', power: '440 CV', capacity: '30T', image: '/images/rodoan-frota1.jpg' },
    { name: 'Volvo', power: '460 CV', capacity: '30T', image: '/images/rodoan-frota2.jpg' },
    { name: 'Mercedes', power: '420 CV', capacity: '25T', image: '/images/rodoan-frota3.jpg' }
  ];

  const specifications = [
    { title: 'Potência Média', value: '440 CV', icon: Zap, color: 'primary' as ColorType },
    { title: 'Capacidade Máxima', value: '30 Toneladas', icon: Truck, color: 'secondary' as ColorType },
    { title: 'Motoristas', value: '200+ Qualificados', icon: Users, color: 'accent' as ColorType },
    { title: 'Cobertura', value: '100% Brasil', icon: MapPin, color: 'primary' as ColorType }
  ];

  const certifications = [
    { icon: CheckCircle, title: 'ISO 9001', description: 'Gestão da Qualidade', year: '2015' },
    { icon: Shield, title: 'ANTT', description: 'Autorização de Transporte', year: '2009' },
    { icon: Star, title: 'SASSMAQ', description: 'Transporte de Produtos Químicos', year: '2012' }
  ];

  // Função para obter cores baseadas na regra dos três
  const getColorClasses = (color: ColorType, type: 'bg' | 'text' | 'border') => {
    const colorMap = {
      primary: {
        bg: 'bg-primary-100',
        text: 'text-primary-600',
        border: 'border-primary-200'
      },
      secondary: {
        bg: 'bg-secondary-100',
        text: 'text-secondary-600',
        border: 'border-secondary-200'
      },
      accent: {
        bg: 'bg-accent-100',
        text: 'text-accent-600',
        border: 'border-accent-200'
      }
    };
    return colorMap[color][type];
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white relative overflow-hidden" id="about">
      {/* Background Pattern - usando apenas cores secundárias */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(30)].map((_, i) => (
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-3 py-2 sm:px-4 sm:py-2 rounded-full bg-secondary-100 border border-secondary-200 mb-4 sm:mb-6">
            <Award className="h-3 w-3 sm:h-4 sm:w-4 text-secondary-600 mr-2" />
            <span className="text-secondary-700 font-medium text-xs sm:text-sm">Líder do Mercado</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-secondary-800 mb-4 sm:mb-6">
            Por que Escolher a <span className="text-primary-600">Rodoan</span>
          </h2>
          
          <p className="text-lg sm:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            Mais de 15 anos de experiência em transporte rodoviário com a melhor tecnologia e equipe do mercado.
          </p>
        </div>

        {/* Main Reasons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:scale-105 border border-secondary-100 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start space-x-3 sm:space-x-4 mb-4 sm:mb-6">
                <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${getColorClasses(reason.color, 'bg')} ${getColorClasses(reason.color, 'text')}`}>
                  <reason.icon className="h-6 w-6 sm:h-8 sm:w-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-secondary-800 mb-2 group-hover:text-primary-600 transition-colors duration-200">
                    {reason.title}
                  </h3>
                  <div className={`inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 text-xs font-medium rounded-full mb-2 ${getColorClasses(reason.color, 'bg')} ${getColorClasses(reason.color, 'text')}`}>
                    {reason.highlight}
                  </div>
                </div>
              </div>
              <p className="text-secondary-600 leading-relaxed text-sm sm:text-base">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Brands Section */}
        <div className="mb-16 sm:mb-20">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in-up">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold font-poppins text-secondary-800 mb-3 sm:mb-4">
              Marcas <span className="text-primary-600">Premium</span>
            </h3>
            <p className="text-base sm:text-lg text-secondary-600 max-w-2xl mx-auto px-4 sm:px-0">
              Frota composta pelas melhores marcas do mercado com tecnologia de ponta
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="group relative bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-card hover:shadow-card-hover text-center hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up overflow-hidden border border-secondary-100"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                  <img 
                    src={brand.image} 
                    alt={brand.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="h-12 w-12 sm:h-16 sm:w-16 bg-secondary-100 text-secondary-700 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Truck className="h-6 w-6 sm:h-8 sm:w-8" />
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-secondary-800">{brand.name}</h4>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="bg-secondary-50 rounded-lg sm:rounded-xl p-2 sm:p-3 border border-secondary-100">
                      <p className="text-secondary-700 font-medium text-sm sm:text-base">Potência: {brand.power}</p>
                    </div>
                    <div className="bg-secondary-50 rounded-lg sm:rounded-xl p-2 sm:p-3 border border-secondary-100">
                      <p className="text-secondary-700 font-medium text-sm sm:text-base">Capacidade: {brand.capacity}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Specifications */}
        <div className="mb-16 sm:mb-20">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in-up">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold font-poppins text-secondary-800 mb-3 sm:mb-4">
              Especificações <span className="text-primary-600">Técnicas</span>
            </h3>
            <p className="text-base sm:text-lg text-secondary-600 max-w-2xl mx-auto px-4 sm:px-0">
              Números que comprovam nossa excelência e liderança no mercado
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {specifications.map((spec, index) => (
              <div
                key={index}
                className="bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-card hover:shadow-card-hover text-center transition-all duration-300 hover:scale-105 animate-fade-in-up border border-secondary-100"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-lg sm:rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 ${getColorClasses(spec.color, 'bg')} ${getColorClasses(spec.color, 'text')}`}>
                  <spec.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className={`text-lg sm:text-xl md:text-2xl font-bold mb-2 ${getColorClasses(spec.color, 'text')}`}>
                  {spec.value}
                </div>
                <div className="text-xs sm:text-sm text-secondary-600 font-medium">{spec.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="relative bg-secondary-50 rounded-2xl sm:rounded-3xl p-8 sm:p-12 overflow-hidden border border-secondary-200">
          {/* Background Pattern - usando apenas cores secundárias */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full">
              {[...Array(15)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-secondary-400 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-8 sm:mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-xl sm:rounded-2xl mb-4 sm:mb-6 shadow-card border border-secondary-100">
                <Award className="h-8 w-8 sm:h-10 sm:w-10 text-primary-600" />
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold font-poppins mb-3 sm:mb-4 text-secondary-800">Certificações e Qualidade</h3>
              <p className="text-lg sm:text-xl text-secondary-600 max-w-2xl mx-auto px-4 sm:px-0">
                Compromisso com a excelência em todos os nossos serviços e processos
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {certifications.map((cert, index) => (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-xl sm:rounded-2xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-card border border-secondary-100">
                    <cert.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary-600" />
                  </div>
                  <h4 className="text-xl sm:text-2xl font-bold mb-2 text-secondary-800">{cert.title}</h4>
                  <p className="text-secondary-600 mb-2 text-sm sm:text-base">{cert.description}</p>
                  <div className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 bg-secondary-100 rounded-full text-xs sm:text-sm font-medium text-secondary-700">
                    Desde {cert.year}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 sm:mt-12 text-center">
              <button className="btn btn-accent text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 group">
                <span>Conheça Nossa História</span>
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;