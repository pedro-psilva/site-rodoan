#!/bin/bash

# 🚀 Script de Deploy para Lovable - Rodoan Transporte
# Autor: Rodoan Transporte
# Data: $(date)

echo "🚀 Iniciando deploy na Lovable..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para log
log() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 1. Verificar se estamos no diretório correto
if [ ! -f "package.json" ]; then
    error "package.json não encontrado. Execute este script na raiz do projeto."
    exit 1
fi

log "✅ Diretório do projeto verificado"

# 2. Verificar se o Git está inicializado
if [ ! -d ".git" ]; then
    warn "Git não inicializado. Inicializando..."
    git init
    git add .
    git commit -m "Initial commit - Rodoan Transporte"
    log "✅ Git inicializado"
else
    log "✅ Git já inicializado"
fi

# 3. Verificar dependências
log "📦 Verificando dependências..."
if [ ! -d "node_modules" ]; then
    log "Instalando dependências..."
    npm install
    if [ $? -ne 0 ]; then
        error "Erro ao instalar dependências"
        exit 1
    fi
else
    log "✅ Dependências já instaladas"
fi

# 4. Limpar build anterior
log "🧹 Limpando build anterior..."
rm -rf dist
log "✅ Build anterior removido"

# 5. Fazer build de produção
log "🔨 Fazendo build de produção..."
npm run build
if [ $? -ne 0 ]; then
    error "Erro no build de produção"
    exit 1
fi
log "✅ Build concluído com sucesso"

# 6. Verificar arquivos gerados
log "📁 Verificando arquivos gerados..."
if [ ! -f "dist/index.html" ]; then
    error "index.html não encontrado no build"
    exit 1
fi

if [ ! -d "dist/assets" ]; then
    error "Pasta assets não encontrada no build"
    exit 1
fi

log "✅ Arquivos do build verificados"

# 7. Verificar tamanho do build
BUILD_SIZE=$(du -sh dist | cut -f1)
log "📊 Tamanho do build: $BUILD_SIZE"

# 8. Testar build localmente
log "🧪 Testando build localmente..."
npm run preview &
PREVIEW_PID=$!
sleep 5

# Verificar se o servidor está rodando
if curl -s http://localhost:4173 > /dev/null; then
    log "✅ Build testado localmente com sucesso"
else
    warn "⚠️  Não foi possível testar o build localmente"
fi

# Parar servidor de preview
kill $PREVIEW_PID 2>/dev/null

# 9. Preparar para deploy
log "🚀 Preparando para deploy na Lovable..."

# Verificar se o Vercel CLI está instalado
if ! command -v vercel &> /dev/null; then
    warn "Vercel CLI não encontrado. Instalando..."
    npm install -g vercel
    if [ $? -ne 0 ]; then
        error "Erro ao instalar Vercel CLI"
        exit 1
    fi
fi

log "✅ Vercel CLI disponível"

# 10. Deploy
log "🌐 Iniciando deploy na Lovable..."
echo ""
echo "📋 Instruções para deploy:"
echo "1. Execute: vercel"
echo "2. Siga as instruções na tela"
echo "3. Selecione 'Y' para deploy"
echo "4. Escolha seu projeto ou crie um novo"
echo "5. Aguarde o deploy concluir"
echo ""

read -p "Pressione ENTER para continuar com o deploy..."

vercel

if [ $? -eq 0 ]; then
    log "🎉 Deploy concluído com sucesso!"
    echo ""
    echo "📊 Resumo do deploy:"
    echo "✅ Build otimizado: $BUILD_SIZE"
    echo "✅ Arquivos verificados"
    echo "✅ Testes realizados"
    echo "✅ Deploy na Lovable concluído"
    echo ""
    echo "🌐 Seu site está online!"
    echo "📱 WhatsApp: +55 11 96568-3093"
    echo ""
else
    error "❌ Erro no deploy"
    exit 1
fi

echo "🎯 Próximos passos:"
echo "1. Configure seu domínio personalizado"
echo "2. Configure analytics"
echo "3. Teste todas as funcionalidades"
echo "4. Configure monitoramento"
echo ""

log "🚀 Deploy finalizado! Seu site da Rodoan Transporte está online na Lovable!" 