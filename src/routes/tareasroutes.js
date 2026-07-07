const express = require('express');
const router = express.Router();
const tareasController = require('../controllers/tareasController');

// Definición de los 6 endpoints
router.get('/', tareasController.getTareas);
router.get('/:id', tareasController.getTareaById);
router.post('/', tareasController.createTarea);
router.put('/:id', tareasController.updateTarea);
router.patch('/:id/estado', tareasController.updateEstadoTarea);
router.delete('/:id', tareasController.deleteTarea);

module.exports = router;