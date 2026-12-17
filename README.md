# 🤠 Invitación Digital VIP — XV Años Jesús Tadeo

Invitación web interactiva con temática **Vaquera / Viejo Oeste**, diseñada para los XV años de Jesús Tadeo (23 de enero de 2027, Gómez Palacio, Durango). Incluye confirmación de asistencia (RSVP) conectada a **Firebase Firestore**, pases personalizados por enlace, envío a WhatsApp y panel de administración.

## ✨ Características principales

- **Pantalla de bienvenida interactiva** con música de fondo (`zapateado.mp3`) y control flotante para activar/pausar el audio.
- **Cuenta regresiva en tiempo real** hacia la fecha del evento.
- **Póster estilo *Wanted*** e información completa del evento (fecha, hora, código de vestimenta, itinerario y mesa de regalos).
- **Ubicación integrada** con mapa embebido de Google Maps y botón directo para abrir la ruta en GPS.
- **Pases personalizados por URL:** Al enviar el enlace con parámetros, la invitación bloquea el nombre y muestra el boleto con los pases asignados.
  ```text
  [https://tu-sitio.com/?invitado=Familia_Perez_Lopez&pases=3](https://tu-sitio.com/?invitado=Familia_Perez_Lopez&pases=3)
