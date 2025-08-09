import DOMPurify from 'dompurify';
import validator from 'validator';

// Configuração do DOMPurify para máxima segurança
const purifyConfig = {
  ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br'],
  ALLOWED_ATTR: [],
  KEEP_CONTENT: true,
  RETURN_DOM: false,
  RETURN_DOM_FRAGMENT: false,
  RETURN_DOM_IMPORT: false,
  SANITIZE_DOM: true,
  WHOLE_DOCUMENT: false,
  FORCE_BODY: false,
};

/**
 * Sanitiza strings HTML para prevenir XSS
 */
export const sanitizeHtml = (dirty: string): string => {
  return DOMPurify.sanitize(dirty, purifyConfig);
};

/**
 * Sanitiza entrada de texto removendo caracteres perigosos
 */
export const sanitizeInput = (input: string): string => {
  // Remove caracteres especiais que podem ser usados em ataques
  const cleaned = input
    .replace(/[<>\"'%;()&+]/g, '')
    .trim();
  
  return validator.escape(cleaned);
};

/**
 * Valida email de forma segura
 */
export const validateEmail = (email: string): boolean => {
  const sanitizedEmail = sanitizeInput(email);
  return validator.isEmail(sanitizedEmail) && sanitizedEmail.length <= 254;
};

/**
 * Valida telefone brasileiro
 */
export const validatePhone = (phone: string): boolean => {
  const cleanPhone = phone.replace(/\D/g, '');
  // Valida formatos: (11) 99999-9999 ou (11) 9999-9999
  return /^(\d{2})9?\d{8}$/.test(cleanPhone);
};

/**
 * Valida nome (apenas letras, espaços e acentos)
 */
export const validateName = (name: string): boolean => {
  const sanitizedName = sanitizeInput(name);
  return /^[a-zA-ZÀ-ÿ\s]{2,50}$/.test(sanitizedName);
};

/**
 * Valida mensagem (remove HTML e limita tamanho)
 */
export const validateMessage = (message: string): boolean => {
  const sanitizedMessage = sanitizeInput(message);
  return sanitizedMessage.length >= 10 && sanitizedMessage.length <= 1000;
};

/**
 * Rate limiting simples (localStorage)
 */
export const checkRateLimit = (key: string, maxAttempts: number = 5, windowMs: number = 900000): boolean => {
  try {
    const now = Date.now();
    const attempts = JSON.parse(localStorage.getItem(key) || '[]');
    
    // Remove tentativas antigas
    const recentAttempts = attempts.filter((timestamp: number) => now - timestamp < windowMs);
    
    if (recentAttempts.length >= maxAttempts) {
      return false; // Rate limit excedido
    }
    
    // Adiciona nova tentativa
    recentAttempts.push(now);
    localStorage.setItem(key, JSON.stringify(recentAttempts));
    
    return true;
  } catch {
    return true; // Se houver erro, permite a ação
  }
};

/**
 * Gera token CSRF simples
 */
export const generateCSRFToken = (): string => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

/**
 * Valida token CSRF
 */
export const validateCSRFToken = (token: string, storedToken: string): boolean => {
  return token === storedToken && token.length === 64;
};

/**
 * Máscara para telefone brasileiro
 */
export const maskPhone = (value: string): string => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 10) {
    return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  }
  return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
};

/**
 * Remove máscara do telefone
 */
export const unmaskPhone = (value: string): string => {
  return value.replace(/\D/g, '');
};

/**
 * Escapar caracteres para prevenir injection
 */
export const escapeRegExp = (string: string): string => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

/**
 * Valida URL de forma segura
 */
export const validateURL = (url: string): boolean => {
  try {
    const urlObj = new URL(url);
    return ['http:', 'https:'].includes(urlObj.protocol);
  } catch {
    return false;
  }
};

/**
 * Detecta possíveis tentativas de SQL injection
 */
export const detectSQLInjection = (input: string): boolean => {
  const sqlPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION|SCRIPT)\b)/i,
    /(--|\*\/|\/\*)/,
    /(\bOR\b.*=.*=|\bAND\b.*=.*=)/i,
    /('|(\\')|(;)|(\bxp_))/i
  ];
  
  return sqlPatterns.some(pattern => pattern.test(input));
};

/**
 * Detecta possíveis tentativas de XSS
 */
export const detectXSS = (input: string): boolean => {
  const xssPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi,
    /<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi,
    /<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi,
  ];
  
  return xssPatterns.some(pattern => pattern.test(input));
};

export default {
  sanitizeHtml,
  sanitizeInput,
  validateEmail,
  validatePhone,
  validateName,
  validateMessage,
  checkRateLimit,
  generateCSRFToken,
  validateCSRFToken,
  maskPhone,
  unmaskPhone,
  escapeRegExp,
  validateURL,
  detectSQLInjection,
  detectXSS,
}; 