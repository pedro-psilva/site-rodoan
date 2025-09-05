# Resolução de Problemas de CSP (Content Security Policy)

## Problemas Identificados

### 1. CSP script-src inválido
**Erro**: `The source list for the Content Security Policy directive 'script-src' contains an invalid source: ''nonce-${nonce}''`

**Causa**: O nonce estava sendo interpretado literalmente como string em vez de ser processado.

**Solução**: Removemos as meta tags de CSP do `index.html` e configuramos via headers HTTP no Netlify.

### 2. frame-ancestors via meta tag
**Erro**: `The Content Security Policy directive 'frame-ancestors' is ignored when delivered via a <meta> element`

**Causa**: A diretiva `frame-ancestors` só funciona via headers HTTP, não via meta tags.

**Solução**: Configuramos via arquivo `_headers` no Netlify.

### 3. X-Frame-Options via meta tag
**Erro**: `X-Frame-Options may only be set via an HTTP header sent along with a document. It may not be set inside <meta>`

**Causa**: `X-Frame-Options` só funciona via headers HTTP.

**Solução**: Configuramos via arquivo `_headers` no Netlify.

### 4. Scripts bloqueados pelo CSP
**Erro**: Scripts inline sendo bloqueados pelo CSP.

**Causa**: O CSP estava muito restritivo para scripts.

**Solução**: Adicionamos `'unsafe-eval'`, `'unsafe-inline'` e `'strict-dynamic'` ao script-src.

## Configurações Implementadas

### Arquivo `public/_headers`
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' 'strict-dynamic'; script-src-elem 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://wa.me https://www.instagram.com https://linkedin.com; connect-src 'self' https://wa.me https://www.instagram.com https://linkedin.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
```

### Arquivo `vite.csp.config.ts`
Configuração específica do Vite para desenvolvimento com CSP configurado.

## Como Usar

### Desenvolvimento Normal
```bash
npm run dev
```

### Desenvolvimento com CSP Configurado
```bash
npm run dev:csp
```

## Diretivas CSP Explicadas

- **`script-src 'self'`**: Permite scripts apenas do mesmo domínio
- **`'unsafe-eval'`**: Permite `eval()` (necessário para React em desenvolvimento)
- **`'unsafe-inline'`**: Permite scripts inline (necessário para Vite)
- **`'strict-dynamic'`**: Permite scripts dinâmicos carregados por scripts confiáveis
- **`script-src-elem`**: Diretiva específica para elementos `<script>`

## Segurança

⚠️ **Atenção**: As configurações `'unsafe-eval'` e `'unsafe-inline'` reduzem a segurança. Em produção, considere usar nonces ou hashes específicos.

## Monitoramento

Para verificar se os problemas foram resolvidos:
1. Abra o console do navegador
2. Verifique se não há mais erros de CSP
3. Confirme que os scripts estão carregando corretamente
4. Teste a funcionalidade do site

## Próximos Passos

1. **Testar em produção**: Deploy no Netlify para verificar se os headers estão funcionando
2. **Otimizar CSP**: Remover `'unsafe-eval'` e `'unsafe-inline'` quando possível
3. **Implementar nonces**: Usar nonces únicos para scripts específicos
4. **Monitorar logs**: Verificar logs do Netlify para possíveis problemas
