import React, { useState } from 'react';
import { Package, Truck, Clock, Shield, X, Users, Wrench, Satellite, Award, Zap, ArrowRight, Star, CheckCircle } from 'lucide-react';

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const services = [
    {
      icon: Package,
      title: 'Transporte de Cargas',
      description: 'Transporte seguro e eficiente para todos os tipos de carga.',
      highlight: 'Cargas Especializadas',
      details: {
        title: 'Transporte de Cargas Especializado',
        description: 'Oferecemos soluções completas para transporte de cargas com segurança máxima e prazos garantidos.',
        features: [
          'Cargas secas e refrigeradas',
          'Produtos químicos e perigosos',
          'Cargas especiais e sobredimensionadas',
          'Mudanças corporativas',
          'Transporte de veículos'
        ]
      }
    },
    {
      icon: Truck,
      title: 'Logística Integrada',
      description: 'Soluções completas de logística para sua empresa.',
      highlight: 'Soluções Completas',
      details: {
        title: 'Logística Integrada e Inteligente',
        description: 'Planejamento estratégico e execução eficiente da sua cadeia de suprimentos.',
        features: [
          'Armazenagem e distribuição',
          'Gestão de estoque',
          'Cross-docking',
          'Fulfillment',
          'Consultoria logística'
        ]
      }
    },
    {
      icon: Clock,
      title: 'Entrega Expressa',
      description: 'Entregas urgentes com prazos reduzidos em todo o país.',
      highlight: 'Same Day Delivery',
      details: {
        title: 'Entrega Expressa Nacional',
        description: 'Serviço premium para entregas urgentes com monitoramento em tempo real.',
        features: [
          'Entrega same-day nas capitais',
          'Serviço overnight nacional',
          'Coleta programada',
          'Rastreamento em tempo real',
          'Comprovante de entrega digital'
        ]
      }
    },
    {
      icon: Shield,
      title: 'Transporte Seguro',
      description: 'Máxima segurança com seguros completos e monitoramento.',
      highlight: '100% Seguro',
      details: {
        title: 'Transporte com Segurança Máxima',
        description: 'Proteção total da sua carga com tecnologia avançada e seguros abrangentes.',
        features: [
          'Rastreamento via satélite',
          'Escolta especializada',
          'Seguro total da mercadoria',
          'Motoristas certificados',
          'Veículos blindados disponíveis'
        ]
      }
    },
    {
      icon: Users,
      title: 'Motoristas Qualificados',
      description: 'Equipe de motoristas experientes e certificados.',
      highlight: 'Profissionais',
      details: {
        title: 'Motoristas Profissionais',
        description: 'Nossa equipe de motoristas passa por rigoroso processo de seleção e treinamento contínuo.',
        features: [
          'Motoristas certificados',
          'Treinamento contínuo',
          'Experiência mínima de 5 anos',
          'Documentação em dia',
          'Acompanhamento psicológico'
        ]
      }
    },
    {
      icon: Wrench,
      title: 'Manutenção Preventiva',
      description: 'Frota sempre em perfeitas condições de uso.',
      highlight: 'Preventiva',
      details: {
        title: 'Manutenção Preventiva da Frota',
        description: 'Sistema rigoroso de manutenção preventiva para garantir a segurança e eficiência dos veículos.',
        features: [
          'Inspeção mensal obrigatória',
          'Troca de óleo programada',
          'Verificação de pneus',
          'Manutenção de freios',
          'Relatórios detalhados'
        ]
      }
    }
  ];

  const openModal = (index: number) => {
    setSelectedService(index);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedService(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-white to-neutral-50 relative overflow-hidden" id="services">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full">
            {[...Array(25)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-accent-500 rounded-full"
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent-500/20 border border-accent-400/30 backdrop-blur-sm mb-6">
              <Package className="h-4 w-4 text-accent-600 mr-2" />
              <span className="text-accent-700 font-medium text-sm">Soluções Logísticas</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold font-poppins text-secondary-800 mb-6">
              Nossos <span className="bg-gradient-to-r from-accent-500 to-primary-600 bg-clip-text text-transparent">Serviços</span>
            </h2>
            
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
              Soluções completas em transporte e logística para atender todas as suas necessidades empresariais.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white border border-neutral-200 p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:scale-105 cursor-pointer animate-fade-in-up hover:border-accent-300"
                style={{ animationDelay: `${index * 150}ms` }}
                onClick={() => openModal(index)}
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="bg-gradient-to-br from-accent-500 to-accent-600 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-secondary-800 mb-2 group-hover:text-accent-600 transition-colors duration-200">
                      {service.title}
                    </h3>
                    <div className="inline-flex items-center px-3 py-1 bg-accent-100 text-accent-700 text-xs font-medium rounded-full">
                      {service.highlight}
                    </div>
                  </div>
                </div>
                
                <p className="text-secondary-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <button className="text-accent-600 font-semibold hover:text-accent-700 transition-colors duration-200 flex items-center group">
                    Saiba mais
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                  
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-primary-600/10 to-accent-500/10 rounded-2xl p-8 border border-primary-200/50">
              <div className="flex items-center justify-center space-x-4 mb-6">
                <div className="p-3 bg-primary-500/20 rounded-xl">
                  <Award className="h-8 w-8 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary-800 mb-2">
                    Certificação de Qualidade
                  </h3>
                  <p className="text-secondary-600">
                    Todos os nossos serviços possuem certificação ISO 9001:2015
                  </p>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  const message = encodeURIComponent('🚛 Olá! Gostaria de solicitar uma proposta personalizada de transporte. Preciso de informações sobre:\n\n• Origem:\n• Destino:\n• Tipo de carga:\n• Peso/Volume:\n• Prazo:\n\nAguardo retorno!');
                  window.open(`https://wa.me/5511965683093?text=${message}`, '_blank');
                }}
                className="btn btn-accent text-lg px-8 py-4"
              >
                <span>Solicitar Proposta Personalizada</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedService !== null && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in shadow-2xl">
            <div className="p-8">
              {/* Header */}
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-br from-accent-500 to-accent-600 w-16 h-16 rounded-2xl flex items-center justify-center">
                    {React.createElement(services[selectedService].icon, {
                      className: "h-8 w-8 text-white"
                    })}
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-secondary-800 mb-2">
                      {services[selectedService].details.title}
                    </h3>
                    <div className="inline-flex items-center px-3 py-1 bg-accent-100 text-accent-700 text-sm font-medium rounded-full">
                      {services[selectedService].highlight}
                    </div>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-neutral-100 rounded-xl transition-colors duration-200"
                >
                  <X className="h-6 w-6 text-secondary-500" />
                </button>
              </div>
              
              {/* Description */}
              <div className="bg-gradient-to-r from-neutral-50 to-white rounded-2xl p-6 mb-8">
                <p className="text-secondary-600 text-lg leading-relaxed">
                  {services[selectedService].details.description}
                </p>
              </div>

              {/* Features */}
              <div className="space-y-6">
                <h4 className="text-2xl font-bold text-secondary-800 mb-6 flex items-center">
                  <CheckCircle className="h-6 w-6 text-accent-500 mr-3" />
                  Características do Serviço
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services[selectedService].details.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3 p-3 bg-neutral-50 rounded-xl">
                      <div className="w-2 h-2 bg-accent-500 rounded-full flex-shrink-0"></div>
                      <span className="text-secondary-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8 pt-6 border-t border-neutral-200">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => {
                      const serviceName = services[selectedService].title;
                      const message = encodeURIComponent(`🚛 Olá! Gostaria de solicitar uma cotação para o serviço: ${serviceName}\n\nPreciso de informações sobre:\n\n• Origem:\n• Destino:\n• Tipo de carga:\n• Peso/Volume:\n• Prazo:\n\nAguardo retorno!`);
                      window.open(`https://wa.me/5511965683093?text=${message}`, '_blank');
                    }}
                    className="flex-1 btn btn-accent text-lg py-4"
                  >
                    <span>Solicitar Cotação para este Serviço</span>
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                  <button 
                    onClick={closeModal}
                    className="btn btn-secondary text-lg py-4"
                  >
                    Ver Outros Serviços
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Services;