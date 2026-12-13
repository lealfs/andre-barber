const router = require('./crud.routes');
const controller = require('../controllers/agendamentos.controller');

module.exports = router(controller);