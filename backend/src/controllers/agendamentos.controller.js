
const createCrudController = require('./crud.controller');

module.exports = createCrudController('agendamentos', [
    'usuario_id',
    'barbeiro_id',
    'servico_id',
    'data_agendamento',
    'hora_agendamento',
    'valor_servico',
    'duracao_minutos',
    'status'
]);
