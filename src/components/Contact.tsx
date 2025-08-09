import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle, AlertCircle, Clock, Shield, MessageSquare, User } from 'lucide-react';

// Simulação das funções de segurança (para evitar erros de lint)
const sanitizeInput = (input: string): string => {
  return input.replace(/[<>\"'%;()&+]/g, '').trim();
};

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
};

const validatePhone = (phone: string): boolean => {
  const cleanPhone = phone.replace(/\D/g, '');
  return /^(\d{2})9?\d{8}$/.test(cleanPhone);
};

const validateName = (name: string): boolean => {
  return /^[a-zA-ZÀ-ÿ\s]{2,50}$/.test(name);
};

const validateMessage = (message: string): boolean => {
  return message.length >= 10 && message.length <= 1000;
};

const maskPhone = (value: string): string => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 10) {
    return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  }
  return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
};

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  termsAccepted: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  termsAccepted?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    termsAccepted: false
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitAttempts, setSubmitAttempts] = useState(0);
  const [csrfToken] = useState(() => {
    // Simulação de token CSRF
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  });

  // Rate limiting
  const maxAttempts = 3;
  const windowMs = 15 * 60 * 1000; // 15 minutos

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validação do nome
    const sanitizedName = sanitizeInput(formData.name);
    if (!sanitizedName) {
      newErrors.name = 'Nome é obrigatório';
    } else if (!validateName(sanitizedName)) {
      newErrors.name = 'Nome deve conter apenas letras e ter entre 2-50 caracteres';
    }

    // Validação do email
    const sanitizedEmail = sanitizeInput(formData.email);
    if (!sanitizedEmail) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!validateEmail(sanitizedEmail)) {
      newErrors.email = 'E-mail inválido';
    }

    // Validação do telefone
    if (!formData.phone) {
      newErrors.phone = 'Telefone é obrigatório';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Telefone inválido. Use formato (DD) 9XXXX-XXXX';
    }

    // Validação da mensagem
    const sanitizedMessage = sanitizeInput(formData.message);
    if (!sanitizedMessage) {
      newErrors.message = 'Mensagem é obrigatória';
    } else if (!validateMessage(sanitizedMessage)) {
      newErrors.message = 'Mensagem deve ter entre 10-1000 caracteres';
    }

    // Validação dos termos
    if (!formData.termsAccepted) {
      newErrors.termsAccepted = 'É necessário aceitar os termos';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const checkRateLimit = (): boolean => {
    try {
      const now = Date.now();
      const attempts = JSON.parse(localStorage.getItem('contact_attempts') || '[]');
      
      const recentAttempts = attempts.filter((timestamp: number) => now - timestamp < windowMs);
      
      if (recentAttempts.length >= maxAttempts) {
        return false;
      }
      
      recentAttempts.push(now);
      localStorage.setItem('contact_attempts', JSON.stringify(recentAttempts));
      
      return true;
    } catch {
      return true;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!checkRateLimit()) {
      setErrors({ message: 'Muitas tentativas. Tente novamente em 15 minutos.' });
      return;
    }

    if (!validateForm()) {
      setSubmitAttempts(prev => prev + 1);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      // Simulação de envio
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
        termsAccepted: false
      });
      
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
      
    } catch (error) {
      setErrors({ message: 'Erro ao enviar mensagem. Tente novamente.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    let sanitizedValue = value;
    
    if (name === 'phone') {
      sanitizedValue = maskPhone(value);
    } else if (type !== 'checkbox') {
      sanitizedValue = sanitizeInput(value);
    }

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : sanitizedValue
    }));

    // Limpar erro do campo quando o usuário digitar
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Endereço Principal',
      details: [
        'Rua Rio Paranaguá, 1145',
        'Parque Riacho das Pedras',
        'Contagem - MG, CEP 32280-300'
      ],
      highlight: false
    },
    {
      icon: Phone,
      title: 'Telefones',
      details: [
        '(31) 3388-1177',
        '(31) 98213-0975 (WhatsApp)'
      ],
      highlight: false
    },
    {
      icon: Mail,
      title: 'E-mail',
      details: ['contato@rodoan.com.br'],
      highlight: false
    },
    {
      icon: Clock,
      title: 'Horário de Atendimento',
      details: [
        'Segunda a Sexta: 7h às 18h',
        'Sábado: 8h às 12h',
        'Emergências: 24h por dia'
      ],
      highlight: true
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent-500/20 border border-accent-400/30 backdrop-blur-sm mb-6">
            <MessageSquare className="h-4 w-4 text-accent-400 mr-2" />
            <span className="text-accent-300 font-medium text-sm">Fale Conosco</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold font-poppins text-white mb-6">
            Entre em <span className="bg-gradient-to-r from-accent-400 to-accent-300 bg-clip-text text-transparent">Contato</span>
          </h2>
          
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Pronto para revolucionar sua logística? Nossa equipe especializada está 
            aguardando para criar a solução perfeita para sua empresa.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Informações de Contato */}
          <div className="space-y-8 animate-fade-in-left">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className={`group p-6 rounded-2xl backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${
                  info.highlight
                    ? 'bg-accent-500/20 border-accent-400/30 hover:bg-accent-500/30'
                    : 'bg-white/10 border-white/20 hover:bg-white/15'
                }`}
                style={{
                  animationDelay: `${index * 200}ms`,
                  animation: 'fadeInLeft 0.8s ease-out forwards'
                }}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl transition-colors duration-300 ${
                    info.highlight
                      ? 'bg-accent-500/30 group-hover:bg-accent-500/40'
                      : 'bg-white/20 group-hover:bg-white/30'
                  }`}>
                    <info.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{info.title}</h3>
                    <div className="space-y-1">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-white/80">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Certificações */}
            <div className="bg-gradient-to-r from-accent-600/20 to-primary-600/20 rounded-2xl p-6 border border-accent-400/30 backdrop-blur-sm">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-accent-500/30 rounded-xl">
                  <Shield className="h-8 w-8 text-accent-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Certificações de Qualidade
                  </h3>
                  <p className="text-white/80 text-sm">
                    ISO 9001:2015 | ANTT Credenciada | Seguro Total
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário de Contato */}
          <div className="animate-fade-in-right">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input type="hidden" name="csrf_token" value={csrfToken} />
                  
                  {/* Nome */}
                  <div>
                    <label htmlFor="name" className="form-label text-white">
                      <User className="inline h-4 w-4 mr-2" />
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      maxLength={50}
                      className={`form-input bg-white/20 border-white/30 text-white placeholder-white/70 ${
                        errors.name ? 'border-red-400 focus:ring-red-400' : 'focus:ring-accent-400'
                      }`}
                      placeholder="Seu nome completo"
                    />
                    {errors.name && (
                      <p className="mt-1 text-red-300 text-sm flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="form-label text-white">
                      <Mail className="inline h-4 w-4 mr-2" />
                      E-mail Corporativo *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      maxLength={254}
                      className={`form-input bg-white/20 border-white/30 text-white placeholder-white/70 ${
                        errors.email ? 'border-red-400 focus:ring-red-400' : 'focus:ring-accent-400'
                      }`}
                      placeholder="seu@empresa.com.br"
                    />
                    {errors.email && (
                      <p className="mt-1 text-red-300 text-sm flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Telefone */}
                  <div>
                    <label htmlFor="phone" className="form-label text-white">
                      <Phone className="inline h-4 w-4 mr-2" />
                      Telefone com WhatsApp *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      maxLength={15}
                      className={`form-input bg-white/20 border-white/30 text-white placeholder-white/70 ${
                        errors.phone ? 'border-red-400 focus:ring-red-400' : 'focus:ring-accent-400'
                      }`}
                      placeholder="(31) 99999-9999"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-red-300 text-sm flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Empresa (Opcional) */}
                  <div>
                    <label htmlFor="company" className="form-label text-white">
                      Empresa (Opcional)
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      maxLength={100}
                      className="form-input bg-white/20 border-white/30 text-white placeholder-white/70 focus:ring-accent-400"
                      placeholder="Nome da sua empresa"
                    />
                  </div>

                  {/* Mensagem */}
                  <div>
                    <label htmlFor="message" className="form-label text-white">
                      <MessageSquare className="inline h-4 w-4 mr-2" />
                      Descreva sua necessidade *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      maxLength={1000}
                      className={`form-input bg-white/20 border-white/30 text-white placeholder-white/70 resize-none ${
                        errors.message ? 'border-red-400 focus:ring-red-400' : 'focus:ring-accent-400'
                      }`}
                      placeholder="Descreva o tipo de carga, origem, destino e prazo..."
                    />
                    <div className="flex justify-between mt-1">
                      {errors.message ? (
                        <p className="text-red-300 text-sm flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.message}
                        </p>
                      ) : (
                        <span></span>
                      )}
                      <span className="text-white/60 text-sm">
                        {formData.message.length}/1000
                      </span>
                    </div>
                  </div>

                  {/* Termos */}
                  <div>
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="termsAccepted"
                        checked={formData.termsAccepted}
                        onChange={handleInputChange}
                        className="mt-1 h-4 w-4 rounded border-white/30 bg-white/20 text-accent-500 focus:ring-accent-400"
                      />
                      <span className="text-white/80 text-sm">
                        Concordo com os termos de privacidade e autorizo o contato comercial *
                      </span>
                    </label>
                    {errors.termsAccepted && (
                      <p className="mt-1 text-red-300 text-sm flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.termsAccepted}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn btn-accent disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Enviando...
                      </div>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Enviar Solicitação
                      </>
                    )}
                  </button>

                  {submitAttempts > 0 && (
                    <p className="text-center text-accent-300 text-sm">
                      Tentativa {submitAttempts}/{maxAttempts}
                    </p>
                  )}
                </form>
              ) : (
                <div className="text-center py-12 animate-scale-in">
                  <CheckCircle className="h-20 w-20 text-accent-400 mx-auto mb-6" />
                  <h3 className="text-3xl font-bold text-white mb-4">
                    Mensagem Enviada com Sucesso!
                  </h3>
                  <p className="text-white/90 text-lg mb-6">
                    Obrigado pelo seu interesse. Nossa equipe comercial entrará em contato 
                    em até 2 horas úteis com uma proposta personalizada.
                  </p>
                  <div className="bg-accent-500/20 rounded-lg p-4 border border-accent-400/30">
                    <p className="text-accent-300 font-medium">
                      Enquanto isso, que tal nos seguir nas redes sociais?
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;