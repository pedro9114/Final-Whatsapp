# WhatsApp Web Clone — Frontend (TP Final Full Stack)

Aplicación web full stack desarrollada con **React**, **Vite** y **React Router** que replica la experiencia de WhatsApp Web conectada en tiempo real a una API RESTful en Node.js/Express y MongoDB.

## Despliegue en Producción

* **Frontend (Web):** `https://final-whatsapp.vercel.app`
* **Backend (API):** `https://backend-whatsapp-gamma.vercel.app`

---

## Funcionalidades Principales

* **Autenticación y Seguridad:** Registro de usuarios con verificación por correo electrónico, inicio de sesión con JSON Web Tokens (`JWT`) y rutas protegidas.
* **Agenda de Contactos:** Listado de contactos vinculados, búsqueda en tiempo real, agregado de nuevos contactos por email y eliminación de contactos.
* **Mensajería Directa (1 a 1):** Envío, recepción y eliminación de mensajes directos con actualización automática.
* **Salas Grupales y Roles:** Creación de grupos, mensajería grupal, visualización/edición de información del grupo y gestión de miembros con roles (`owner`, `admin`, `user`).
* **Interfaz Responsiva y Temas:** Diseño adaptable desde dispositivos móviles (`320px`) hasta pantallas de escritorio (`2000px`), con soporte para tema oscuro y claro.

---

## Tecnologías Utilizadas

* **React 19** + **Vite**
* **React Router** (navegación dinámica y rutas protegidas)
* **Context API** (gestión del estado global de chats, grupos y tema)
* **CSS3** (diseño responsivo)

---

## Instalación y Ejecución Local

1. **Clonar el repositorio e instalar dependencias:**

       npm install

2. **Configurar variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto con la URL del servidor backend:

       VITE_API_URL=https://backend-whatsapp-gamma.vercel.app

3. **Iniciar el entorno de desarrollo:**

       npm run dev

---

## Autor

**Pedro Nicolás Chini**