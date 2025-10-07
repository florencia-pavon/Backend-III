# 🚀 **Mocks y Generación de Datos Masiva**  
Proyecto enfocado en **Testing y Rendimiento**, implementando **router de Mocking**, **encriptación** y un **endpoint de inserción masiva en MongoDB** para simular entornos de producción.

---

## 🧩 **Qué puede hacer**
- 🧪 **Generar Mocks:** Devuelve **50 usuarios** con contraseña encriptada (**coder123**) y roles (**user/admin**).  
- 💾 **Inserción Masiva:** El endpoint **POST /generateData** recibe parámetros numéricos e inserta la cantidad exacta de **usuarios y mascotas** en la base de datos.  
- ✅ **Comprobación:** Se verifica la **persistencia de los datos insertados** a través de endpoints **GET** dedicados.  
- 🔄 **Migración:** El endpoint **/mockingpets** (del desafío anterior) fue **migrado y reestructurado** dentro del nuevo router.

---

## 🔧 **Tecnologías utilizadas**
- ⚙️ **Node.js**  
- 🚀 **Express (Router Modular)**  
- 🗄️ **MongoDB Atlas + Mongoose**  
- 🧪 **@faker-js/faker** (para generación de datos simulados)  
- 🔐 **bcryptjs** (para encriptación de *coder123*)  
- 🔑 **Dotenv** (manejo de variables de entorno)  
- 📄 **Patrón MVC simple** (*Models, Routes, Utils*)

---

## ✨ **Autora**
Proyecto realizado por **Florencia Pavón**  
Desarrollado como parte del **curso de Backend III en CoderHouse** 💻📚

---

## 🚦 **Endpoints Clave para Testing**
- **GET /api/mocks/mockingusers:** Prueba de módulo de mocking (50 usuarios).  
- **POST /api/mocks/generateData:** `{"users": 10, "pets": 5}`.  
- **GET /api/users** y **GET /api/pets:** Prueba de lectura/persistencia de datos.  

---
