# API CRUD de Estudiantes con Node.js, Express y MySQL

API REST para la gestión de estudiantes desarrollada con Node.js, Express y MySQL.

---

## 🚀 Requisitos Previos

1. **Node.js** (v16 o superior).
2. Servidor **MySQL** corriendo en tu máquina (localmente o en Docker).

---

## ⚙️ Configuración

1. **Variables de Entorno (`.env`)**:
   Revisa y ajusta las credenciales en el archivo `.env`:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=tu_contraseña_mysql
   DB_NAME=escuela_db
   DB_PORT=3306
   ```

2. **Crear la Base de Datos**:
   Ejecuta el script SQL incluido (`schema.sql`) en tu cliente MySQL favorito (Workbench, DBeaver, phpMyAdmin o terminal):
   ```bash
   mysql -u root -p < schema.sql
   ```

---

## 🏃‍♂️ Ejecución

Para iniciar la API en modo normal:
```bash
npm start
```

Para iniciar en modo desarrollo (recarga automática con Node 18+):
```bash
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

---

## 📖 Documentación de Endpoints

URL Base: `http://localhost:3000/api/estudiantes`

### 1. Estado / Verificación de Conexión
- **Método**: `GET`
- **URL**: `http://localhost:3000/`
- **Descripción**: Comprueba que la API esté activa y la conexión a MySQL esté funcionando.
- **Respuesta Exitosa (200 OK)**:
  ```json
  {
    "status": "online",
    "message": "API CRUD de Estudiantes funcionando correctamente",
    "database": "Conectada exitosamente",
    "version": "1.0.0"
  }
  ```

---

### 2. Consultar Todos los Estudiantes
- **Método**: `GET`
- **URL**: `/api/estudiantes`
- **Descripción**: Devuelve la lista completa de estudiantes ordenados por ID de forma descendente.
- **Respuesta (200 OK)**:
  ```json
  {
    "success": true,
    "data": [
      {
        "id": 1,
        "nombre": "Carlos",
        "apellido": "Mendoza",
        "email": "carlos.mendoza@ejemplo.com",
        "carrera": "Ingeniería de Software",
        "edad": 21,
        "creado_en": "2026-11-26T21:00:00.000Z",
        "actualizado_en": "2026-11-26T21:00:00.000Z"
      }
    ]
  }
  ```

---

### 3. Consultar Estudiante por ID
- **Método**: `GET`
- **URL**: `/api/estudiantes/:id`
- **Parámetro**: `id` (Número entero en la URL).
- **Ejemplo**: `GET http://localhost:3000/api/estudiantes/1`
- **Respuesta (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "nombre": "Carlos",
      "apellido": "Mendoza",
      "email": "carlos.mendoza@ejemplo.com",
      "carrera": "Ingeniería de Software",
      "edad": 21,
      "creado_en": "2026-11-26T21:00:00.000Z",
      "actualizado_en": "2026-11-26T21:00:00.000Z"
    }
  }
  ```
- **Error (404 Not Found)**:
  ```json
  {
    "success": false,
    "message": "Estudiante con ID 99 no encontrado"
  }
  ```

---

### 4. Añadir / Crear Estudiante
- **Método**: `POST`
- **URL**: `/api/estudiantes`
- **Headers**: `Content-Type: application/json`
- **Body (JSON)**:
  ```json
  {
    "nombre": "María",
    "apellido": "Fernández",
    "email": "maria.fernandez@ejemplo.com",
    "carrera": "Ciencia de Datos",
    "edad": 20
  }
  ```
- **Respuesta (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Estudiante creado exitosamente",
    "data": {
      "id": 2,
      "nombre": "María",
      "apellido": "Fernández",
      "email": "maria.fernandez@ejemplo.com",
      "carrera": "Ciencia de Datos",
      "edad": 20
    }
  }
  ```
- **Validaciones**:
  - `400 Bad Request`: Si falta `nombre`, `apellido`, `email` o `carrera`.
  - `409 Conflict`: Si el `email` ya está registrado en la base de datos.

---

### 5. Editar / Actualizar Estudiante
- **Método**: `PUT`
- **URL**: `/api/estudiantes/:id`
- **Headers**: `Content-Type: application/json`
- **Ejemplo**: `PUT http://localhost:3000/api/estudiantes/1`
- **Body (JSON)**:
  ```json
  {
    "nombre": "Carlos Alberto",
    "apellido": "Mendoza Rojas",
    "email": "carlos.mendoza@ejemplo.com",
    "carrera": "Ingeniería de Software",
    "edad": 22
  }
  ```
- **Respuesta (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Estudiante actualizado exitosamente",
    "data": {
      "id": 1,
      "nombre": "Carlos Alberto",
      "apellido": "Mendoza Rojas",
      "email": "carlos.mendoza@ejemplo.com",
      "carrera": "Ingeniería de Software",
      "edad": 22
    }
  }
  ```

---

### 6. Eliminar Estudiante
- **Método**: `DELETE`
- **URL**: `/api/estudiantes/:id`
- **Ejemplo**: `DELETE http://localhost:3000/api/estudiantes/1`
- **Respuesta (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Estudiante con ID 1 eliminado correctamente"
  }
  ```
- **Error (404 Not Found)**: Si el ID no existe en la base de datos.
# apiexamen1
