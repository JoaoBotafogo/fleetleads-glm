const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Registrar novo usuário
exports.register = async (req, res) => {
  try {
    const { username, email, password, profile } = req.body;

    // Verificar se usuário já existe
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'AUTH_001',
          message: existingUser.email === email ? 'Email já existe' : 'Username já existe'
        }
      });
    }

    // Criar novo usuário
    const user = new User({
      username,
      email,
      password,
      profile: profile || {}
    });

    await user.save();

    // Gerar token JWT
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    // Atualizar último login
    user.lastLogin = new Date();
    await user.save();

    res.status(201).json({
      success: true,
      data: {
        user: user.toJSON(),
        token
      },
      message: 'Usuário criado com sucesso'
    });

  } catch (error) {
    console.error('Erro no registro:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'AUTH_005',
        message: 'Erro interno no servidor'
      }
    });
  }
};

// Login de usuário
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuário por email
    const user = await User.findOne({ email }).select('+password');

    if (!user || user.status !== 'active') {
      return res.status(401).json({
        success: false,
        error: {
          code: 'AUTH_006',
          message: 'Credenciais inválidas'
        }
      });
    }

    // Verificar senha
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'AUTH_006',
          message: 'Credenciais inválidas'
        }
      });
    }

    // Gerar token JWT
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    // Atualizar último login
    user.lastLogin = new Date();
    await user.save();

    res.json({
      success: true,
      data: {
        user: user.toJSON(),
        token,
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
      },
      message: 'Login realizado com sucesso'
    });

  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'AUTH_007',
        message: 'Erro interno no servidor'
      }
    });
  }
};

// Logout
exports.logout = async (req, res) => {
  try {
    // Em JWT, o logout é feito no lado do cliente removendo o token
    // No futuro, podemos implementar blacklist de tokens
    res.json({
      success: true,
      message: 'Logout realizado com sucesso'
    });
  } catch (error) {
    console.error('Erro no logout:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'AUTH_008',
        message: 'Erro interno no servidor'
      }
    });
  }
};

// Obter perfil do usuário
exports.getProfile = async (req, res) => {
  try {
    const user = req.user;
    
    res.json({
      success: true,
      data: {
        user: user.toJSON()
      }
    });
  } catch (error) {
    console.error('Erro ao obter perfil:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'AUTH_009',
        message: 'Erro interno no servidor'
      }
    });
  }
};

// Atualizar perfil
exports.updateProfile = async (req, res) => {
  try {
    const user = req.user;
    const { profile, preferences } = req.body;

    // Atualizar perfil
    if (profile) {
      user.profile = { ...user.profile, ...profile };
    }

    // Atualizar preferências
    if (preferences) {
      user.preferences = { ...user.preferences, ...preferences };
    }

    await user.save();

    res.json({
      success: true,
      data: {
        user: user.toJSON()
      },
      message: 'Perfil atualizado com sucesso'
    });

  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'AUTH_010',
        message: 'Erro interno no servidor'
      }
    });
  }
};

// Alterar senha
exports.changePassword = async (req, res) => {
  try {
    const user = req.user;
    const { currentPassword, newPassword } = req.body;

    // Verificar senha atual
    const isCurrentPasswordValid = await user.comparePassword(currentPassword);

    if (!isCurrentPasswordValid) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'AUTH_011',
          message: 'Senha atual inválida'
        }
      });
    }

    // Atualizar senha
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Senha alterada com sucesso'
    });

  } catch (error) {
    console.error('Erro ao alterar senha:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'AUTH_012',
        message: 'Erro interno no servidor'
      }
    });
  }
};