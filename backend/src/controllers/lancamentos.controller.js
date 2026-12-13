
const createCrudController = require('./crud.controller');

module.exports = createCrudController('lancamentos', [
    'tipo',
    'descricao',
    'valor',
    'data_lancamento',
    'agendamento_id'
]);
