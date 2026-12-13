const router = require('./crud.routes');
const controller = require('../controllers/usuarios.controller');

module.exports = router(controller);