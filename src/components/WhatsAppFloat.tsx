import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppFloat: React.FC = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Olá! Gostaria de solicitar uma cotação de transporte.');
    window.open(`https://wa.me/5531982130975?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleWhatsAppClick}
        className="bg-accent-500 hover:bg-accent-600 w-16 h-16 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 flex items-center justify-center"
        title="Fale conosco no WhatsApp"
      >
        <MessageCircle className="h-8 w-8 text-white" />
      </button>
    </div>
  );
};

export default WhatsAppFloat;