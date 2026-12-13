
const createCrudController = require('./crud.controller');

module.exports = createCrudController('barbeiros', [
    'nome',
    'telefone',
    'ativo'
]);
