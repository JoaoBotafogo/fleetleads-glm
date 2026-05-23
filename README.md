# Aplicativo Web com Autenticação Básica

Um aplicativo web interativo com sistema de autenticação básica de usuários e controle de acesso simples.

## 🚀 Tecnologias Selecionadas

### Frontend
- **Framework:** React 18.2.0
- **Build Tool:** Vite 4.4.5
- **Routing:** React Router DOM 6.15.0
- **HTTP Client:** Axios 1.4.0
- **Form Management:** React Hook Form 7.45.2
- **Notifications:** React Hot Toast 2.4.1
- **Styling:** Tailwind CSS 3.3.3
- **Icons:** Lucide React 0.249.0
- **TypeScript:** Suporte via @types

### Backend
- **Runtime:** Node.js
- **Framework:** Express 4.18.2
- **Database:** MongoDB 7.5.0 (com Mongoose ODM)
- **Authentication:** JWT 9.0.2 + bcryptjs 2.4.3
- **Validation:** express-validator 7.0.1
- **Security:** helmet 7.0.0, cors 2.8.5
- **Logging:** morgan 1.10.0
- **Environment:** dotenv 16.3.1

### Desenvolvimento
- **Code Quality:** ESLint, Prettier
- **Testing:** Jest (backend), Vitest (frontend)
- **Hot Reload:** Nodemon (backend), Vite (frontend)

## 📁 Estrutura do Projeto

```
web-app-auth/
├── package.json                 # Configuração principal do projeto
├── README.md                    # Documentação do projeto
├── backend/                     # Backend Node.js/Express
│   ├── package.json            # Dependências do backend
│   ├── src/
│   │   ├── controllers/        # Controladores de API
│   │   ├── models/             # Modelos de dados (Mongoose)
│   │   ├── routes/             # Rotas da API
│   │   ├── middleware/         # Middlewares (autenticação, validação)
│   │   ├── services/           # Lógica de negócio
│   │   ├── utils/              # Utilitários
│   │   └── index.js           # Servidor principal
│   ├── config/                 # Configurações
│   └── tests/                 # Testes do backend
└── frontend/                   # Frontend React/Vite
    ├── package.json           # Dependências do frontend
    ├── vite.config.js        # Configuração do Vite
    ├── tailwind.config.js    # Configuração do Tailwind
    ├── postcss.config.js     # Configuração do PostCSS
    ├── src/
    │   ├── components/       # Componentes React
    │   ├── pages/           # Páginas do aplicativo
    │   ├── hooks/           # Custom hooks
    │   ├── services/        # Serviços de API
    │   ├── utils/           # Utilitários
    │   ├── styles/          # Estilos globais
    │   └── main.jsx         # Ponto de entrada
    ├── public/              # Arquivos públicos
    └── tests/               # Testes do frontend
```

## 🔐 Funcionalidades de Autenticação

- ✅ Registro de usuários
- ✅ Login/logout
- ✅ Proteção de rotas
- ✅ Gerenciamento de sessões com JWT
- ✅ Validação de formulários
- ✅ Tratamento de erros

## 🚀 Como Executar

### Pré-requisitos
- Node.js 16+
- MongoDB (local ou cloud)
- npm ou yarn

### Instalação
```bash
# Instalar todas as dependências
npm run install:all

# Ou instalar separadamente
npm install
cd backend && npm install
cd ../frontend && npm install
```

### Desenvolvimento
```bash
# Rodar ambos os serviços simultaneamente
npm run dev

# Ou rodar separadamente
npm run dev:backend  # Backend na porta 5000
npm run dev:frontend # Frontend na porta 3000
```

### Build
```bash
npm run build
```

### Testes
```bash
npm run test
```

## 🌐 Endpoints da API

### Autenticação
- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Login de usuário
- `POST /api/auth/logout` - Logout
- `GET /api/auth/profile` - Obter perfil do usuário (protegido)

### Usuários
- `GET /api/users/profile` - Obter perfil do usuário (protegido)
- `PUT /api/users/profile` - Atualizar perfil (protegido)

## 🔧 Configuração

### Variáveis de Ambiente (Backend)
Crie um arquivo `.env` na pasta `backend/`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/webapp_auth
JWT_SECRET=sua_secreta_aqui
JWT_EXPIRES_IN=7d
```

### Variáveis de Ambiente (Frontend)
Crie um arquivo `.env` na pasta `frontend/`:

```env
VITE_API_URL=http://localhost:5000/api
```

## 📋 Próximos Passos

1. ✅ Análise de requisitos e definição do escopo
2. ✅ Seleção da pilha tecnológica
3. 🔄 Design da arquitetura do sistema
4. 🔄 Projeto do banco de dados
5. 🔄 Design da API RESTful
6. 🔄 Planejamento da interface do usuário
7. 🔄 Implementação do backend
8. 🔄 Implementação do frontend
9. � Integração frontend-backend
10. 🔄 Otimização e deploy