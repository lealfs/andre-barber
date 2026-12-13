const router = require('./crud.routes');
const controller = require('../controllers/lancamentos.controller');

module.exports = router(controller);