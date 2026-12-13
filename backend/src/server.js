
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();


const path = require('path');
require('dotenv').config({
    path: path.resolve(__dirname, '../.env')
});

// Configurações
app.use(cors());
app.use(express.json());

// Conexão com o banco
const db = require('./config/database');

// Rotas
const usuariosRoutes = require('./routes/usuarios.routes');
const barbeirosRoutes = require('./routes/barbeiros.routes');
const servicosRoutes = require('./routes/servicos.routes');
const agendamentosRoutes = require('./routes/agendamentos.routes');
const lancamentosRoutes = require('./routes/lancamentos.routes');

// Rota principal
app.get('/', (req, res) => {
    res.json({
        message: 'Andre Barber API funcionando!'
    });
});

// Rotas da API
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/barbeiros', barbeirosRoutes);
app.use('/api/servicos', servicosRoutes);
app.use('/api/agendamentos', agendamentosRoutes);
app.use('/api/lancamentos', lancamentosRoutes);

// Teste de conexão com MySQL
app.get('/api/teste-banco', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT DATABASE() AS banco');

        res.json({
            mensagem: 'MySQL conectado com sucesso!',
            banco: rows[0].banco
        });
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao conectar com MySQL.',
            erro: error.message
        });
    }
});

// Inicialização do servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Andre Barber API rodando na porta ${PORT}`);
});
