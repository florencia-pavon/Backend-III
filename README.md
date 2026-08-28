# 💻 Backend III - Coderhouse

Repositorio principal que reúne las entregas y desarrollos prácticos del curso **Backend III en Coderhouse**, realizados por **Florencia Pavón**.

El contenido se divide en dos módulos clave: el desarrollo de herramientas para testing de rendimiento y simulación de datos masivos, y una API REST completa con arquitectura por capas, documentación interactiva y despliegue en contenedores Docker.

---

## 🗂️ Estructura del Repositorio

| Carpeta | Proyecto / Entrega | Descripción | Tecnologías Clave |
| :--- | :--- | :--- | :--- |
| [📁 `Entrega N1`](./Entrega%20N1) | **Mocks y Generación de Datos Masiva** | Router de mocking, encriptación y endpoints de inserción masiva en MongoDB para simulación de entornos de producción. | Node.js, Express, MongoDB Atlas, Faker.js, bcryptjs |
| [📁 `Entrega Final`](./Entrega%20Final) | **Proyecto Final: Adoptme API** | API REST completa de adopción de mascotas con patrón Repository/DAO/DTO, testing funcional, Swagger y Dockerización. | Node.js, Express, MongoDB, Mocha/Chai/Supertest, Docker, Swagger |

---

## 🚀 Módulos del Repositorio

### 🧪 [Entrega N1: Mocks y Generación de Datos Masiva](./Entrega%20N1)

Proyecto enfocado en **Testing y Rendimiento** para la simulación y prueba de entornos de producción:

- **Generación de Mocks:** Endpoint para obtener 50 usuarios simulados con roles (`user`/`admin`) y contraseñas encriptadas con `bcryptjs` (`coder123`).
- **Inserción Masiva:** `POST /api/mocks/generateData` para persistir simultáneamente usuarios y mascotas en MongoDB según los parámetros recibidos.
- **Persistencia y Migración:** Verificación de lectura de datos mediante endpoints `GET` e integración del módulo `mockingpets`.

> 👉 *Para más detalles y guía de ejecución, consultá el [README de Entrega N1](./Entrega%20N1).*

---

### 🐾 [Entrega Final: Adoptme API](./Entrega%20Final)

API REST robusta diseñada para la plataforma de adopción de mascotas **Adoptme**, aplicando buenas prácticas de arquitectura y DevOps:

- **Arquitectura Limpia:** Implementación de Repository Pattern, DAO y DTO para una separación clara de responsabilidades.
- **Documentación con Swagger:** Módulos de Usuarios, Mascotas, Adopciones y Sesiones documentados de forma interactiva en `/api-docs`.
- **Testing Automatizado:** Suite de pruebas funcionales e integrales con **Mocha**, **Chai** y **Supertest**.
- **Docker & DockerHub:** Imagen oficial construida y disponible públicamente en DockerHub: [`florenciapavon/adoptme-backend`](https://hub.docker.com/r/florenciapavon/adoptme-backend).

> 👉 *Para guías de despliegue Docker, variables de entorno y ejemplos de endpoints, consultá el [README de Entrega Final](./Entrega%20Final).*

---

## 🛠️ Tecnologías Utilizadas

- **Entorno y Framework:** Node.js, Express
- **Bases de Datos & ODM:** MongoDB Atlas, Mongoose
- **Testing & Mocking:** Mocha, Chai, Supertest, `@faker-js/faker`
- **Seguridad & Auth:** JWT, bcryptjs, Cookies
- **DevOps & Documentación:** Docker, DockerHub, Swagger UI
