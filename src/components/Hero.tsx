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
      {/* Background com Gradiente Empresarial */}
      <div className="absolute inset-0">
        {/* Imagem de Caminhão Branco */}
        <div className="absolute inset-0">
          <img
            src="/images/rodoan-frota-banner.jpeg"
            alt="Frota Rodoan"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        
        {/* Gradiente Principal */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/70 via-primary-700/65 to-secondary-900/70"></div>
        


        {/* Elementos Flutuantes Modernos */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Orbs Animados */}
          <div className="absolute top-20 left-10 w-32 h-32 bg-accent-400/20 rounded-full blur-xl animate-float"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-primary-300/20 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-accent-500/30 rounded-full blur-lg animate-float" style={{animationDelay: '4s'}}></div>
          
          {/* Linhas Dinâmicas */}
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          <div className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-400/30 to-transparent animate-pulse" style={{animationDelay: '2s'}}></div>
          
          {/* Partículas Flutuantes */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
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
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Coluna Esquerda - Conteúdo */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in-up">
            
            {/* Badge de Destaque */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent-500/20 border border-accent-400/30 backdrop-blur-sm">
              <Zap className="h-4 w-4 text-accent-400 mr-2" />
              <span className="text-accent-300 font-medium text-sm">Liderança em Transporte Nacional</span>
            </div>

            {/* Título Principal */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-poppins text-white leading-tight">
                <span className="block">Transporte</span>
                <span className="block bg-gradient-to-r from-accent-400 to-accent-300 bg-clip-text text-transparent">
                  Empresarial
                </span>
                <span className="block text-4xl md:text-5xl lg:text-6xl text-white/90">
                  de Excelência
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Economize até <span className="text-accent-400 font-bold">40%</span> no seu frete com 
                nossa tecnologia avançada de rastreamento e{' '}
                <span className="text-accent-400 font-bold">seguro incluso</span>
              </p>
            </div>

            {/* CTA Principal */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => {
                  const message = encodeURIComponent('🚛 Olá! Gostaria de solicitar uma cotação grátis de transporte. Preciso de informações sobre:\n\n• Origem:\n• Destino:\n• Tipo de carga:\n• Peso/Volume:\n• Prazo:\n\nAguardo retorno!');
                  window.open(`https://wa.me/5511965683093?text=${message}`, '_blank');
                }}
                className="group btn btn-accent text-lg px-8 py-4"
              >
                <span>Solicitar Cotação Grátis</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>

          {/* Coluna Direita - Estatísticas */}
          <div className="animate-fade-in-right">
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 group"
                  style={{
                    animationDelay: `${index * 200}ms`,
                    animation: 'fadeInUp 0.8s ease-out forwards'
                  }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-accent-500/20 rounded-xl group-hover:bg-accent-500/30 transition-colors duration-300">
                      <stat.icon className="h-6 w-6 text-accent-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white font-poppins">
                        {stat.number}
                      </div>
                      <div className="text-white/70 text-sm font-medium">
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
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-secondary-800">Como Funciona o Rodoan</h3>
              <button
                onClick={() => setIsVideoPlaying(false)}
                className="p-2 hover:bg-neutral-100 rounded-lg transition-colors duration-200"
              >
                ×
              </button>
            </div>
            <div className="aspect-video bg-neutral-200 rounded-lg flex items-center justify-center">
              <p className="text-neutral-600">Vídeo explicativo em desenvolvimento</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;