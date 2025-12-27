# 🚀 Guia de Migração - Cecília Colchões

## 📦 Como Baixar o Projeto

### Opção 1: Download via Emergent Platform
1. Acesse o painel da Emergent
2. Vá em **Deployments** → **Download Project**
3. O projeto será baixado como ZIP

### Opção 2: Via GitHub (Recomendado)
1. Na Emergent, vá em **Settings** → **GitHub Integration**
2. Conecte seu repositório GitHub
3. Faça push do código para o GitHub
4. Clone em qualquer servidor: `git clone seu-repositorio`

### Opção 3: Download Manual (arquivo já preparado)
- Arquivo criado: `/app/cecilia-colchoes-project.tar.gz` (204KB)
- Para baixar via Emergent terminal ou usar um serviço de transferência

---

## 🏗️ Estrutura do Projeto

```
cecilia-colchoes/
├── frontend/                 # React + Tailwind CSS
│   ├── public/
│   │   └── index.html       # Google Ads Tag instalada aqui
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.jsx     # Página principal
│   │   ├── components/ui/   # Componentes Shadcn
│   │   ├── mock.js          # Dados mockados
│   │   ├── App.js
│   │   └── index.css
│   ├── package.json
│   └── .env                 # REACT_APP_BACKEND_URL
│
└── backend/                 # FastAPI + MongoDB
    ├── server.py            # API principal
    ├── requirements.txt
    └── .env                 # MONGO_URL, DB_NAME
```

---

## 🌐 Opções de Hospedagem

### 1️⃣ **Vercel (Frontend) + Railway (Backend)** ⭐ Recomendado
**Custo:** Gratuito para começar

**Frontend (Vercel):**
```bash
# Instalar Vercel CLI
npm i -g vercel

# Na pasta frontend/
cd frontend
vercel

# Configurar variáveis de ambiente:
# REACT_APP_BACKEND_URL=https://seu-backend.railway.app
```

**Backend (Railway):**
1. Acesse railway.app
2. New Project → Deploy from GitHub
3. Conecte MongoDB Atlas (gratuito)
4. Configure variáveis:
   - `MONGO_URL`
   - `DB_NAME`

---

### 2️⃣ **Netlify (Frontend) + Render (Backend)**
**Custo:** Gratuito para começar

**Frontend (Netlify):**
```bash
npm i -g netlify-cli
cd frontend
netlify deploy --prod
```

**Backend (Render):**
- render.com → New Web Service
- Conecte GitHub
- Configure MongoDB Atlas

---

### 3️⃣ **Hospedagem Tradicional (cPanel/Hostinger)**

**Frontend:**
```bash
cd frontend
npm run build
# Upload da pasta build/ para public_html/
```

**Backend:**
- Requer VPS ou hospedagem Python
- DigitalOcean App Platform
- AWS Lightsail
- Hostinger VPS

---

## 🔧 Configuração Após Migração

### 1. Instalar Dependências

**Frontend:**
```bash
cd frontend
yarn install
# ou npm install
```

**Backend:**
```bash
cd backend
pip install -r requirements.txt
```

### 2. Configurar Variáveis de Ambiente

**frontend/.env:**
```env
REACT_APP_BACKEND_URL=https://sua-api.com
```

**backend/.env:**
```env
MONGO_URL=mongodb+srv://user:password@cluster.mongodb.net
DB_NAME=cecilia_colchoes
```

### 3. MongoDB - Opções Gratuitas

**MongoDB Atlas (Recomendado):**
1. mongodb.com/cloud/atlas
2. Create Free Cluster
3. Whitelist IP: 0.0.0.0/0
4. Create Database User
5. Connect → Get Connection String

---

## 🏃‍♂️ Executar Localmente

**Terminal 1 - Backend:**
```bash
cd backend
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
yarn start
# Acesse: http://localhost:3000
```

---

## ✅ Checklist de Migração

- [ ] Baixar código do projeto
- [ ] Criar conta MongoDB Atlas
- [ ] Escolher provedor de hospedagem
- [ ] Configurar variáveis de ambiente
- [ ] Deploy do backend
- [ ] Deploy do frontend
- [ ] Atualizar domínio ceciliacolchoes.com.br
- [ ] Testar tag do Google Ads em produção
- [ ] Verificar botões WhatsApp funcionando

---

## 🆘 Suporte

### Google Ads Tag
- ID: **AW-16664967970**
- Localização: `/frontend/public/index.html` (linhas 61-69)
- Conversões: Todos os botões WhatsApp rastreiam

### WhatsApp
- Número: +55 31 99899-8182
- Link: https://wa.me/5531998998182

### Domínio Atual
- ceciliacolchoes.com.br

---

## 📝 Notas Importantes

1. **Google Ads Tag**: Está instalada e funcionando em desenvolvimento. Após deploy, aguarde 24-48h para dados aparecerem no Google Ads.

2. **Domínio**: Você precisará apontar ceciliacolchoes.com.br para o novo servidor através do DNS.

3. **MongoDB**: Recomendo MongoDB Atlas (gratuito) ao invés de hospedar próprio banco.

4. **Imagens**: Estão hospedadas na Emergent (customer-assets.emergentagent.com). Considere migrar para seu próprio storage ou manter os links.

---

## 🎯 Deploy Rápido - Vercel + Railway (15 minutos)

1. **Criar conta Railway** → railway.app
2. **Deploy backend:**
   - New Project → Deploy from GitHub
   - Adicionar MongoDB (Add Database → MongoDB)
   - Pegar URL da Railway

3. **Criar conta Vercel** → vercel.com
4. **Deploy frontend:**
   - Import Git Repository
   - Add Environment Variable: `REACT_APP_BACKEND_URL=https://backend.railway.app`

5. **Atualizar DNS:**
   - Registro.br → Editar DNS
   - Apontar para Vercel (instruções no painel Vercel)

**Pronto! Site no ar em 15 minutos! 🚀**
