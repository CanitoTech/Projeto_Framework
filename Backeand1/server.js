const express = require('express');
const cors = require('cors');
require('dotenv').config();

const usuarioRoutes = require('./usuario.routes');


const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors({
  origin: function (origin, callback) {
    // Permite qualquer origem localhost ou 127.0.0.1 em qualquer porta
    if (!origin || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Não permitido pelo CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Rotas
app.use('/api', usuarioRoutes);


// Rota de teste
app.get('/', (req, res) => {
  res.json({ message: 'Backend está funcionando!' });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📡 Acesse: http://localhost:${PORT}`);
  console.log(`🌐 CORS habilitado para QUALQUER porta localhost`);
});
