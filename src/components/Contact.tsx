import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, Truck, Shield, Award, Star, ArrowRight, CheckCircle, X } from 'lucide-react';
import InputMask from 'react-input-mask';

const Contact: React.FC = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
  const [emailValue, setEmailValue] = useState('');

  // Função para validar email (mais rigorosa)
  const validateEmail = (email: string): boolean => {
    // Regex mais rigoroso para validação de email
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    // Verificações adicionais
    if (!email || email.trim() === '') return false;
    if (email.length < 5) return false; // Email muito curto
    if (email.length > 254) return false; // Email muito longo
    if (!email.includes('@')) return false;
    if (!email.includes('.')) return false;
    if (email.startsWith('@') || email.endsWith('@')) return false;
    if (email.startsWith('.') || email.endsWith('.')) return false;
    if (email.includes('..')) return false; // Dois pontos consecutivos
    
    return emailRegex.test(email);
  };

  // Função para validar telefone (deve ter pelo menos 10 dígitos)
  const validatePhone = (phone: string): boolean => {
    const digitsOnly = phone.replace(/\D/g, '');
    return digitsOnly.length >= 10;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validações
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    
    const errors: {[key: string]: string} = {};
    
    if (!validateEmail(email)) {
      errors.email = 'E-mail inválido';
    }
    
    if (!validatePhone(phone)) {
      errors.phone = 'Telefone inválido';
    }
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setIsSubmitting(true);
    setFormErrors({});
    
    // Simular envio (o Netlify Forms processa automaticamente)
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
      
      // Reset completo do formulário
      const form = e.currentTarget;
      form.reset();
      
      // Limpar erros de validação
      setFormErrors({});
      
      // Forçar re-render dos campos com máscara
      const inputs = form.querySelectorAll('input, select, textarea');
      inputs.forEach((input: any) => {
        if (input.type === 'tel' && input.value === '') {
          // Para campos de telefone com máscara, garantir que estejam vazios
          input.value = '';
        }
      });
    }, 1000);
  };

  const closeModal = () => {
    setShowSuccessModal(false);
  };

  // Função para limpar erros quando o usuário digita
  const clearError = (fieldName: string, value?: string) => {
    if (formErrors[fieldName]) {
      // Para email, só limpa o erro se o valor for válido
      if (fieldName === 'email' && value !== undefined) {
        if (validateEmail(value)) {
          setFormErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors[fieldName];
            return newErrors;
          });
        }
      } else {
        // Para outros campos, limpa normalmente
        setFormErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors[fieldName];
          return newErrors;
        });
      }
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone',
      value: '(11) 96568-3093',
      subtitle: 'WhatsApp disponível',
      action: () => window.open('https://wa.me/5511965683093', '_blank'),
      highlight: true
    },
    {
      icon: Mail,
      title: 'E-mail',
      value: 'contato@rodoan.com.br',
      subtitle: 'Resposta em até 2h',
      action: () => window.open('mailto:contato@rodoan.com.br', '_blank'),
      highlight: false
    },
    {
      icon: MapPin,
      title: 'Endereço',
      value: 'Rua Rio Paranaguá, 1145',
      subtitle: 'Parque Riacho das Pedras, Contagem - MG, CEP 32280-300',
      action: () => {},
      highlight: false
    },
    {
      icon: Clock,
      title: 'Horário',
      value: '24h / 7 dias',
      subtitle: 'Atendimento contínuo',
      action: () => {},
      highlight: true
    }
  ];

  const services = [
    'Transporte de Cargas',
    'Logística Integrada',
    'Entrega Expressa',
    'Transporte Seguro',
    'Motoristas Qualificados',
    'Manutenção Preventiva'
  ];

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white relative overflow-hidden" id="contact">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(20)].map((_, i) => (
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

      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-2 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-full bg-accent-100 border border-accent-200 mb-3 sm:mb-4 md:mb-6">
            <MessageSquare className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 text-accent-600 mr-1.5 sm:mr-2" />
            <span className="text-accent-700 font-medium text-xs sm:text-sm">Entre em Contato</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold font-poppins text-secondary-800 mb-3 sm:mb-4 md:mb-6">
            Fale <span className="text-primary-600">Conosco</span>
          </h2>
          
          <p className="text-base sm:text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed px-2 sm:px-4 lg:px-0">
            Estamos prontos para atender suas necessidades de transporte e logística. Entre em contato e receba uma proposta personalizada.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16">
          
          {/* Contact Form - Responsivo */}
          <div className="order-2 lg:order-1">
            <div className="bg-white border border-secondary-200 rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 shadow-card">
              <div className="mb-4 sm:mb-6 md:mb-8">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-secondary-800 mb-2 sm:mb-3 md:mb-4">
                  Solicite uma Proposta
                </h3>
                <p className="text-secondary-600 text-sm sm:text-base md:text-lg">
                  Preencha o formulário abaixo e nossa equipe entrará em contato em até 2 horas.
                </p>
              </div>

              {/* Netlify Forms Implementation */}
              <form 
                name="contact" 
                method="POST" 
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-3 sm:space-y-4 md:space-y-6"
              >
                {/* Hidden fields for Netlify */}
                <input type="hidden" name="form-name" value="contact" />
                <div className="hidden">
                  <input name="bot-field" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm sm:text-base font-medium text-secondary-700 mb-1.5 sm:mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border border-secondary-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200 text-sm sm:text-base"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm sm:text-base font-medium text-secondary-700 mb-1.5 sm:mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      onChange={(e) => {
                        const value = e.target.value;
                        setEmailValue(value);
                        clearError('email', value);
                        // Validação em tempo real
                        if (value && !validateEmail(value)) {
                          setFormErrors(prev => ({
                            ...prev,
                            email: 'Digite um email válido'
                          }));
                        }
                      }}
                      onBlur={(e) => {
                        // Validação ao sair do campo
                        const value = e.target.value;
                        if (value && !validateEmail(value)) {
                          setFormErrors(prev => ({
                            ...prev,
                            email: 'Digite um email válido'
                          }));
                        }
                      }}
                      className={`w-full px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border rounded-lg sm:rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200 text-sm sm:text-base ${
                        formErrors.email 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
                          : emailValue && validateEmail(emailValue)
                            ? 'border-green-500 focus:border-green-500 focus:ring-green-500'
                            : 'border-secondary-300'
                      }`}
                      placeholder="seu@email.com"
                    />
                    {formErrors.email && (
                      <p className="text-red-500 text-xs sm:text-sm mt-1">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm sm:text-base font-medium text-secondary-700 mb-1.5 sm:mb-2">
                      Telefone *
                    </label>
                    <InputMask
                      mask="(99) 99999-9999"
                      maskChar="_"
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      onChange={() => clearError('phone')}
                      className={`w-full px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border rounded-lg sm:rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200 text-sm sm:text-base ${
                        formErrors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-secondary-300'
                      }`}
                      placeholder="(11) 99999-9999"
                    />
                    {formErrors.phone && (
                      <p className="text-red-500 text-xs sm:text-sm mt-1">{formErrors.phone}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm sm:text-base font-medium text-secondary-700 mb-1.5 sm:mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border border-secondary-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200 text-sm sm:text-base"
                      placeholder="Nome da empresa"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm sm:text-base font-medium text-secondary-700 mb-1.5 sm:mb-2">
                    Serviço de Interesse
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border border-secondary-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200 text-sm sm:text-base"
                  >
                    <option value="">Selecione um serviço</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                </div>

                {/* Campos específicos para logística e transportes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                  <div>
                    <label htmlFor="cargoType" className="block text-sm sm:text-base font-medium text-secondary-700 mb-1.5 sm:mb-2">
                      Tipo de Carga *
                    </label>
                    <select
                      id="cargoType"
                      name="cargoType"
                      required
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border border-secondary-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200 text-sm sm:text-base"
                    >
                      <option value="">Selecione o tipo de carga</option>
                      <option value="Carga Seca">Carga Seca</option>
                      <option value="Carga Refrigerada">Carga Refrigerada</option>
                      <option value="Carga Perigosa">Carga Perigosa</option>
                      <option value="Carga Frágil">Carga Frágil</option>
                      <option value="Carga Sob Medida">Carga Sob Medida</option>
                      <option value="Carga Paletizada">Carga Paletizada</option>
                      <option value="Carga a Granel">Carga a Granel</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="weightVolume" className="block text-sm sm:text-base font-medium text-secondary-700 mb-1.5 sm:mb-2">
                      Peso/Volume Aproximado *
                    </label>
                    <input
                      type="text"
                      id="weightVolume"
                      name="weightVolume"
                      required
                      placeholder="Ex: 5 toneladas, 100m³, 50 paletes"
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border border-secondary-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200 text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                  <div>
                    <label htmlFor="origin" className="block text-sm sm:text-base font-medium text-secondary-700 mb-1.5 sm:mb-2">
                      Origem *
                    </label>
                    <input
                      type="text"
                      id="origin"
                      name="origin"
                      required
                      placeholder="Cidade, Estado"
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border border-secondary-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200 text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <label htmlFor="destination" className="block text-sm sm:text-base font-medium text-secondary-700 mb-1.5 sm:mb-2">
                      Destino *
                    </label>
                    <input
                      type="text"
                      id="destination"
                      name="destination"
                      required
                      placeholder="Cidade, Estado"
                      className="w-full px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border border-secondary-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200 text-sm sm:text-base"
                    />
                  </div>
                </div>

                

                <div>
                  <label htmlFor="message" className="block text-sm sm:text-base font-medium text-secondary-700 mb-1.5 sm:mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border border-secondary-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200 text-sm sm:text-base resize-none"
                    placeholder="Descreva sua necessidade de transporte..."
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn btn-accent text-sm sm:text-base md:text-lg py-3 sm:py-4 md:py-5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white mr-2"></div>
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                      <span>Enviar Mensagem</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information - Responsivo */}
          <div className="order-1 lg:order-2">
            <div className="space-y-4 sm:space-y-6 md:space-y-8">
              {/* Contact Cards */}
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  onClick={info.action}
                  className={`group bg-white border border-secondary-200 p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                    info.highlight ? 'ring-2 ring-accent-200 hover:ring-accent-300' : ''
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="flex items-start space-x-2 sm:space-x-3 md:space-x-4">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${
                      info.highlight ? 'bg-accent-100' : 'bg-secondary-100'
                    }`}>
                      <info.icon className={`h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 ${
                        info.highlight ? 'text-accent-600' : 'text-secondary-700'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2 ${
                        info.highlight ? 'text-accent-700' : 'text-secondary-800'
                      }`}>
                        {info.title}
                      </h3>
                      <div className={`text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2 ${
                        info.highlight ? 'text-accent-600' : 'text-secondary-700'
                      }`}>
                        {info.value}
                      </div>
                      <div className="text-secondary-600 text-xs sm:text-sm md:text-base">
                        {info.subtitle}
                      </div>
                    </div>
                    {info.highlight && (
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Trust Indicators */}
              <div className="bg-secondary-50 rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 border border-secondary-200">
                <div className="text-center mb-3 sm:mb-4 md:mb-6">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-secondary-800 mb-2 sm:mb-3 md:mb-4">
                    Por que Escolher a Rodoan?
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                  <div className="text-center">
                    <div className="bg-white w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
                      <Truck className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-primary-600" />
                    </div>
                    <div className="text-sm sm:text-base font-bold text-secondary-800 mb-1 sm:mb-2">
                      15+ Anos
                    </div>
                    <div className="text-xs sm:text-sm text-secondary-600">
                      de Experiência
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-white w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
                      <Shield className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-accent-600" />
                    </div>
                    <div className="text-sm sm:text-base font-bold text-secondary-800 mb-1 sm:mb-2">
                      99.8%
                    </div>
                    <div className="text-xs sm:text-sm text-secondary-600">
                      Taxa de Entrega
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-white w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
                      <Award className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-primary-600" />
                    </div>
                    <div className="text-sm sm:text-base font-bold text-secondary-800 mb-1 sm:mb-2">
                      ISO 9001
                    </div>
                    <div className="text-xs sm:text-sm text-secondary-600">
                      Certificação
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-accent-50 rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 border border-accent-200 text-center">
                <div className="mb-3 sm:mb-4 md:mb-6">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-accent-800 mb-2 sm:mb-3 md:mb-4">
                    Atendimento Rápido via WhatsApp
                  </h3>
                  <p className="text-accent-700 text-sm sm:text-base md:text-lg">
                    Resposta em até 5 minutos!
                  </p>
                </div>
                
                <button 
                  onClick={() => {
                    const message = encodeURIComponent('🚛 Olá! Gostaria de solicitar uma proposta personalizada de transporte.\n\nPreciso de informações sobre:\n\n• Origem:\n• Destino:\n• Tipo de carga:\n• Peso/Volume:\n• Prazo:\n\nAguardo retorno!');
                    window.open(`https://wa.me/5511965683093?text=${message}`, '_blank');
                  }}
                  className="btn btn-accent text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 w-full"
                >
                  <span>Conversar no WhatsApp</span>
                  <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl p-6 sm:p-8 md:p-10 max-w-md w-full mx-4 shadow-2xl animate-scale-in">
            <div className="text-center">
              {/* Success Icon */}
              <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-accent-100 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-accent-600" />
              </div>
              
              {/* Success Message */}
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-secondary-800 mb-2 sm:mb-3 md:mb-4">
                Mensagem Enviada!
              </h3>
              
              <p className="text-secondary-600 text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
                Sua mensagem foi enviada com sucesso! Nossa equipe entrará em contato em até 2 horas.
              </p>
              
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="btn btn-accent text-sm sm:text-base md:text-lg px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4"
              >
                <span>Fechar</span>
                <CheckCircle className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
            
            {/* Close X Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-secondary-400 hover:text-secondary-600 transition-colors duration-200"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;