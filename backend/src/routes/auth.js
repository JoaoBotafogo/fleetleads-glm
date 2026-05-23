const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const authController = require('../controllers/authController');

const router = express.Router();

// Registrar novo usuário
router.post('/register',
  [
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
  ],
  authController.register
);

// Login de usuário
router.post('/login',
  [
    body('email')
      .isEmail()
      .withMessage('Email inválido')
      .normalizeEmail(),
    
    body('password')
      .notEmpty()
      .withMessage('Senha é obrigatória'),
  ],
  authController.login
);

// Logout
router.post('/logout', auth, authController.logout);

// Obter perfil do usuário
router.get('/profile', auth, authController.getProfile);

// Atualizar perfil do usuário
router.put('/profile', auth, authController.updateProfile);

// Alterar senha
router.put('/password', auth, authController.changePassword);

module.exports = router;