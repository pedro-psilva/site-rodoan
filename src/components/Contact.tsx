import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, AlertCircle, CheckCircle, X, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
    message: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone',
      value: '(31) 3388-1177',
      subtitle: 'WhatsApp disponível'
    },
    {
      icon: Mail,
      title: 'E-mail',
      value: 'contato@rodoan.com.br',
      subtitle: 'Resposta em até 2h'
    },
    {
      icon: MapPin,
      title: 'Endereço',
      value: 'Rua Rio Paranaguá, 1145',
      subtitle: 'Parque Riacho das Pedras, Contagem - MG'
    },
    {
      icon: Clock,
      title: 'Horário',
      value: '24h / 7 dias',
      subtitle: 'Atendimento contínuo'
    }
  ];

  // Validação de email
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validação de telefone (formato brasileiro)
  const validatePhone = (phone: string) => {
    const phoneRegex = /^\(?([0-9]{2})\)?[-. ]?([0-9]{4,5})[-. ]?([0-9]{4})$/;
    return phoneRegex.test(phone);
  };

  // Validação de campo
  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'name':
        return value.trim().length < 3 ? 'Nome deve ter pelo menos 3 caracteres' : '';
      case 'email':
        return !value ? 'E-mail é obrigatório' : !validateEmail(value) ? 'E-mail inválido' : '';
      case 'phone':
        return !value ? 'Telefone é obrigatório' : !validatePhone(value) ? 'Telefone inválido' : '';
      case 'message':
        return value.trim().length < 10 ? 'Mensagem deve ter pelo menos 10 caracteres' : '';
      default:
        return '';
    }
  };

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validar campo quando usuário digita
    if (touched[name as keyof typeof touched]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  // Handle input blur (quando campo perde foco)
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Marcar todos os campos como tocados
    setTouched({
      name: true,
      email: true,
      phone: true,
      message: true
    });

    // Validar todos os campos
    const newErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      phone: validateField('phone', formData.phone),
      message: validateField('message', formData.message)
    };

    setErrors(newErrors);

    // Verificar se há erros
    const hasErrors = Object.values(newErrors).some(error => error !== '');
    
    if (!hasErrors) {
      setIsSubmitting(true);
      
      try {
        // Enviar para o Netlify Forms
        const formDataToSend = new FormData();
        formDataToSend.append('form-name', 'contact');
        formDataToSend.append('name', formData.name);
        formDataToSend.append('email', formData.email);
        formDataToSend.append('phone', formData.phone);
        formDataToSend.append('message', formData.message);

        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formDataToSend as any).toString()
        });

        if (response.ok) {
          // Sucesso - mostrar modal
          setShowSuccessModal(true);
          // Limpar formulário
          setFormData({ name: '', email: '', phone: '', message: '' });
          setTouched({ name: false, email: false, phone: false, message: false });
          setErrors({ name: '', email: '', phone: '', message: '' });
        } else {
          throw new Error('Erro ao enviar formulário');
        }
      } catch (error) {
        console.error('Erro ao enviar formulário:', error);
        alert('Erro ao enviar mensagem. Tente novamente ou entre em contato diretamente.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // Função para obter classes do campo baseado no estado
  const getFieldClasses = (name: string) => {
    const baseClasses = "w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors duration-200";
    
    if (touched[name as keyof typeof touched] && errors[name as keyof typeof touched]) {
      return `${baseClasses} border-red-500 focus:ring-red-500 focus:border-red-500`;
    } else if (touched[name as keyof typeof touched] && !errors[name as keyof typeof touched] && formData[name as keyof typeof formData]) {
      return `${baseClasses} border-green-500 focus:ring-green-500 focus:border-green-500`;
    }
    
    return `${baseClasses} border-secondary-300`;
  };

  return (
    <>
      <section className="py-20 bg-secondary-50" id="contact">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Fale <span className="text-accent-500">Conosco</span>
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Estamos prontos para atender suas necessidades de transporte e logística.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-lg shadow-sm"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="bg-accent-100 w-12 h-12 rounded-lg flex items-center justify-center">
                        <info.icon className="h-6 w-6 text-accent-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-secondary-900 mb-1">
                          {info.title}
                        </h3>
                        <div className="text-lg font-bold text-accent-500 mb-1">
                          {info.value}
                        </div>
                        <div className="text-secondary-600 text-sm">
                          {info.subtitle}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form com Validação */}
            <div>
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-2xl font-bold text-secondary-900 mb-6">
                  Solicite uma Cotação
                </h3>
                
                <form name="contact" method="POST" data-netlify="true" onSubmit={handleSubmit} className="space-y-4">
                  {/* Campo hidden para o Netlify */}
                  <input type="hidden" name="form-name" value="contact" />
                  
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-2">
                      Nome Completo *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={getFieldClasses('name')}
                        placeholder="Seu nome completo"
                      />
                      {touched.name && errors.name && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <AlertCircle className="h-5 w-5 text-red-500" />
                        </div>
                      )}
                      {touched.name && !errors.name && formData.name && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                      )}
                    </div>
                    {touched.name && errors.name && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.name}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-2">
                      E-mail *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={getFieldClasses('email')}
                        placeholder="seu@email.com"
                      />
                      {touched.email && errors.email && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <AlertCircle className="h-5 w-5 text-red-500" />
                        </div>
                      )}
                      {touched.email && !errors.email && formData.email && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                      )}
                    </div>
                    {touched.email && errors.email && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-secondary-700 mb-2">
                      Telefone *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={getFieldClasses('phone')}
                        placeholder="(31) 99999-9999"
                      />
                      {touched.phone && errors.phone && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <AlertCircle className="h-5 w-5 text-red-500" />
                        </div>
                      )}
                      {touched.phone && !errors.phone && formData.phone && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                      )}
                    </div>
                    {touched.phone && errors.phone && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-secondary-700 mb-2">
                      Mensagem *
                    </label>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={getFieldClasses('message')}
                        placeholder="Descreva sua necessidade de transporte..."
                      />
                      {touched.message && errors.message && (
                        <div className="absolute right-3 top-3">
                          <AlertCircle className="h-5 w-5 text-red-500" />
                        </div>
                      )}
                      {touched.message && !errors.message && formData.message && (
                        <div className="absolute right-3 top-3">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                      )}
                    </div>
                    {touched.message && errors.message && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-accent-500 hover:bg-accent-600 disabled:bg-accent-400 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <span>Enviar Mensagem</span>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal de Sucesso */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 relative">
            {/* Botão fechar */}
            <button
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-4 right-4 text-secondary-400 hover:text-secondary-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            
            {/* Conteúdo do modal */}
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-secondary-900 mb-4">
                Mensagem Enviada!
              </h3>
              
              <p className="text-secondary-600 mb-6 leading-relaxed">
                Sua mensagem foi enviada com sucesso. Nossa equipe entrará em contato em breve para atender suas necessidades de transporte.
              </p>
              
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full bg-accent-500 hover:bg-accent-600 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-200"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Contact;