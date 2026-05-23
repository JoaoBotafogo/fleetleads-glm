const User = require('../models/User');

// Obter perfil do usuário (alternativa ao authController.getProfile)
exports.getUserProfile = async (req, res) => {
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
        code: 'USER_001',
        message: 'Erro interno no servidor'
      }
    });
  }
};

// Atualizar perfil do usuário (alternativa ao authController.updateProfile)
exports.updateUserProfile = async (req, res) => {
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
        code: 'USER_002',
        message: 'Erro interno no servidor'
      }
    });
  }
};

// Obter lista de usuários (admin only - futuro)
exports.getUsers = async (req, res) => {
  try {
    // Futuramente adicionar verificação de admin
    const users = await User.find().select('-password');
    
    res.json({
      success: true,
      data: {
        users
      }
    });
  } catch (error) {
    console.error('Erro ao obter usuários:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'USER_003',
        message: 'Erro interno no servidor'
      }
    });
  }
};

// Desativar conta do usuário
exports.deactivateAccount = async (req, res) => {
  try {
    const user = req.user;
    
    user.status = 'inactive';
    await user.save();

    res.json({
      success: true,
      message: 'Conta desativada com sucesso'
    });
  } catch (error) {
    console.error('Erro ao desativar conta:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'USER_004',
        message: 'Erro interno no servidor'
      }
    });
  }
};

// Reativar conta do usuário
exports.reactivateAccount = async (req, res) => {
  try {
    const user = req.user;
    
    user.status = 'active';
    await user.save();

    res.json({
      success: true,
      message: 'Conta reativada com sucesso'
    });
  } catch (error) {
    console.error('Erro ao reativar conta:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'USER_005',
        message: 'Erro interno no servidor'
      }
    });
  }
};