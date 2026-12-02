require('dotenv').config();
const express = require('express');
const cors = require('cors');
const estudiantesRouter = require('./routes/estudiantes');
const { pool, waitForDatabase } = require('./config/db');

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal / estado de salud
// Responde 200 OK inmediatamente para que Azure App Service no reinicie el contenedor mientras MySQL inicia
app.get('/', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({
      status: 'online',
      message: 'API CRUD de Estudiantes funcionando correctamente',
      database: 'Conectada exitosamente',
      version: '1.0.0'
    });
  } catch (error) {
    res.status(200).json({
      status: 'starting',
      message: 'API activa, esperando a que MySQL termine de inicializar',
      database: error.message,
      version: '1.0.0'
    });
  }
});

// Rutas del CRUD
app.use('/api/estudiantes', estudiantesRouter);

// Iniciar servidor inmediatamente para responder al healthcheck de Azure
app.listen(PORT, '0.0.0.0', () => {
  console.log(`===============================================`);
  console.log(`🚀 Servidor Express escuchando en puerto ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`📚 Endpoints CRUD: http://localhost:${PORT}/api/estudiantes`);
  console.log(`===============================================`);

  // Conectar e inicializar la tabla en segundo plano (hasta 60 intentos x 5s = 5 min)
  waitForDatabase(60, 5000).catch((err) => {
    console.error('❌ Error fatal conectando a MySQL:', err.message);
  });
});
