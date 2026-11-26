const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// 1. Obtener todos los estudiantes (Consultar todos)
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM estudiantes ORDER BY id DESC');
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error al consultar estudiantes:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

// 2. Obtener un estudiante por ID (Consultar por id)
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM estudiantes WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Estudiante con ID ${id} no encontrado`
      });
    }
    res.json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error('Error al obtener estudiante:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

// 3. Crear / Añadir un nuevo estudiante
router.post('/', async (req, res) => {
  const { nombre, apellido, email, carrera, edad } = req.body;

  if (!nombre || !apellido || !email || !carrera) {
    return res.status(400).json({
      success: false,
      message: 'Los campos nombre, apellido, email y carrera son obligatorios'
    });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO estudiantes (nombre, apellido, email, carrera, edad) VALUES (?, ?, ?, ?, ?)',
      [nombre, apellido, email, carrera, edad || null]
    );

    res.status(201).json({
      success: true,
      message: 'Estudiante creado exitosamente',
      data: {
        id: result.insertId,
        nombre,
        apellido,
        email,
        carrera,
        edad: edad || null
      }
    });
  } catch (error) {
    console.error('Error al crear estudiante:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'El correo electrónico ya se encuentra registrado'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error al registrar estudiante',
      error: error.message
    });
  }
});

// 4. Editar / Actualizar un estudiante por ID
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, email, carrera, edad } = req.body;

  if (!nombre || !apellido || !email || !carrera) {
    return res.status(400).json({
      success: false,
      message: 'Los campos nombre, apellido, email y carrera son requeridos'
    });
  }

  try {
    const [result] = await pool.query(
      'UPDATE estudiantes SET nombre = ?, apellido = ?, email = ?, carrera = ?, edad = ? WHERE id = ?',
      [nombre, apellido, email, carrera, edad || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: `Estudiante con ID ${id} no encontrado`
      });
    }

    res.json({
      success: true,
      message: 'Estudiante actualizado exitosamente',
      data: {
        id: Number(id),
        nombre,
        apellido,
        email,
        carrera,
        edad: edad || null
      }
    });
  } catch (error) {
    console.error('Error al actualizar estudiante:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'El correo electrónico ya pertenece a otro estudiante'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error al actualizar estudiante',
      error: error.message
    });
  }
});

// 5. Eliminar un estudiante por ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM estudiantes WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: `Estudiante con ID ${id} no encontrado`
      });
    }

    res.json({
      success: true,
      message: `Estudiante con ID ${id} eliminado correctamente`
    });
  } catch (error) {
    console.error('Error al eliminar estudiante:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar estudiante',
      error: error.message
    });
  }
});

module.exports = router;
