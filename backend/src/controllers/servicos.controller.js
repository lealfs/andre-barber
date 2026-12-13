
const createCrudController = require('./crud.controller');

module.exports = createCrudController('servicos', [
    'nome',
    'descricao',
    'preco',
    'duracao_minutos',
    'ativo'
]);
