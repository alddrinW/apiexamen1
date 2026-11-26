CREATE DATABASE IF NOT EXISTS estudiantes_db;
USE estudiantes_db;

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

-- Datos iniciales de prueba (opcionales)
INSERT INTO estudiantes (nombre, apellido, email, carrera, edad) 
VALUES 
  ('Carlos', 'Mendoza', 'carlos.mendoza@ejemplo.com', 'Ingeniería de Software', 21),
  ('Ana', 'Gomez', 'ana.gomez@ejemplo.com', 'Sistemas Computacionales', 22)
ON DUPLICATE KEY UPDATE id=id;
