import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background com imagem do caminhão em destaque - filtro sutil para legibilidade */}
      <div className="absolute inset-0">
        <img
          src="/images/rodoan-frota-banner.jpeg"
          alt="Frota Rodoan - Transporte Rodoviário"
          className="w-full h-full object-cover"
        />
        {/* Overlay sutil apenas para melhorar legibilidade do texto */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Conteúdo principal - mais clean e focado */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 md:p-12 inline-block">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 drop-shadow-lg">
            <span className="block">Transporte</span>
            <span className="block text-accent-500">Rodoviário</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto drop-shadow-md leading-relaxed">
            Soluções logísticas simples e eficientes para seu negócio
          </p>
          
          <button 
            onClick={() => {
              const message = encodeURIComponent('Olá! Gostaria de solicitar uma cotação de transporte.');
              window.open(`https://wa.me/5531982130975?text=${message}`, '_blank');
            }}
            className="bg-accent-500 hover:bg-accent-600 text-white px-10 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center justify-center mx-auto shadow-2xl hover:shadow-accent-500/25 hover:scale-105"
          >
            <span>Solicitar Cotação</span>
            <ArrowRight className="ml-3 h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;