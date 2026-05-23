# 🗄️ Projeto do Banco de Dados

## Visão Geral

O banco de dados utiliza **MongoDB** com **Mongoose ODM** para gerenciar os dados do aplicativo. A arquitetura é NoSQL, otimizada para flexibilidade e escalabilidade.

## 📋 Modelos de Dados

### 1. User Model (Usuário)

```javascript
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username é obrigatório'],
    unique: true,
    trim: true,
    minlength: [3, 'Username deve ter no mínimo 3 caracteres'],
    maxlength: [30, 'Username deve ter no máximo 30 caracteres'],
    match: [/^[a-zA-Z0-9_]+$/, 'Username só pode conter letras, números e underscore']
  },
  email: {
    type: String,
    required: [true, 'Email é obrigatório'],
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: function(v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: 'Email inválido'
    }
  },
  password: {
    type: String,
    required: [true, 'Senha é obrigatória'],
    minlength: [6, 'Senha deve ter no mínimo 6 caracteres'],
    select: false // Não incluir nas consultas por padrão
  },
  profile: {
    firstName: {
      type: String,
      trim: true,
      default: ''
    },
    lastName: {
      type: String,
      trim: true,
      default: ''
    },
    avatar: {
      type: String,
      default: null
    },
    bio: {
      type: String,
      maxlength: [500, 'Bio deve ter no máximo 500 caracteres'],
      default: ''
    }
  },
  preferences: {
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light'
    },
    language: {
      type: String,
      default: 'pt-BR'
    },
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      browser: {
        type: Boolean,
        default: true
      }
    }
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended'],
    default: 'active'
  },
  lastLogin: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc, ret) {
      delete ret.password;
      return ret;
    }
  }
});

// Índices
userSchema.index({ email: 1 });
userSchema.index({ username: 1 });
userSchema.index({ status: 1 });
userSchema.index({ createdAt: -1 });

// Middleware para hash de senha
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Métodos de instância
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  return user;
};

module.exports = mongoose.model('User', userSchema);
```

### 2. RefreshToken Model (Token de Refresh - Opcional)

```javascript
const refreshTokenSchema = new mongoose.Schema({
  token: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  expiresAt: {
    type: Date,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Índices
refreshTokenSchema.index({ userId: 1 });
refreshTokenSchema.index({ expiresAt: 1 });

// Middleware para remoção automática de tokens expirados
refreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('RefreshToken', refreshTokenSchema);
```

### 3. AuditLog Model (Log de Auditoria - Opcional)

```javascript
const auditLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  action: {
    type: String,
    required: true,
    enum: ['LOGIN', 'LOGOUT', 'REGISTER', 'UPDATE_PROFILE', 'DELETE_ACCOUNT', 'PASSWORD_CHANGE']
  },
  details: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  ipAddress: {
    type: String,
    default: ''
  },
  userAgent: {
    type: String,
    default: ''
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Índices
auditLogSchema.index({ userId: 1 });
auditLogSchema.index({ action: 1 });
auditLogSchema.index({ timestamp: -1 });

module.exports = mongoose.model('AuditLog', auditLogSchema);
```

## 🔄 Relacionamentos

### Relacionamentos entre Modelos
```mermaid
erDiagram
    User ||--o{ RefreshToken : "possui"
    User ||--o{ AuditLog : "gera"
    
    User {
        string username
        string email
        string password
        object profile
        object preferences
        string status
        date lastLogin
        date createdAt
        date updatedAt
    }
    
    RefreshToken {
        string token
        objectId userId
        date expiresAt
        date createdAt
    }
    
    AuditLog {
        objectId userId
        string action
        object details
        string ipAddress
        string userAgent
        date timestamp
    }
```

## 🔒 Configurações de Segurança

### Hash de Senha
- **Algoritmo:** bcrypt
- **Rounds:** 12 (custo computacional)
- **Auto-hash:** Pre-save hook no modelo User

### Proteção de Dados
- **Senhas:** `select: false` por padrão
- **Dados sensíveis:** Removidos do JSON output
- **Validação:** Validação de email e complexidade de senha

## 📊 Estratégias de Indexação

### Índices de Performance
```javascript
// Índices comuns
userSchema.index({ email: 1 });
userSchema.index({ username: 1 });
userSchema.index({ status: 1 });
userSchema.index({ createdAt: -1 });

// Índices de consulta
userSchema.index({ 'preferences.theme': 1 });
userSchema.index({ 'preferences.language': 1 });
userSchema.index({ lastLogin: -1 });
```

## 🔄 Operações CRUD

### Create (Criar)
```javascript
// Criar novo usuário
const newUser = new User({
  username: 'johndoe',
  email: 'john@example.com',
  password: 'password123',
  profile: {
    firstName: 'John',
    lastName: 'Doe'
  }
});
await newUser.save();
```

### Read (Ler)
```javascript
// Buscar usuário por email
const user = await User.findOne({ email: 'john@example.com' });

// Buscar usuário com perfil
const userWithProfile = await User.findById(userId).select('+password');

// Buscar usuários ativos
const activeUsers = await User.find({ status: 'active' });
```

### Update (Atualizar)
```javascript
// Atualizar perfil
const user = await User.findById(userId);
user.profile.firstName = 'Jonathan';
user.preferences.theme = 'dark';
await user.save();
```

### Delete (Deletar)
```javascript
// Deletar usuário
await User.findByIdAndDelete(userId);

// Soft delete (desativar)
await User.findByIdAndUpdate(userId, { status: 'inactive' });
```

## 📋 Validações e Constraints

### Validações de Dados
```javascript
// Validações do modelo User
- username: obrigatório, único, 3-30 caracteres, alfanumérico
- email: obrigatório, único, formato válido
- password: obrigatório, mínimo 6 caracteres
- status: enum ['active', 'inactive', 'suspended']
- preferences.theme: enum ['light', 'dark']
```

## 🚀 Próximos Passos

1. ✅ Análise de requisitos e definição do escopo
2. ✅ Seleção da pilha tecnológica
3. ✅ Design da arquitetura do sistema
4. ✅ Projeto do banco de dados (modelos de usuário, tabelas relacionais)
5. 🔄 Design da API RESTful (endpoints, autenticação, middlewares)
6. 🔄 Planejamento da interface do usuário (wireframes, componentes principais)
7. 🔄 Implementação do backend (servidor, rotas, autenticação)
8. 🔄 Implementação do frontend (framework, componentes, rotas)
9. 🔄 Integração frontend-backend
10. 🔄 Otimização e deploy