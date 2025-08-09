import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Clock, CheckCircle, Users } from 'lucide-react';

const WhatsAppFloat: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const phoneNumber = '5511965683093'; // WhatsApp number for Rodoan
  const businessHours = { start: 7, end: 18 }; // 7h às 18h

  // Atualizar horário
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Atualiza a cada minuto

    return () => clearInterval(timer);
  }, []);

  // Mostrar botão após 3 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const isBusinessHours = () => {
    const hour = currentTime.getHours();
    const day = currentTime.getDay(); // 0 = Domingo, 6 = Sábado
    
    // Segunda a Sexta: 7h às 18h
    if (day >= 1 && day <= 5) {
      return hour >= businessHours.start && hour < businessHours.end;
    }
    // Sábado: 8h às 12h
    if (day === 6) {
      return hour >= 8 && hour < 12;
    }
    // Domingo: fechado (mas emergências 24h)
    return false;
  };

  const getStatusText = () => {
    if (isBusinessHours()) {
      return 'Online agora';
    }
    return 'Fora do horário';
  };

  const getStatusColor = () => {
    if (isBusinessHours()) {
      return 'bg-green-500';
    }
    return 'bg-yellow-500';
  };

  const openWhatsApp = (messageType: 'quote' | 'support' | 'emergency') => {
    let message = '';
    
    switch (messageType) {
      case 'quote':
        message = '🚛 Olá! Gostaria de solicitar uma cotação de transporte. Preciso de informações sobre:\n\n• Origem:\n• Destino:\n• Tipo de carga:\n• Peso/Volume:\n• Prazo:\n\nAguardo retorno!';
        break;
      case 'support':
        message = '👋 Olá! Preciso de suporte técnico ou informações sobre minha carga em andamento.';
        break;
      case 'emergency':
        message = '🆘 EMERGÊNCIA - Preciso de suporte urgente relacionado ao transporte.';
        break;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    setIsExpanded(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Widget Expandido */}
      {isExpanded && (
        <div className="mb-4 bg-white rounded-2xl shadow-2xl border border-neutral-200 p-6 w-80 animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img 
                  src="/images/logo-rodoan.jpg" 
                  alt="Rodoan" 
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor()} rounded-full border-2 border-white`}></div>
              </div>
              <div>
                <h3 className="font-bold text-secondary-800">Rodoan Transporte</h3>
                <p className="text-sm text-secondary-500 flex items-center">
                  <div className={`w-2 h-2 ${getStatusColor()} rounded-full mr-2 animate-pulse`}></div>
                  {getStatusText()}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 hover:bg-neutral-100 rounded-full transition-colors duration-200"
            >
              <X className="h-4 w-4 text-secondary-500" />
            </button>
          </div>

          {/* Horário de Atendimento */}
          <div className="bg-primary-50 rounded-lg p-3 mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="h-4 w-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-800">Horários de Atendimento</span>
            </div>
            <div className="text-xs text-primary-700 space-y-1">
              <p>Segunda a Sexta: 7h às 18h</p>
              <p>Sábado: 8h às 12h</p>
              <p className="font-medium">Emergências: 24h por dia</p>
            </div>
          </div>

          {/* Opções de Contato */}
          <div className="space-y-3">
            <button
              onClick={() => openWhatsApp('quote')}
              className="w-full flex items-center space-x-3 p-3 bg-accent-500 hover:bg-accent-600 text-white rounded-lg transition-colors duration-200 group"
            >
              <MessageCircle className="h-5 w-5" />
              <div className="text-left">
                <div className="font-medium">Solicitar Cotação</div>
                <div className="text-xs opacity-90">Obtenha seu orçamento grátis</div>
              </div>
            </button>

            <button
              onClick={() => openWhatsApp('support')}
              className="w-full flex items-center space-x-3 p-3 bg-white hover:bg-primary-50 text-primary-700 border border-primary-200 rounded-lg transition-colors duration-200"
            >
              <Users className="h-5 w-5" />
              <div className="text-left">
                <div className="font-medium">Suporte Técnico</div>
                <div className="text-xs text-secondary-500">Acompanhe sua carga</div>
              </div>
            </button>

            {!isBusinessHours() && (
              <button
                onClick={() => openWhatsApp('emergency')}
                className="w-full flex items-center space-x-3 p-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200"
              >
                <div className="h-5 w-5 bg-white rounded-full flex items-center justify-center">
                  <span className="text-red-500 font-bold text-xs">!</span>
                </div>
                <div className="text-left">
                  <div className="font-medium">Emergência 24h</div>
                  <div className="text-xs opacity-90">Suporte urgente</div>
                </div>
              </button>
            )}
          </div>

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-neutral-200 text-center">
            <p className="text-xs text-secondary-500">
              Resposta média em 5 minutos
            </p>
          </div>
        </div>
      )}

      {/* Botão Principal */}
      <div className="relative">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`group relative bg-gradient-to-r from-[#25D366] to-[#22c55e] hover:from-[#22c55e] hover:to-[#16a34a] text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 ${
            isExpanded ? 'rotate-180' : 'animate-bounce-slow'
          }`}
          aria-label="Abrir chat do WhatsApp"
        >
          <MessageCircle className="h-8 w-8" />
          
          {/* Indicador de Status */}
          <div className={`absolute -top-1 -right-1 w-4 h-4 ${getStatusColor()} rounded-full border-2 border-white`}>
            <div className={`w-full h-full ${getStatusColor()} rounded-full animate-ping`}></div>
          </div>

          {/* Tooltip */}
          {!isExpanded && (
            <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-secondary-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              {isBusinessHours() ? 'Estamos online!' : 'Emergências 24h'}
              <div className="absolute top-1/2 left-full transform -translate-y-1/2 border-l-4 border-l-secondary-800 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
            </div>
          )}
        </button>

        {/* Pulse Ring */}
        {!isExpanded && (
          <div className="absolute inset-0 rounded-full border-4 border-accent-400 animate-ping opacity-30"></div>
        )}
      </div>
    </div>
  );
};

export default WhatsAppFloat;