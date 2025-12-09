const express = require('express');
const router = express.Router();
const UsuarioController = require('./usuario.controller');

// Rotas de usuário
router.post('/usuarios/cadastro', UsuarioController.criarUsuarioController);
router.post('/usuarios/login', UsuarioController.loginUsuarioController);
router.post('/usuarios/recuperar-senha', UsuarioController.recuperarSenhaController);
router.get('/usuarios/:id', UsuarioController.buscarUsuarioPorIdController);

module.exports = router;