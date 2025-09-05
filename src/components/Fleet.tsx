import React from 'react';
import { Truck, Shield, Clock, Award, Package, Ruler, Anchor, Zap, TrendingUp } from 'lucide-react';

const Fleet: React.FC = () => {
  const stats = [
    { 
      number: 'Frota Própria', 
      label: 'Veículos novos com até 3 anos', 
      icon: Truck,
      color: 'from-green-500 to-green-600'
    },
    { 
      number: '97%', 
      label: 'Satisfação do Cliente', 
      icon: Award,
      color: 'from-green-500 to-green-600'
    },
    { 
      number: '24/7', 
      label: 'Monitoramento', 
      icon: Clock,
      color: 'from-green-500 to-green-600'
    },
    { 
      number: 'Experiência', 
      label: 'e Tradição no Mercado', 
      icon: Shield,
      color: 'from-green-500 to-green-600'
    }
  ];

  const equipments = [
    {
      icon: Truck,
      title: 'Carreta LS',
      description: 'Veículo versátil para transporte de cargas diversas com agilidade',
      category: 'Grande capacidade',
      image: '/images/rodoan-frota3.jpg'
    },
    {
      icon: Package,
      title: 'Carreta Vanderleia',
      description: 'Solução versátil para diversos tipos de cargas e mercadorias',
      category: 'Mais peso com menos desgaste',
      image: '/images/vanderleia.jpeg'
    },
    {
      icon: Ruler,
      title: 'Carreta 4 Eixos',
      description: 'Máxima capacidade de carga com segurança e estabilidade',
      category: 'Robusta e estável',
      image: '/images/rodoan11.jpeg'
    },
    {
      icon: Truck,
      title: 'Rodo Trem',
      description: 'Equipamento especializado para transporte de cargas longas e pesadas',
      category: 'Alto volume em uma viagem',
      image: '/images/rodo trem.jpeg'
    },
    {
      icon: Anchor,
      title: 'Carreta Prancha',
      description: 'Equipamento ideal para cargas especiais e maquinários',
      category: 'Máquinas e cargas especiais',
      image: '/images/prancha.jpeg'
    },
    {
      icon: Truck,
      title: 'Veículos de Menor Porte',
      description: 'Solução ideal para cargas que necessitam de baixa altura',
      category: 'Ágeis e versáteis',
      image: '/images/veic menor porte.jpeg'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-secondary-50 via-white to-secondary-50 relative overflow-hidden" id="fleet">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-50 rounded-full opacity-10 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header com design aprimorado */}
        <div className="text-center mb-20">

          <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6 leading-tight">
            <span className="text-accent-500 bg-gradient-to-r from-accent-500 to-accent-600 bg-clip-text text-transparent">Frota</span> e{' '}
            <span className="text-accent-500 bg-gradient-to-r from-accent-500 to-accent-600 bg-clip-text text-transparent">Equipamentos</span>
          </h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Frota moderna e equipamentos especializados para atender suas necessidades com{' '}
            <span className="font-semibold text-secondary-800">segurança, eficiência e confiabilidade</span>
          </p>
        </div>



        {/* Stats Grid com design aprimorado */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className={`bg-gradient-to-br ${stat.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110`}>
                <stat.icon className="h-10 w-10 text-white" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-900 mb-2 group-hover:text-accent-600 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-secondary-600 text-sm leading-relaxed">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Equipment Section com design completamente renovado */}
        <div className="mb-24">
          <div className="text-center mb-16">


          </div>

          {/* Equipment Grid com cards em 3 colunas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {equipments.map((equipment, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-secondary-100 relative overflow-hidden"
              >
                {/* Imagem de fundo em cada card */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                  <img
                    src={equipment.image}
                    alt={`${equipment.title} - Rodoan`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Header do card */}
                <div className="p-8 relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      {/* Ícone removido mas espaço mantido */}
                    </div>
                    <div className="text-right">
                      <div className="inline-block bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-xs font-medium mb-2">
                        {equipment.category}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-secondary-900 mb-4 group-hover:text-accent-600 transition-colors duration-300">
                    {equipment.title}
                  </h3>
                  <p className="text-secondary-600 mb-6 leading-relaxed text-base">
                    {equipment.description}
                  </p>
                </div>



                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent-500/0 via-accent-500/0 to-accent-500/0 group-hover:from-accent-500/5 group-hover:via-accent-500/2 group-hover:to-accent-500/10 transition-all duration-500 rounded-2xl"></div>
              </div>
            ))}
          </div>
          
          {/* Descrição final */}
          <div className="text-center mt-12">
            <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
              Cada equipamento foi selecionado para oferecer a melhor solução para suas necessidades específicas
            </p>
          </div>
        </div>

        {/* CTA Section com design premium */}
        <div className="text-center">
          <div className="relative overflow-hidden bg-gradient-to-br from-secondary-900 to-secondary-800 p-12 rounded-3xl shadow-2xl">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:20px_20px]"></div>
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center space-x-2 bg-accent-500/20 text-accent-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Zap className="h-4 w-4" />
                <span>Pronto para Atender</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Precisa de um Equipamento Específico?
              </h3>
              <p className="text-white/80 mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
                Nossa equipe especializada está pronta para assessorar você na escolha do equipamento ideal para sua carga, 
                garantindo a melhor solução para suas necessidades
              </p>
              <button 
                onClick={() => {
                  const message = encodeURIComponent('Olá! Gostaria de saber mais sobre a frota e equipamentos disponíveis para minha carga.');
                  window.open(`https://wa.me/5531982130975?text=${message}`, '_blank');
                }}
                className="bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-10 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-accent-500/25 border-0"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Consultar Disponibilidade</span>
                  <TrendingUp className="h-5 w-5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fleet;