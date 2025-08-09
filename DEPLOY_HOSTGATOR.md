# 🚀 Guia de Deploy no Hostgator - Rodoan Transporte

## 📋 Pré-requisitos
- Conta ativa no Hostgator
- Acesso ao cPanel
- Conhecimento básico de FTP/File Manager

## 📁 Arquivos para Upload
Todos os arquivos da pasta `dist/` devem ser enviados para o diretório raiz do seu domínio.

### Estrutura de Arquivos:
```
dist/
├── index.html
├── .htaccess
├── assets/
│   ├── css/
│   │   └── index-*.css
│   └── js/
│       ├── index-*.js
│       ├── vendor-*.js
│       └── ui-*.js
└── images/
    ├── logo-rodoan.jpg
    ├── rodoan-frota-banner.jpeg
    ├── rodoan-frota1.jpg
    ├── rodoan-frota2.jpg
    ├── rodoan-frota3.jpg
    ├── rodoan-frota4.jpg
    ├── rodoan-frota5.jpg
    ├── rodoan-frota.jpg
    └── rodoan-carga-trator.jpg
```

## 🛠️ Métodos de Upload

### Método 1: File Manager (Recomendado)
1. **Acesse o cPanel** do seu Hostgator
2. **Abra o File Manager**
3. **Navegue até a pasta raiz** do seu domínio (geralmente `public_html/`)
4. **Faça upload dos arquivos**:
   - Selecione todos os arquivos da pasta `dist/`
   - Arraste para o File Manager ou use o botão "Upload"
   - **Importante**: Mantenha a estrutura de pastas

### Método 2: FTP
1. **Use um cliente FTP** (FileZilla, WinSCP, etc.)
2. **Conecte-se ao servidor** com suas credenciais
3. **Navegue até `public_html/`**
4. **Faça upload** de todos os arquivos da pasta `dist/`

## ⚙️ Configurações Importantes

### 1. Verificar .htaccess
- O arquivo `.htaccess` já está configurado
- Ele gerencia rotas do React SPA
- Configura cache e segurança

### 2. Configurar Domínio
- Certifique-se de que o domínio está apontando para `public_html/`
- Se usar subdomínio, crie uma pasta específica

### 3. SSL/HTTPS
- Ative o SSL no cPanel
- Configure redirecionamento HTTP → HTTPS

## 🔧 Configurações Adicionais no cPanel

### 1. Ativar Módulos Apache
Verifique se estes módulos estão ativos:
- `mod_rewrite`
- `mod_expires`
- `mod_deflate`
- `mod_headers`

### 2. Configurar Cache
O `.htaccess` já inclui configurações de cache, mas você pode otimizar no cPanel:
- **Cache de Navegador**: 1 ano para assets estáticos
- **Compressão GZIP**: Ativada automaticamente

### 3. Segurança
- **Proteção XSS**: Configurada no `.htaccess`
- **Headers de Segurança**: Implementados
- **Frame Options**: Configurados

## 🧪 Testes Pós-Deploy

### 1. Teste de Funcionalidade
- [ ] Página inicial carrega corretamente
- [ ] Navegação entre seções funciona
- [ ] Botões de WhatsApp abrem corretamente
- [ ] Formulário de contato funciona
- [ ] Imagens carregam adequadamente

### 2. Teste de Performance
- [ ] Página carrega em menos de 3 segundos
- [ ] Imagens são otimizadas
- [ ] CSS e JS são minificados
- [ ] Cache está funcionando

### 3. Teste de Responsividade
- [ ] Site funciona em desktop
- [ ] Site funciona em tablet
- [ ] Site funciona em mobile
- [ ] Menu mobile funciona

## 🚨 Solução de Problemas

### Erro 404 em Rotas
- Verifique se o `.htaccess` foi uploadado
- Confirme que `mod_rewrite` está ativo
- Teste acessando diretamente `index.html`

### Imagens Não Carregam
- Verifique se a pasta `images/` foi uploadada
- Confirme os caminhos das imagens
- Teste URLs diretas das imagens

### CSS/JS Não Carregam
- Verifique se a pasta `assets/` foi uploadada
- Confirme se os arquivos estão na raiz
- Teste URLs diretas dos assets

### WhatsApp Não Funciona
- Verifique se o número está correto: `+55 11 96568-3093`
- Teste em diferentes dispositivos
- Confirme se o WhatsApp Web está acessível

## 📞 Suporte

### Hostgator
- **Chat Online**: Disponível 24/7
- **Telefone**: (11) 4002-2000
- **Email**: suporte@hostgator.com.br

### Desenvolvedor
- **Email**: contato@rodoan.com.br
- **WhatsApp**: +55 11 96568-3093

## 🎯 Checklist Final

- [ ] Todos os arquivos foram uploadados
- [ ] Estrutura de pastas está correta
- [ ] `.htaccess` está na raiz
- [ ] SSL está ativo
- [ ] Domínio está configurado
- [ ] Testes foram realizados
- [ ] WhatsApp está funcionando
- [ ] Formulário está operacional
- [ ] Site está responsivo
- [ ] Performance está otimizada

## 🎉 Deploy Concluído!

Seu site da Rodoan Transporte está pronto e online! 🚛✨ 