const express = require('express');
const { auth } = require('../middleware/auth');
const userController = require('../controllers/userController');

const router = express.Router();

// Obter perfil do usuário
router.get('/profile', auth, userController.getUserProfile);

// Atualizar perfil do usuário
router.put('/profile', auth, userController.updateUserProfile);

// Desativar conta
router.put('/deactivate', auth, userController.deactivateAccount);

// Reativar conta
router.put('/reactivate', auth, userController.reactivateAccount);

// Futuras rotas de admin (requer middleware de admin)
// router.get('/', auth, adminMiddleware, userController.getUsers);

module.exports = router;