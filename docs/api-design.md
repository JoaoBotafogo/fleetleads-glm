# 🌐 Design da API RESTful

## Visão Geral

A API segue os princípios RESTful com endpoints bem definidos, autenticação via JWT e middlewares para segurança e validação.

## 📋 Estrutura de Endpoints

### Base URL
```
http://localhost:5000/api
```

### Versão da API
```
http://localhost:5000/api/v1
```

---

## 🔐 Endpoints de Autenticação

### 1. Registrar Usuário
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "profile": {
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Response Success (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "johndoe",
      "email": "john@example.com",
      "profile": {
        "firstName": "John",
        "lastName": "Doe"
      },
      "preferences": {
        "theme": "light",
        "language": "pt-BR",
        "notifications": {
          "email": true,
          "browser": true
        }
      },
      "status": "active",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Usuário criado com sucesso"
}
```

**Response Error (400):**
```json
{
  "success": false,
  "error": {
    "code": "AUTH_001",
    "message": "Erro de validação",
    "details": {
      "email": "Email já existe"
    }
  }
}
```

### 2. Login
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response Success (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "johndoe",
      "email": "john@example.com",
      "profile": {
        "firstName": "John",
        "lastName": "Doe"
      }
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 3600
  },
  "message": "Login realizado com sucesso"
}
```

### 3. Logout
```http
POST /api/auth/logout
```

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response Success (200):**
```json
{
  "success": true,
  "message": "Logout realizado com sucesso"
}
```

### 4. Refresh Token
```http
POST /api/auth/refresh
```

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response Success (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 3600
  },
  "message": "Token atualizado com sucesso"
}
```

### 5. Obter Perfil do Usuário
```http
GET /api/auth/profile
```

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response Success (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "johndoe",
      "email": "john@example.com",
      "profile": {
        "firstName": "John",
        "lastName": "Doe",
        "bio": "Desenvolvedor full-stack"
      },
      "preferences": {
        "theme": "dark",
        "language": "pt-BR"
      },
      "lastLogin": "2024-01-01T00:00:00Z",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  }
}
```

---

## 👤 Endpoints de Usuários

### 1. Atualizar Perfil
```http
PUT /api/users/profile
```

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Request Body:**
```json
{
  "profile": {
    "firstName": "Jonathan",
    "lastName": "Doe",
    "bio": "Desenvolvedor full-stack especializado em React e Node.js"
  },
  "preferences": {
    "theme": "light",
    "language": "en-US"
  }
}
```

**Response Success (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "username": "johndoe",
      "email": "john@example.com",
      "profile": {
        "firstName": "Jonathan",
        "lastName": "Doe",
        "bio": "Desenvolvedor full-stack especializado em React e Node.js"
      },
      "preferences": {
        "theme": "light",
        "language": "en-US"
      }
    }
  },
  "message": "Perfil atualizado com sucesso"
}
```

### 2. Alterar Senha
```http
PUT /api/users/password
```

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Request Body:**
```json
{
  "currentPassword": "password123",
  "newPassword": "newpassword456"
}
```

**Response Success (200):**
```json
{
  "success": true,
  "message": "Senha alterada com sucesso"
}
```

---

## 🛡️ Middlewares

### 1. Autenticação JWT
```javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'AUTH_002',
          message: 'Acesso negado. Token não fornecido.'
        }
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user || user.status !== 'active') {
      return res.status(401).json({
        success: false,
        error: {
          code: 'AUTH_003',
          message: 'Token inválido ou usuário inativo.'
        }
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      error: {
        code: 'AUTH_004',
        message: 'Token inválido.'
      }
    });
  }
};
```

### 2. Validação de Dados
```javascript
// middleware/validation.js
const { body, validationResult } = require('express-validator');

const validateRegister = [
  body('username')
    .isLength({ min: 3, max: 30 })
    .withMessage('Username deve ter entre 3 e 30 caracteres')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username só pode conter letras, números e underscore'),
  
  body('email')
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),
  
  body('password')
    .isLength({ min: 6 })
    .withMessage('Senha deve ter no mínimo 6 caracteres'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_001',
          message: 'Erro de validação',
          details: errors.array()
        }
      });
    }
    next();
  }
];
```

### 3. Rate Limiting
```javascript
// middleware/rateLimiter.js
const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // limite de 5 tentativas por IP
  message: {
    success: false,
    error: {
      code: 'RATE_001',
      message: 'Muitas tentativas. Tente novamente em 15 minutos.'
    }
  }
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // limite de 100 requisições por IP
  message: {
    success: false,
    error: {
      code: 'RATE_002',
      message: 'Limite de requisições excedido.'
    }
  }
});
```

---

## 📊 Resposta Padrão

### Sucesso
```json
{
  "success": true,
  "data": {},
  "message": "Operação realizada com sucesso",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Erro
```json
{
  "success": false,
  "error": {
    "code": "AUTH_001",
    "message": "Mensagem de erro clara",
    "details": {}
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## 🚀 Próximos Passos

1. ✅ Análise de requisitos e definição do escopo
2. ✅ Seleção da pilha tecnológica
3. ✅ Design da arquitetura do sistema
4. ✅ Projeto do banco de dados (modelos de usuário, tabelas relacionais)
5. ✅ Design da API RESTful (endpoints, autenticação, middlewares)
6. 🔄 Planejamento da interface do usuário (wireframes, componentes principais)
7. 🔄 Implementação do backend (servidor, rotas, autenticação)
8. 🔄 Implementação do frontend (framework, componentes, rotas)
9. 🔄 Integração frontend-backend
10. 🔄 Otimização e deploy