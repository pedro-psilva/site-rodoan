import React from 'react';
import { Package, Truck, Clock, Shield, Users, Wrench } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Package,
      title: 'Cargas Fracionadas',
      description: 'Soluções para cargas menores com custo otimizado.'
    },
    {
      icon: Truck,
      title: 'Cargas Completas',
      description: 'Veículos dedicados para cargas que preenchem todo o veículo.'
    },
    {
      icon: Users,
      title: 'Logística Integrada',
      description: 'Soluções completas de logística para sua cadeia de suprimentos.'
    },
    {
      icon: Clock,
      title: 'Entrega Expressa',
      description: 'Entregas urgentes com prazos reduzidos em todo o país.'
    },
    {
      icon: Shield,
      title: 'Armazenagem',
      description: 'Centros de distribuição estratégicos para otimizar sua logística.'
    },
    {
      icon: Wrench,
      title: 'Cargas Especiais',
      description: 'Soluções especializadas para cargas que requerem cuidados especiais.'
    }
  ];

  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
            Nossos <span className="text-accent-500">Serviços</span>
          </h2>
          <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
            Soluções em transporte e logística para atender suas necessidades empresariais.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-secondary-50 p-6 rounded-lg hover:shadow-md transition-shadow duration-200"
            >
                              <div className="bg-accent-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-accent-500" />
                </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                {service.title}
              </h3>
              <p className="text-secondary-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;