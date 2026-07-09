const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express'); // <-- Importar Swagger UI
const swaggerSpecs = require('./config/swagger'); // <-- Importar Specs
const pool = require('./config/db');
const tareasRoutes = require('./routes/tareasRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 🚀 Montar la interfaz gráfica de Swagger en /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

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
app.use('/api/tareas', tareasRoutes);

module.exports = app;