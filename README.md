# API CRUD de Estudiantes con Node.js, Express, MySQL y Docker

API REST contenerizada lista para despliegue en **Azure App Service (Web App for Containers / Docker Compose)**.

---

## 📁 Archivos de Contenedores

- **`Dockerfile`**: Construye la imagen ligera (`node:20-alpine`) de la API Express.
- **`.dockerignore`**: Excluye `node_modules`, `.env`, logs y documentación al empaquetar la imagen.
- **`docker-compose.yml`**: Configuración optimizada para **Azure App Service**:
  - **Sin instrucción `build`** (Azure no admite `build` en Compose).
  - Utiliza `image: tuusuario/apiexamen:latest`.
  - Inyecta variables de entorno requeridas.
- **`docker-compose.local.yml`**: Configuración para probar todo localmente con `build: .`.

---

## 🔄 Lógica de Reintentos (Azure Compatibility)

Azure App Service **ignora la instrucción `depends_on`** de Docker Compose. Para evitar fallos en el arranque, la API implementa un mecanismo de reintento en [src/config/db.js](file:///home/alddrinW/Documentos/Universidad/Programacion%20en%20la%20Nube/apiazure/src/config/db.js):
- Reintenta conectarse hasta 15 veces (cada 3 segundos).
- Una vez conectada, crea automáticamente la tabla `estudiantes` si aún no existe.

---

## 🛠️ Paso a Paso: Construcción y Despliegue en Azure

### 1. Construir la imagen localmente
Reemplaza `tuusuario` por tu cuenta de Docker Hub (o tu Azure Container Registry):
```bash
docker build -t tuusuario/apiexamen:latest .
```

### 2. Iniciar sesión y subir la imagen al registro
```bash
docker login
docker push tuusuario/apiexamen:latest
```

### 3. Ajustar el archivo `docker-compose.yml`
En [docker-compose.yml](file:///home/alddrinW/Documentos/Universidad/Programacion%20en%20la%20Nube/apiazure/docker-compose.yml), reemplaza `tuusuario/apiexamen:latest` por el tag exacto de la imagen que acabas de subir.

### 4. Configurar en Azure App Service
1. Crea un **App Service (Linux)** seleccionando:
   - **Publicar**: Contenedor de Docker (*Docker Container*).
   - **Sistema operativo**: Linux.
2. En la pestaña **Docker**:
   - **Opciones**: Docker Compose.
   - **Origen de la imagen**: Docker Hub (o ACR si usas registro privado).
   - Sube o pega el contenido de [docker-compose.yml](file:///home/alddrinW/Documentos/Universidad/Programacion%20en%20la%20Nube/apiazure/docker-compose.yml).
3. En el menú de tu Web App en Azure, ve a **Configuración** > **Variables de entorno** (Application Settings):
   | Variable | Valor Recomendado |
   |---|---|
   | `DB_HOST` | `db` *(nombre del servicio en compose)* |
   | `DB_PORT` | `3306` |
   | `DB_USER` | `appuser` |
   | `DB_PASSWORD` | *(Tu contraseña segura)* |
   | `DB_NAME` | `estudiantes_db` |
   | `WEBSITES_PORT` | `3000` *(puerto donde escucha Express)* |

---

## 💻 Prueba Local Rápida (Opcional)

Si quieres probar todo en tu computadora con Docker antes de subir a Azure:
```bash
docker compose -f docker-compose.local.yml up --build
```
La API estará accesible en `http://localhost:3000`.

---

## 📖 Documentación de Endpoints

URL Base: `http://localhost:3000/api/estudiantes` (o `https://tu-app.azurewebsites.net/api/estudiantes`)

### 1. Healthcheck / Estado de Conexión
- **Método**: `GET`
- **URL**: `/`
- **Respuesta (200 OK)**:
  ```json
  {
    "status": "online",
    "message": "API CRUD de Estudiantes funcionando correctamente",
    "database": "Conectada exitosamente",
    "version": "1.0.0"
  }
  ```

### 2. Consultar Todos los Estudiantes
- **Método**: `GET`
- **URL**: `/api/estudiantes`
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
        "edad": 21
      }
    ]
  }
  ```

### 3. Consultar Estudiante por ID
- **Método**: `GET`
- **URL**: `/api/estudiantes/:id`

### 4. Añadir Estudiante
- **Método**: `POST`
- **URL**: `/api/estudiantes`
- **Headers**: `Content-Type: application/json`
- **Body**:
  ```json
  {
    "nombre": "Laura",
    "apellido": "Pérez",
    "email": "laura.perez@ejemplo.com",
    "carrera": "Telecomunicaciones",
    "edad": 20
  }
  ```

### 5. Editar Estudiante
- **Método**: `PUT`
- **URL**: `/api/estudiantes/:id`
- **Headers**: `Content-Type: application/json`
- **Body**:
  ```json
  {
    "nombre": "Laura María",
    "apellido": "Pérez Gómez",
    "email": "laura.perez@ejemplo.com",
    "carrera": "Telecomunicaciones y Redes",
    "edad": 21
  }
  ```

### 6. Eliminar Estudiante
- **Método**: `DELETE`
- **URL**: `/api/estudiantes/:id`
