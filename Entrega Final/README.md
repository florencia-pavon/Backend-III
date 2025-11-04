# 🐾 Proyecto Final Backend: **Adoptme**

API REST desarrollada para una aplicación de adopción de mascotas llamada **Adoptme**, enfocada en la implementación de **testing**, **documentación de APIs con Swagger** y **despliegue en contenedores Docker**.
El proyecto aplica buenas prácticas de arquitectura, modularización y escalabilidad en entornos backend modernos.

---

## ⚙️ Tecnologías Principales

* **Framework:** Node.js, Express
* **Base de datos:** MongoDB con Mongoose
* **Arquitectura:** Repository Pattern, DAO (Data Access Object) y DTO (Data Transfer Object)
* **Autenticación:** JWT y `cookie-parser`
* **Documentación:** Swagger con `swagger-jsdoc` y `swagger-ui-express`
* **Testing:** Mocha, Chai y Supertest
* **Contenedores:** Docker

---

## 🚀 Instalación y Ejecución Local

1. Clonar el repositorio.
2. Instalar las dependencias:

   ```bash
   npm install
   ```
3. Crear un archivo `.env` en la raíz del proyecto.
4. Copiar el contenido del `.env.example` y completar los valores necesarios:

   ```env
   PORT=8080
   MONGO_URI=mongodb+srv://usuario:password@cluster.mongodb.net/adoptme_db?retryWrites=true&w=majority
   ```
5. Iniciar el servidor:

   ```bash
   npm start
   ```

La aplicación quedará disponible en:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## 🐳 Despliegue con Docker

La aplicación está dockerizada y disponible como imagen pública en DockerHub.

### Imagen en DockerHub

* **Repositorio:** `florenciapavon/adoptme-backend`
* **Enlace:** [https://hub.docker.com/r/florenciapavon/adoptme-backend](https://hub.docker.com/r/florenciapavon/adoptme-backend)

### Ejecución con DockerHub

1. Descargar la imagen:

   ```bash
   docker pull florenciapavon/adoptme-backend:1.0.0
   ```
2. Ejecutar el contenedor:

   ```bash
   docker run -p 8080:8080 -d --name adoptme-app florenciapavon/adoptme-backend:1.0.0
   ```

### Construcción Local

Si realizaste cambios en el código, podés generar tu propia imagen:

1. Asegurate de tener el archivo `.env` en la raíz del proyecto.
2. Construir la imagen:

   ```bash
   docker build -t adoptme-backend-local .
   ```
3. Ejecutar el contenedor:

   ```bash
   docker run -p 8080:8080 -d --name adoptme-app adoptme-backend-local
   ```

### Acceso a la Aplicación

* **Servidor:** `http://localhost:8080`
* **Documentación Swagger:** `http://localhost:8080/api-docs`

---

## 📚 Documentación API

La API está completamente documentada con Swagger, incluyendo los módulos de **Usuarios**, **Mascotas**, **Adopciones** y **Sesiones**.
Podés acceder a la documentación interactiva en:

👉 **[http://localhost:8080/api-docs](http://localhost:8080/api-docs)**

---

## 🧪 Testing

El proyecto incluye pruebas funcionales desarrolladas con **Mocha**, **Chai** y **Supertest**, que validan los endpoints del router de adopciones.
Se cubren escenarios de éxito y manejo de errores.

> ⚠️ Antes de ejecutar los tests, asegurate de usar una base de datos de prueba.
> Los tests eliminan el contenido de las colecciones `users`, `pets` y `adoptions`.

1. Configurá en tu `.env` una URI de base de datos exclusiva para testing.
2. Ejecutá los tests:

   ```bash
   npm test
   ```

---

## 📥 Ejemplo de Endpoint: Crear una Adopción

### **Request**

`POST /api/adoptions`

```json
{
  "owner": "6725c231f4f22d1a4098bb34",
  "pet": "6725c24cf4f22d1a4098bb38"
}
```

### **Response Exitosa (201 Created)**

```json
{
  "status": "success",
  "message": "Adopción registrada correctamente",
  "payload": {
    "_id": "6725c3c0f4f22d1a4098bb4d",
    "owner": {
      "_id": "6725c231f4f22d1a4098bb34",
      "first_name": "Lucía",
      "last_name": "Ramos",
      "email": "lucia.ramos@example.com"
    },
    "pet": {
      "_id": "6725c24cf4f22d1a4098bb38",
      "name": "Luna",
      "species": "Gato",
      "adopted": true
    },
    "createdAt": "2025-11-03T22:14:00.512Z"
  }
}
```

### **Errores Posibles**

**400 Bad Request** → Faltan campos obligatorios.
**404 Not Found** → No se encontró el usuario o la mascota.
**409 Conflict** → La mascota ya fue adoptada.

