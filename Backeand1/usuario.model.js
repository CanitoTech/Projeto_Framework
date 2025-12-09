const { PrismaClient } = require('./generated/prisma');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// criar usuario
const criarUsuario = async (usuario) => {
  try {
    return await prisma.usuario.create({
      data: {
        nome: usuario.nome,
        email: usuario.email,
        senha: usuario.senha
      }
    });
  } catch (error) {
    throw new Error(`Erro ao cadastrar usuario: ${error.message}`);
  }
};

// buscar usuario por email
const buscarUsuarioPorEmail = async (email) => {
  try {
    return await prisma.usuario.findUnique({
      where: {
        email: email
      }
    });
  } catch (error) {
    throw new Error(`Erro ao buscar usuario por email: ${error.message}`);
  }
};

// buscar usuario por id
const buscarUsuarioPorId = async (id) => {
  try {
    return await prisma.usuario.findUnique({
      where: {
        id: parseInt(id)
      }
    });
  } catch (error) {
    throw new Error(`Erro ao buscar usuario: ${error.message}`);
  }
};

// atualizar senha do usuario
const atualizarSenha = async (email, novaSenha) => {
  try {
    return await prisma.usuario.update({
      where: { email: email },
      data: { senha: novaSenha }
    });
  } catch (error) {
    throw new Error(`Erro ao atualizar senha: ${error.message}`);
  }
};

module.exports = {
    criarUsuario,
    buscarUsuarioPorEmail,
    buscarUsuarioPorId,
    atualizarSenha,
};
    
