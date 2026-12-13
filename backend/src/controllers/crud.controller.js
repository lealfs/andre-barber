
const db = require('../config/database');

function createCrudController(table, allowedFields) {
    const camposConsulta = table === 'usuarios'
        ? 'id, nome, email, telefone, tipo, criado_em'
        : '*';

    return {
        listar: async (req, res) => {
            try {
                const [rows] = await db.query(
                    `SELECT ${camposConsulta} FROM ${table}`
                );

                res.json(rows);
            } catch (error) {
                res.status(500).json({ erro: error.message });
            }
        },

        buscarPorId: async (req, res) => {
            try {
                const [rows] = await db.execute(
                    `SELECT ${camposConsulta} FROM ${table} WHERE id = ?`,
                    [req.params.id]
                );

                if (!rows.length) {
                    return res.status(404).json({
                        erro: 'Registro não encontrado.'
                    });
                }

                res.json(rows[0]);
            } catch (error) {
                res.status(500).json({ erro: error.message });
            }
        },

        criar: async (req, res) => {
            try {
                const fields = allowedFields.filter(
                    field => req.body[field] !== undefined
                );

                if (!fields.length) {
                    return res.status(400).json({
                        erro: 'Nenhum dado informado.'
                    });
                }

                const values = fields.map(field => req.body[field]);
                const columns = fields.join(', ');
                const placeholders = fields.map(() => '?').join(', ');

                const [result] = await db.execute(
                    `INSERT INTO ${table} (${columns}) VALUES (${placeholders})`,
                    values
                );

                res.status(201).json({
                    mensagem: 'Cadastro realizado com sucesso!',
                    id: result.insertId
                });
            } catch (error) {
                res.status(500).json({ erro: error.message });
            }
        },

        atualizar: async (req, res) => {
            try {
                const fields = allowedFields.filter(
                    field => req.body[field] !== undefined
                );

                if (!fields.length) {
                    return res.status(400).json({
                        erro: 'Nenhum dado informado.'
                    });
                }

                const values = fields.map(field => req.body[field]);
                const updates = fields.map(field => `${field} = ?`).join(', ');

                const [result] = await db.execute(
                    `UPDATE ${table} SET ${updates} WHERE id = ?`,
                    [...values, req.params.id]
                );

                if (!result.affectedRows) {
                    return res.status(404).json({
                        erro: 'Registro não encontrado.'
                    });
                }

                res.json({ mensagem: 'Atualizado com sucesso!' });
            } catch (error) {
                res.status(500).json({ erro: error.message });
            }
        },

        excluir: async (req, res) => {
            try {
                const [result] = await db.execute(
                    `DELETE FROM ${table} WHERE id = ?`,
                    [req.params.id]
                );

                if (!result.affectedRows) {
                    return res.status(404).json({
                        erro: 'Registro não encontrado.'
                    });
                }

                res.json({ mensagem: 'Excluído com sucesso!' });
            } catch (error) {
                res.status(500).json({ erro: error.message });
            }
        }
    };
}

module.exports = createCrudController;
