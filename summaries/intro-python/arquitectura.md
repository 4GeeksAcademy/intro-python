# Resumen: Conceptos Clave en Desarrollo Full Stack

## 1. Arquitectura Cliente-Servidor

La arquitectura cliente-servidor es un modelo donde dos partes principales interactúan:
- **Cliente:** Es la aplicación que usa el usuario final (por ejemplo, un navegador web o una app móvil). Solicita información o servicios.
- **Servidor:** Es el sistema que responde a las solicitudes del cliente, procesando datos y enviando respuestas.

El cliente envía peticiones (requests) al servidor, y el servidor responde (responses) con los datos o acciones solicitadas. Esta separación permite escalabilidad y seguridad.

---

## 2. Tipos de Respuestas del Servidor: Content-Types

Cuando el servidor responde, indica el tipo de contenido que está enviando mediante el encabezado `Content-Type`. Algunos ejemplos comunes:
- `text/html`: Página web en HTML.
- `application/json`: Datos en formato JSON (muy usado en APIs).
- `text/plain`: Texto sin formato.
- `image/png`, `image/jpeg`: Imágenes.

El cliente usa este dato para saber cómo procesar la respuesta.

![alt text](image.gif)

---

## 3. Códigos de Respuesta del Servidor

El servidor también envía un código de estado que indica el resultado de la petición. Los más comunes son:
- **200 OK:** Todo salió bien.
- **201 Created:** Recurso creado exitosamente.
- **400 Bad Request:** Error en la solicitud del cliente.
- **401 Unauthorized:** No autorizado.
- **404 Not Found:** Recurso no encontrado.
- **500 Internal Server Error:** Error en el servidor.

Estos códigos ayudan a los desarrolladores y usuarios a entender qué ocurrió con la petición.

---

## 4. El Rol del Lenguaje Back-End

El back-end es la parte del servidor que procesa la lógica, gestiona la base de datos y responde a las peticiones del cliente. Los lenguajes más usados son:
- **JavaScript (Node.js)**
- **Python (flask o fastApi)**
- **Java (Spring Boot)**
- **PHP (lavarel)**

El back-end se encarga de:
- Validar datos.
- Autenticar usuarios.
- Procesar reglas de negocio.
- Interactuar con bases de datos.
- Generar respuestas para el cliente.

---
