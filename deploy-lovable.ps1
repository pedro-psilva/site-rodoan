# 🚀 Script de Deploy para Lovable - Rodoan Transporte (Windows)
# Autor: Rodoan Transporte
# Data: $(Get-Date)

Write-Host "🚀 Iniciando deploy na Lovable..." -ForegroundColor Green

# Função para log
function Write-Log {
    param([string]$Message, [string]$Type = "INFO")
    
    switch ($Type) {
        "INFO" { Write-Host "[INFO] $Message" -ForegroundColor Green }
        "WARN" { Write-Host "[WARN] $Message" -ForegroundColor Yellow }
        "ERROR" { Write-Host "[ERROR] $Message" -ForegroundColor Red }
    }
}

# 1. Verificar se estamos no diretório correto
if (-not (Test-Path "package.json")) {
    Write-Log "package.json não encontrado. Execute este script na raiz do projeto." "ERROR"
    exit 1
}

Write-Log "✅ Diretório do projeto verificado"

# 2. Verificar se o Git está inicializado
if (-not (Test-Path ".git")) {
    Write-Log "Git não inicializado. Inicializando..." "WARN"
    git init
    git add .
    git commit -m "Initial commit - Rodoan Transporte"
    Write-Log "✅ Git inicializado"
} else {
    Write-Log "✅ Git já inicializado"
}

# 3. Verificar dependências
Write-Log "📦 Verificando dependências..."
if (-not (Test-Path "node_modules")) {
    Write-Log "Instalando dependências..."
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Log "Erro ao instalar dependências" "ERROR"
        exit 1
    }
} else {
    Write-Log "✅ Dependências já instaladas"
}

# 4. Limpar build anterior
Write-Log "🧹 Limpando build anterior..."
if (Test-Path "dist") {
    Remove-Item -Recurse -Force "dist"
}
Write-Log "✅ Build anterior removido"

# 5. Fazer build de produção
Write-Log "🔨 Fazendo build de produção..."
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Log "Erro no build de produção" "ERROR"
    exit 1
}
Write-Log "✅ Build concluído com sucesso"

# 6. Verificar arquivos gerados
Write-Log "📁 Verificando arquivos gerados..."
if (-not (Test-Path "dist/index.html")) {
    Write-Log "index.html não encontrado no build" "ERROR"
    exit 1
}

if (-not (Test-Path "dist/assets")) {
    Write-Log "Pasta assets não encontrada no build" "ERROR"
    exit 1
}

Write-Log "✅ Arquivos do build verificados"

# 7. Verificar tamanho do build
$buildSize = (Get-ChildItem -Path "dist" -Recurse | Measure-Object -Property Length -Sum).Sum
$buildSizeMB = [math]::Round($buildSize / 1MB, 2)
Write-Log "📊 Tamanho do build: $buildSizeMB MB"

# 8. Testar build localmente
Write-Log "🧪 Testando build localmente..."
Start-Process -FilePath "npm" -ArgumentList "run", "preview" -WindowStyle Hidden
$previewProcess = Get-Process | Where-Object { $_.ProcessName -eq "node" -and $_.CommandLine -like "*preview*" }

Start-Sleep -Seconds 5

# Verificar se o servidor está rodando
try {
    $response = Invoke-WebRequest -Uri "http://localhost:4173" -TimeoutSec 5 -ErrorAction SilentlyContinue
    if ($response.StatusCode -eq 200) {
        Write-Log "✅ Build testado localmente com sucesso"
    }
} catch {
    Write-Log "⚠️  Não foi possível testar o build localmente" "WARN"
}

# Parar servidor de preview
if ($previewProcess) {
    Stop-Process -Id $previewProcess.Id -Force -ErrorAction SilentlyContinue
}

# 9. Preparar para deploy
Write-Log "🚀 Preparando para deploy na Lovable..."

# Verificar se o Vercel CLI está instalado
try {
    $vercelVersion = vercel --version
    Write-Log "✅ Vercel CLI disponível: $vercelVersion"
} catch {
    Write-Log "Vercel CLI não encontrado. Instalando..." "WARN"
    npm install -g vercel
    if ($LASTEXITCODE -ne 0) {
        Write-Log "Erro ao instalar Vercel CLI" "ERROR"
        exit 1
    }
}

# 10. Deploy
Write-Log "🌐 Iniciando deploy na Lovable..."
Write-Host ""
Write-Host "📋 Instruções para deploy:" -ForegroundColor Cyan
Write-Host "1. Execute: vercel"
Write-Host "2. Siga as instruções na tela"
Write-Host "3. Selecione 'Y' para deploy"
Write-Host "4. Escolha seu projeto ou crie um novo"
Write-Host "5. Aguarde o deploy concluir"
Write-Host ""

Read-Host "Pressione ENTER para continuar com o deploy..."

vercel

if ($LASTEXITCODE -eq 0) {
    Write-Log "🎉 Deploy concluído com sucesso!"
    Write-Host ""
    Write-Host "📊 Resumo do deploy:" -ForegroundColor Cyan
    Write-Host "✅ Build otimizado: $buildSizeMB MB"
    Write-Host "✅ Arquivos verificados"
    Write-Host "✅ Testes realizados"
    Write-Host "✅ Deploy na Lovable concluído"
    Write-Host ""
    Write-Host "🌐 Seu site está online!" -ForegroundColor Green
    Write-Host "📱 WhatsApp: +55 11 96568-3093"
    Write-Host ""
} else {
    Write-Log "❌ Erro no deploy" "ERROR"
    exit 1
}

Write-Host "🎯 Próximos passos:" -ForegroundColor Cyan
Write-Host "1. Configure seu domínio personalizado"
Write-Host "2. Configure analytics"
Write-Host "3. Teste todas as funcionalidades"
Write-Host "4. Configure monitoramento"
Write-Host ""

Write-Log "Deploy finalizado! Seu site da Rodoan Transporte esta online na Lovable!" 