# 🏗️ Arquitetura do Sistema

## Visão Geral

A arquitetura do aplicativo web segue um padrão **Client-Server** com separação clara entre frontend e backend, utilizando uma API RESTful para comunicação entre as camadas.

## 📋 Arquitetura em Camadas

```mermaid
graph TD
    subgraph "Frontend (React/Vite)"
        A[UI Components]
        B[State Management]
        C[API Services]
        D[Routing]
        E[Authentication Hooks]
    end
    
    subgraph "Backend (Node.js/Express)"
        F[Express Router]
        G[Controllers]
        H[Services]
        I[Middleware]
        J[Database Models]
    end
    
    subgraph "Database (MongoDB)"
        K[User Collection]
        L[Session Tokens]
        M[Application Data]
    end
    
    A --> D
    D --> B
    B --> C
    C --> F
    F --> G
    G --> H
    H --> J
    J --> K
    I --> F
    I --> G
    E --> I
    E --> B

    subgraph "Autenticação"
        N[JWT Tokens]
        O[Password Hashing]
        P[Session Management]
    end
    
    E --> N
    N --> I
    O --> J
    P --> I
```

## 🔄 Fluxos de Dados

### 1. Fluxo de Autenticação
```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend
    participant B as Backend
    participant DB as MongoDB
    
    U->>F: Acessa login
    F->>F: Valida formulário
    F->>B: POST /api/auth/login
    B->>B: Valida credenciais
    B->>DB: Busca usuário
    B->>B: Gera JWT
    B->>F: Retorna JWT
    F->>F: Armazena token
    F->>F: Redireciona para dashboard
```

### 2. Fluxo de Proteção de Rotas
```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend
    participant B as Backend
    participant M as Middleware
    
    U->>F: Acessa rota protegida
    F->>F: Verifica token localStorage
    F->>B: GET /api/protected-route
    B->>M: Verifica JWT
    M->>M: Valida token
    M->>B: Token válido
    B->>B: Processa requisição
    B->>F: Retorna dados
    F->>U: Exibe conteúdo
```

## 🏛️ Estrutura de Componentes

### Frontend Components
```
frontend/src/
├── components/
│   ├── common/           # Componentes reutilizáveis
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Card/
│   │   └── Loading/
│   ├── auth/            # Componentes de autenticação
│   │   ├── LoginForm/
│   │   ├── RegisterForm/
│   │   └── AuthGuard/
│   ├── layout/          # Componentes de layout
│   │   ├── Header/
│   │   ├── Sidebar/
│   │   └── Footer/
│   └── pages/           # Componentes de página
│       ├── Dashboard/
│       ├── Profile/
│       └── Settings/
```

### Backend Structure
```
backend/src/
├── controllers/         # Lógica de controle HTTP
├── models/             # Modelos de dados (Mongoose)
├── routes/             # Definição de rotas
├── middleware/         # Middlewares de autenticação, validação
├── services/           # Lógica de negócio
├── utils/              # Funções utilitárias
└── config/             # Configurações do aplicativo
```

## 🔐 Camada de Autenticação

### Fluxo de Autenticação
1. **Login:** Usuário envia credenciais → Backend valida → Gera JWT → Armazena no frontend
2. **Proteção de Rotas:** Middleware verifica JWT antes de acessar rotas protegidas
3. **Logout:** Remove token do frontend e invalida sessão no backend

### Componentes de Autenticação
- `AuthContext`: Gerencia estado de autenticação global
- `useAuth`: Hook para acesso ao estado de autenticação
- `AuthGuard`: Componente de proteção de rotas
- `AuthService`: Serviço de comunicação com API de autenticação

## 📊 Camada de Dados

### Modelo de Dados
```javascript
// User Model
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String, // Hashed
  createdAt: Date,
  updatedAt: Date,
  lastLogin: Date,
  isActive: Boolean
}

// Session Model (opcional)
{
  _id: ObjectId,
  userId: ObjectId,
  token: String,
  expiresAt: Date,
  createdAt: Date
}
```

### Fluxo de Dados
1. **Requisição HTTP** → **Router** → **Controller** → **Service** → **Model** → **Database**
2. **Resposta** ← **Controller** ← **Service** ← **Model** ← **Database**

## 🚀 Camada de API

### Padrão de Resposta
```json
{
  "success": true,
  "data": {},
  "message": "Operação realizada com sucesso",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Padrão de Erro
```json
{
  "success": false,
  "error": {
    "code": "AUTH_001",
    "message": "Credenciais inválidas",
    "details": {}
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## 🔄 Estados da Aplicação

### Frontend States
- **Authentication State**: Login/logout status
- **User State**: Dados do usuário logado
- **UI State**: Loading states, errors, mensagens

### Backend States
- **Application State**: Configurações do servidor
- **Database State**: Conexão e operações com MongoDB
- **Session State**: Gerenciamento de sessões e tokens

## 🛡️ Camadas de Segurança

1. **Frontend**: Validação de formulários, proteção de rotas
2. **Backend**: Validação de dados, autenticação JWT, rate limiting
3. **Database**: Hash de senhas, índices de segurança

## 📡 Comunicação

### Protocolo: HTTP/HTTPS
### Métodos: GET, POST, PUT, DELETE
### Formato: JSON
### Autenticação: Bearer Token (JWT)

## 🔄 Ciclo de Vida da Requisição

1. **Request** → **Router** → **Middleware** → **Controller** → **Service** → **Database**
2. **Database** → **Service** → **Controller** → **Middleware** → **Response**

## 📋 Próximos Passos

1. ✅ Análise de requisitos e definição do escopo
2. ✅ Seleção da pilha tecnológica
3. ✅ Design da arquitetura do sistema
4. 🔄 Projeto do banco de dados
5. 🔄 Design da API RESTful
6. 🔄 Planejamento da interface do usuário
7. 🔄 Implementação do backend
8. 🔄 Implementação do frontend
9. 🔄 Integração frontend-backend
10. 🔄 Otimização e deploy