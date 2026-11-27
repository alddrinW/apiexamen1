require('dotenv').config();
const express = require('express');
const cors = require('cors');
const estudiantesRouter = require('./routes/estudiantes');
const { pool, waitForDatabase } = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal / estado de salud
app.get('/', async (req, res) => {
  try {
    // Probar conexión a la base de datos
    await pool.query('SELECT 1');
    res.json({
      status: 'online',
      message: 'API CRUD de Estudiantes funcionando correctamente',
      database: 'Conectada exitosamente',
      version: '1.0.0'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'API activa pero hubo un error de conexión con la base de datos MySQL',
      error: error.message
    });
  }
});

// Rutas del CRUD
app.use('/api/estudiantes', estudiantesRouter);

// Iniciar servidor tras asegurar conexión con retry
async function startServer() {
  try {
    await waitForDatabase(15, 3000);
  } catch (err) {
    console.warn('⚠️ La base de datos aún no responde, el servidor iniciará y reintentará en cada solicitud.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`===============================================`);
    console.log(`🚀 Servidor Express escuchando en puerto ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`📚 Endpoints CRUD: http://localhost:${PORT}/api/estudiantes`);
    console.log(`===============================================`);
  });
}

startServer();
