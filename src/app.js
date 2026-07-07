const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
const tareasRoutes = require('./routes/tareasroutes'); // <-- Importar rutas

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de salud existente
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'OK', message: 'Servidor y DB en línea.' });
  } catch (error) {
    res.status(500).json({ status: 'ERROR', error: error.message });
  }
});

// Vinculación de las rutas del CRUD
app.use('/api/tareas', tareasRoutes); // <-- Registrar rutas

module.exports = app;