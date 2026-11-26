const mysql = require('mysql2/promise');
require('dotenv').config();

// Pool de conexiones para MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'estudiantes_db',
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Función de inicialización con reintentos (Retry Pattern)
// Fundamental para Azure App Service donde depends_on es ignorado
async function waitForDatabase(retries = 15, delayMs = 3000) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`[DB] Intentando conectar a MySQL en ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 3306} (Intento ${attempt}/${retries})...`);
      const connection = await pool.getConnection();
      console.log('✅ [DB] Conexión establecida exitosamente con MySQL');

      // Crear tabla automáticamente si no existe por si MySQL inicia desde cero
      await connection.query(`
        CREATE TABLE IF NOT EXISTS estudiantes (
          id INT AUTO_INCREMENT PRIMARY KEY,
          nombre VARCHAR(100) NOT NULL,
          apellido VARCHAR(100) NOT NULL,
          email VARCHAR(150) NOT NULL UNIQUE,
          carrera VARCHAR(100) NOT NULL,
          edad INT,
          creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        );
      `);
      console.log('✅ [DB] Tabla "estudiantes" verificada/creada correctamente');

      connection.release();
      return true;
    } catch (error) {
      console.warn(`⚠️ [DB] Falló intento ${attempt}/${retries}: ${error.message}`);
      if (attempt < retries) {
        console.log(`⏳ [DB] Esperando ${delayMs / 1000}s antes de reintentar...`);
        await new Promise((res) => setTimeout(res, delayMs));
      } else {
        console.error('❌ [DB] No se pudo conectar a la base de datos tras agotar los reintentos.');
        throw error;
      }
    }
  }
}

module.exports = {
  pool,
  waitForDatabase
};
