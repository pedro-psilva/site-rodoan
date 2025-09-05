import React from 'react';
import { CheckCircle, Shield, Truck, Users, MapPin, Award, Clock, Heart } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: Truck,
      title: 'Frota Moderna',
      description: 'Veículos novos com até 3 anos de fabricação'
    },
    {
      icon: Shield,
      title: 'Segurança Total',
      description: 'Rastreamento via satélite 24h e seguro completo'
    },
    {
      icon: Users,
      title: 'Motoristas Qualificados',
      description: 'Equipe experiente com treinamento contínuo'
    },
    {
      icon: MapPin,
      title: 'Cobertura Nacional',
      description: 'Atendimento em todo o Brasil'
    },
    {
      icon: Award,
      title: 'Experiência e Tradição',
      description: 'Tradição e confiança no mercado'
    },
    {
      icon: CheckCircle,
      title: 'Qualidade Garantida',
      description: 'Compromisso com a excelência em todos os serviços'
    }
  ];

  return (
    <>
      {/* Seção Quem Somos */}
      <section className="py-20 bg-secondary-50" id="about">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center 
          ">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              <span className="text-accent-500">Quem</span> Somos
            </h2>
            <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
              Conheça nossa história, valores e compromisso com a excelência no transporte rodoviário
            </p>
          </div>

          {/* Conteúdo Quem Somos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            
            {/* Texto da empresa */}
            <div className="space-y-6">
              <div className="space-y-4 text-secondary-700 leading-relaxed">
                <p>
                  Contando com a experiência familiar no mercado de transportes, aliado aos novos
                  conhecimentos e tecnologias, a <strong className="text-accent-500">RODOAN LOGISTICA E TRANSPORTES</strong> trabalha sempre em
                  busca da excelência.
                </p>
                
                <p>
                  Com simplicidade e ética, a empresa sempre teve como objetivo atender as expectativas e
                  suprir as necessidades de seus clientes.
                </p>
                
                <p>
                  Prezando sempre o bom atendimento ao cliente, com eficiência e segurança, a <strong className="text-accent-500">RODOAN
                  LOGISTICA E TRANSPORTES</strong> mostra-se uma grande competidora, atuando com uma frota
                  renovada mantendo-se sempre atualizada.
                </p>
                
                <p>
                  Atuando com funcionários altamente capacitados e treinados, a empresa sempre se preocupou
                  e respeitou todos eles, de maneira que oferece oportunidades para o crescimento profissional e
                  pessoal.
                </p>
              </div>
              
              {/* Destaque dos valores */}
              <div className="flex items-center space-x-3 pt-4">
                <Heart className="h-6 w-6 text-accent-500" />
                <span className="text-accent-500 font-semibold">Compromisso com a excelência</span>
              </div>
            </div>

            {/* Imagem representativa */}
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden shadow-xl">
                <img
                  src="/images/rodoan-frota5.jpg"
                  alt="Frota Rodoan - Anos de experiência"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Badge de experiência */}
              <div className="absolute -bottom-4 -right-4 bg-accent-500 text-white px-6 py-3 rounded-lg shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">Experiência</div>
                  <div className="text-sm">e Tradição</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Por que Escolher */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Por que Escolher a <span className="text-accent-500">Rodoan</span>
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              O compromisso com a segurança, a agilidade e o atendimento personalizado faz da Rodoan a escolha certa!
            </p>
          </div>

          {/* Main Reasons */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="bg-secondary-50 p-6 rounded-lg hover:shadow-md transition-shadow duration-200"
              >
                <div className="bg-accent-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <reason.icon className="h-6 w-6 text-accent-500" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-secondary-600">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUs;