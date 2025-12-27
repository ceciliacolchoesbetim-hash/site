#!/bin/bash

echo "🚀 Preparando Projeto Cecília Colchões para Download..."
echo ""

# Criar pasta temporária
mkdir -p /tmp/cecilia-colchoes-export
cd /tmp/cecilia-colchoes-export

# Copiar arquivos importantes
echo "📦 Copiando arquivos..."

# Frontend
cp -r /app/frontend .
rm -rf frontend/node_modules frontend/build frontend/.cache

# Backend  
cp -r /app/backend .
rm -rf backend/__pycache__ backend/*.pyc

# Arquivos de configuração
cp /app/GUIA_MIGRACAO.md .

# Criar arquivo README
cat > README.md << 'EOF'
# Cecília Colchões - Landing Page

Landing page profissional para Cecília Colchões em Betim/MG.

## 🎯 Características

- ✅ Landing page moderna e responsiva
- ✅ Google Ads tag instalada (AW-16664967970)
- ✅ Rastreamento de conversão nos botões WhatsApp
- ✅ 5 produtos (3 colchões + 2 box baús)
- ✅ SEO otimizado para "colchões em Betim"
- ✅ Design profissional com cores da marca

## 🛠️ Tecnologias

**Frontend:**
- React 19
- Tailwind CSS
- Shadcn UI
- Lucide React Icons

**Backend:**
- FastAPI (Python)
- MongoDB
- Motor (async MongoDB driver)

## 📚 Documentação

Leia o arquivo `GUIA_MIGRACAO.md` para instruções completas de:
- Como hospedar o projeto
- Configuração de variáveis de ambiente
- Deploy em Vercel, Railway, Netlify, etc.
- Configuração do domínio

## 🚀 Quick Start

### Frontend
```bash
cd frontend
yarn install
yarn start
```

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload
```

## 📞 Contato

**Cecília Colchões**
- WhatsApp: +55 31 99899-8182
- Endereço: Rua Rio de Janeiro, 410 LJ6 - Betim/MG
- Instagram: @ceciliacolchoes
- Site: ceciliacolchoes.com.br
EOF

# Criar arquivo .env de exemplo
cat > frontend/.env.example << 'EOF'
REACT_APP_BACKEND_URL=http://localhost:8001
EOF

cat > backend/.env.example << 'EOF'
MONGO_URL=mongodb://localhost:27017
DB_NAME=cecilia_colchoes
EOF

# Compactar tudo
cd /tmp
echo ""
echo "🗜️ Compactando projeto..."
tar -czf cecilia-colchoes-completo.tar.gz cecilia-colchoes-export/

# Mover para /app
mv cecilia-colchoes-completo.tar.gz /app/

# Limpar
rm -rf /tmp/cecilia-colchoes-export

echo ""
echo "✅ Projeto pronto para download!"
echo ""
echo "📍 Localização: /app/cecilia-colchoes-completo.tar.gz"
echo "📦 Tamanho: $(du -h /app/cecilia-colchoes-completo.tar.gz | cut -f1)"
echo ""
echo "🎯 Próximos passos:"
echo "1. Baixe o arquivo cecilia-colchoes-completo.tar.gz"
echo "2. Extraia: tar -xzf cecilia-colchoes-completo.tar.gz"
echo "3. Leia o GUIA_MIGRACAO.md"
echo "4. Escolha sua hospedagem e faça deploy!"
echo ""
