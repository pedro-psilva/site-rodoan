# 🚛 Rodoan Transporte - Website Empresarial

![Rodoan Transporte](public/images/logo-rodoan.jpg)

## 📋 Sobre o Projeto

Website empresarial moderno e seguro para a **Rodoan Transporte**, líder em soluções logísticas no Brasil. O projeto foi completamente modernizado com foco em segurança, performance e experiência do usuário.

### ✨ Características Principais

- 🔒 **Segurança Avançada**: CSP, sanitização de dados, validação robusta
- 🎨 **Design Moderno**: Interface empresarial com glassmorphism e animações
- 📱 **Responsivo**: Perfeita adaptação para todos os dispositivos
- ⚡ **Performance**: Otimizações avançadas de carregamento e bundle
- ♿ **Acessibilidade**: Conformidade com padrões WCAG 2.1
- 🌐 **SEO Otimizado**: Meta tags e estrutura otimizada para motores de busca

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca JavaScript moderna
- **TypeScript** - Tipagem estática para maior robustez
- **Tailwind CSS** - Framework CSS utilitário
- **Lucide React** - Biblioteca de ícones moderna
- **Vite** - Build tool rápido e moderno

### Segurança
- **DOMPurify** - Sanitização contra XSS
- **Validator.js** - Validação robusta de dados
- **CSP Headers** - Content Security Policy
- **Rate Limiting** - Proteção contra spam

### Performance
- **Code Splitting** - Carregamento otimizado
- **Image Optimization** - Otimização de imagens
- **Bundle Analysis** - Análise de tamanho de bundles
- **Caching Strategy** - Estratégia de cache avançada

## 🏗️ Estrutura do Projeto

```
Rodoan/
├── public/
│   └── images/          # Imagens estáticas
├── src/
│   ├── components/      # Componentes React
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── ...
│   ├── utils/
│   │   └── security.ts  # Utilitários de segurança
│   ├── styles/
│   │   └── animations.css
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🚀 Instalação e Configuração

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos para instalação

1. **Clone o repositório**
```bash
git clone [URL_DO_REPOSITORIO]
cd Rodoan
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente** (opcional)
```bash
cp .env.example .env
```

4. **Execute em desenvolvimento**
```bash
npm run dev
```

5. **Acesse o projeto**
```
http://localhost:5173
```

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento

# Build de produção
npm run build        # Gera build otimizado para produção
npm run preview      # Visualiza build de produção

# Qualidade de código
npm run lint         # Executa linting do código
npm run type-check   # Verifica tipos TypeScript
```

## 🔐 Recursos de Segurança Implementados

### 1. Content Security Policy (CSP)
- Proteção contra XSS attacks
- Controle de recursos carregados
- Headers de segurança otimizados

### 2. Sanitização de Dados
- Sanitização de inputs do usuário
- Proteção contra injection attacks
- Validação robusta de formulários

### 3. Rate Limiting
- Proteção contra spam em formulários
- Limite de tentativas configurável
- Armazenamento local para controle

### 4. Validação de Formulários
- Validação de email corporativo
- Máscaras para telefone brasileiro
- Detecção de ataques SQL injection e XSS

## 🎨 Design System

### Paleta de Cores
- **Primária**: Verde empresarial (#2c6e3f)
- **Secundária**: Cinza moderno (#64748b)
- **Destaque**: Verde vibrante (#22c55e)
- **Neutros**: Tons de cinza (#f8fafc - #0f172a)

### Tipografia
- **Títulos**: Poppins (600-900)
- **Corpo**: Inter (300-600)
- **Tamanhos**: Sistema responsivo com clamp()

### Componentes
- Cards com glassmorphism
- Botões com animações hover
- Formulários com validação visual
- Navegação sticky moderna

## 📱 Responsividade

O site é totalmente responsivo com breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1600px

## ⚡ Otimizações de Performance

### Bundle Optimization
- Code splitting automático
- Tree shaking
- Compression com Terser
- Lazy loading de componentes

### Assets Optimization
- Otimização de imagens
- Preload de recursos críticos
- Compressão de fonts
- Cache strategy avançada

### Runtime Performance
- Virtual scrolling para listas grandes
- Memoização de componentes
- Debounce em eventos frequentes
- Service Worker para cache

## 🔍 SEO e Acessibilidade

### SEO
- Meta tags otimizadas
- Schema.org markup
- Sitemap automático
- URLs semânticas

### Acessibilidade
- ARIA labels completos
- Navegação por teclado
- Contraste adequado
- Screen reader friendly

## 🌐 Integração WhatsApp

Widget flutuante inteligente com:
- Detecção de horário comercial
- Múltiplas opções de contato
- Status em tempo real
- Mensagens pré-formatadas

## 📊 Monitoramento e Analytics

### Métricas Implementadas
- Core Web Vitals
- Performance monitoring
- Error tracking
- User behavior analytics

### Logging
- Console logs removidos em produção
- Error boundary para captura de erros
- Performance profiling

## 🚢 Deploy e Produção

### Build de Produção
```bash
npm run build
```

### Arquivos Gerados
- **HTML**: Minificado com meta tags
- **CSS**: Purged e comprimido
- **JS**: Minificado e splitado
- **Assets**: Otimizados e hasheados

### Configurações de Servidor
- Headers de segurança
- Compressão gzip/brotli
- Cache headers otimizados
- HTTPS obrigatório

## 🤝 Contribuição

Para contribuir com o projeto:

1. Fork o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é propriedade da **Rodoan Transporte Ltda.** Todos os direitos reservados.

## 📞 Contato

- **Website**: [www.rodoan.com.br]
- **Email**: contato@rodoan.com.br
- **Telefone**: (31) 3388-1177
- **WhatsApp**: (31) 98213-0975

---

Desenvolvido com ❤️ para revolucionar a logística brasileira. 