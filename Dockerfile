FROM node:20-alpine

# Directorio de trabajo en el contenedor
WORKDIR /usr/src/app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del código
COPY . .

# Exponer el puerto (por defecto Express suele usar 3000 o el que esté en el .env)
EXPOSE 3000

# Comando para iniciar la aplicación
CMD ["node", "server-db-mongo.js"]
