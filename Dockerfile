# Usar imagen ligera oficial de Node.js LTS
FROM node:20-alpine

# Definir directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar solo dependencias de producción para mantener la imagen ligera
RUN npm ci --only=production || npm install --production

# Copiar el código fuente y archivos necesarios
COPY src/ ./src/
COPY schema.sql ./

# Exponer el puerto 8080 (puerto estándar para Azure App Service)
EXPOSE 8080

# Variable de entorno para producción
ENV NODE_ENV=production

# Comando para iniciar la aplicación
CMD ["npm", "start"]
