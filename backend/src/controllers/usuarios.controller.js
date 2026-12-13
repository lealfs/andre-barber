
const createCrudController = require('./crud.controller');
const db = require('../config/database');
const bcrypt = require('bcrypt');

const usuariosController = createCrudController('usuarios', [
    'nome',
    'email',
    'senha_hash',
    'telefone',
    'tipo'
]);

usuariosController.listar = async (req, res) => {
    try {
        const [usuarios] = await db.query(
            `SELECT id, nome, email, telefone, tipo, criado_em
             FROM usuarios`
        );

        res.json(usuarios);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

usuariosController.buscarPorId = async (req, res) => {
    try {
        const [usuarios] = await db.execute(
            `SELECT id, nome, email, telefone, tipo, criado_em
             FROM usuarios WHERE id = ?`,
            [req.params.id]
        );

        if (!usuarios.length) {
            return res.status(404).json({
                erro: 'Usuário não encontrado.'
            });
        }

        res.json(usuarios[0]);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

usuariosController.criar = async (req, res) => {
    try {
        const { nome, email, senha, telefone, tipo } = req.body;

        if (!nome || !email || !senha || !telefone) {
            return res.status(400).json({
                erro: 'Preencha todos os campos obrigatórios.'
            });
        }

        if (senha.length < 8) {
            return res.status(400).json({
                erro: 'A senha deve ter pelo menos 8 caracteres.'
            });
        }

        const senha_hash = await bcrypt.hash(senha, 12);

        const [resultado] = await db.execute(
            `INSERT INTO usuarios
            (nome, email, senha_hash, telefone, tipo)
            VALUES (?, ?, ?, ?, ?)`,
            [nome, email, senha_hash, telefone, tipo || 'cliente']
        );

        res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso!',
            id: resultado.insertId
        });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
};

module.exports = usuariosController;
