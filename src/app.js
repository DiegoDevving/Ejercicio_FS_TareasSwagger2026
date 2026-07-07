const express = require('express');
const cors = require('cors');
const pool = require('./config/db');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta GET /api/health (Verifica estado de la API y de la DB)
app.get('/api/health', async (req, res) => {
  try {
    // Hacemos una consulta rápida para verificar la conexión a MySQL
    await pool.query('SELECT 1');
    
    res.status(200).json({
      status: 'OK',
      message: 'Servidor funcionando y conectado a la base de datos correctamente.'
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      message: 'El servidor responde, pero no se pudo conectar a la base de datos.',
      error: error.message
    });
  }
});

module.exports = app;