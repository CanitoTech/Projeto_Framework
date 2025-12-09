const UsuarioModel = require('./usuario.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Cadastrar novo usuário
const criarUsuarioController = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    // Validar campos obrigatórios
    if (!nome || !email || !senha) {
      return res.status(400).json({
        error: 'Os campos nome, email e senha são obrigatórios'
      });
    }

    // Verificar se email já existe
    const usuarioExistente = await UsuarioModel.buscarUsuarioPorEmail(email);
    if (usuarioExistente) {
      return res.status(400).json({
        error: 'Email já cadastrado'
      });
    }

    // Criptografar senha
    const senhaHash = await bcrypt.hash(senha, 10);

    // Criar usuário
    const usuario = await UsuarioModel.criarUsuario({
      nome,
      email,
      senha: senhaHash
    });

    res.status(201).json({
      message: 'Cadastro realizado com sucesso',
      data: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Erro ao cadastrar usuário',
      details: error.message
    });
  }
};

// Login de usuário
const loginUsuarioController = async (req, res) => {
  try {
    const { email, senha } = req.body;

    // Validar campos
    if (!email || !senha) {
      return res.status(400).json({
        error: 'Email e senha são obrigatórios'
      });
    }

    // Buscar usuário
    const usuario = await UsuarioModel.buscarUsuarioPorEmail(email);
    if (!usuario) {
      return res.status(401).json({
        error: 'Email ou senha inválidos'
      });
    }

    // Verificar senha
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(401).json({
        error: 'Email ou senha inválidos'
      });
    }

    // Gerar token JWT
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email },
      process.env.JWT_SECRET || 'seu-segredo-super-secreto-aqui',
      { expiresIn: '24h' }
    );

    res.status(200).json({
      message: 'Login realizado com sucesso',
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Erro ao fazer login',
      details: error.message
    });
  }
};

// Buscar usuário por ID
const buscarUsuarioPorIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await UsuarioModel.buscarUsuarioPorId(id);

    if (!usuario) {
      return res.status(404).json({
        error: 'Usuário não encontrado'
      });
    }

    res.status(200).json({
      message: 'Usuário encontrado com sucesso',
      data: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Erro ao buscar usuário',
      details: error.message
    });
  }
};

// Recuperar senha
const recuperarSenhaController = async (req, res) => {
  try {
    console.log('📥 Dados recebidos:', req.body);
    const { email, novaSenha, confirmarSenha } = req.body;

    // Validar campos
    if (!email || !novaSenha || !confirmarSenha) {
      console.log('❌ Campos faltando:', { email, novaSenha: !!novaSenha, confirmarSenha: !!confirmarSenha });
      return res.status(400).json({
        error: 'Email, nova senha e confirmação são obrigatórios'
      });
    }

    // Verificar se as senhas coincidem
    if (novaSenha !== confirmarSenha) {
      return res.status(400).json({
        error: 'As senhas não coincidem'
      });
    }

    // Verificar se o usuário existe
    const usuario = await UsuarioModel.buscarUsuarioPorEmail(email);
    if (!usuario) {
      return res.status(404).json({
        error: 'Email não encontrado'
      });
    }

    // Criptografar nova senha
    const senhaHash = await bcrypt.hash(novaSenha, 10);

    // Atualizar senha
    await UsuarioModel.atualizarSenha(email, senhaHash);

    res.status(200).json({
      message: 'Senha redefinida com sucesso'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Erro ao redefinir senha',
      details: error.message
    });
  }
};

module.exports = {
  criarUsuarioController,
  loginUsuarioController,
  buscarUsuarioPorIdController,
  recuperarSenhaController
};