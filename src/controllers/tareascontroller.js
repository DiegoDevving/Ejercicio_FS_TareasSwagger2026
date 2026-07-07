const pool = require('../config/db');

// 1. GET /api/tareas
const getTareas = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM tareas');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las tareas', error: error.message });
  }
};

// 2. GET /api/tareas/:id
const getTareaById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM tareas WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: `Tarea con ID ${id} no encontrada` });
    }
    res.status(200).json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener la tarea', error: error.message });
  }
};

// 3. POST /api/tareas
const createTarea = async (req, res) => {
  const { titulo, descripcion, estado, fecha_limite } = req.body;

  // Validación obligatoria de título
  if (!titulo || titulo.trim() === '') {
    return res.status(400).json({ message: 'El título es obligatorio.' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO tareas (titulo, descripcion, estado, fecha_limite) VALUES (?, ?, ?, ?)',
      [titulo, descripcion, estado || 'pendiente', fecha_limite]
    );

    res.status(201).json({
      id: result.insertId,
      titulo,
      descripcion,
      estado: estado || 'pendiente',
      fecha_limite
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la tarea', error: error.message });
  }
};

// 4. PUT /api/tareas/:id
const updateTarea = async (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion, estado, fecha_limite } = req.body;

  if (!titulo || titulo.trim() === '') {
    return res.status(400).json({ message: 'El título es obligatorio para actualizar.' });
  }

  try {
    const [result] = await pool.query(
      'UPDATE tareas SET titulo = ?, descripcion = ?, estado = ?, fecha_limite = ? WHERE id = ?',
      [titulo, descripcion, estado, fecha_limite, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: `Tarea con ID ${id} no encontrada` });
    }

    res.status(200).json({ id, titulo, descripcion, estado, fecha_limite });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la tarea', error: error.message });
  }
};

// 5. PATCH /api/tareas/:id/estado
const updateEstadoTarea = async (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  const estadosValidos = ['pendiente', 'en_progreso', 'completada'];
  if (!estado || !estadosValidos.includes(estado)) {
    return res.status(400).json({ message: 'Estado inválido. Debe ser: pendiente, en_progreso o completada.' });
  }

  try {
    const [result] = await pool.query('UPDATE tareas SET estado = ? WHERE id = ?', [estado, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: `Tarea con ID ${id} no encontrada` });
    }

    res.status(200).json({ id, estado, message: 'Estado actualizado correctamente.' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el estado', error: error.message });
  }
};

// 6. DELETE /api/tareas/:id
const deleteTarea = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM tareas WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: `Tarea con ID ${id} no encontrada` });
    }

    // Código 204: Éxito pero No Content (sin cuerpo en la respuesta)
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la tarea', error: error.message });
  }
};

module.exports = {
  getTareas,
  getTareaById,
  createTarea,
  updateTarea,
  updateEstadoTarea,
  deleteTarea
};