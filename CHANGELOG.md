# Changelog

## [1.0.1] - Documentación

### Agregado
- Carpeta `docs/` con el enunciado del ejercicio de la semana 1 y las guías de las sesiones 1 y 2.

## [1.0.0] - Semana 1

### Agregado
- Estructura del proyecto y configuración de JSON Server (GYM-1).
- Páginas base de login y panel (GYM-2).
- Capa de API con `config.js` y `api.js` (GYM-3).
- Listado de socios con estados de carga, vacío y error; inscripción y eliminación (GYM-4).
- Validaciones del socio, incluida la mayoría de edad (GYM-5).
- Validación de documento único (GYM-6).
- Alertas y confirmaciones con SweetAlert2 (GYM-7).
- Login del administrador (GYM-8).
- Guard de rutas, redirección inversa, expiración de sesión y cierre de sesión (GYM-9).

### Corregido
- El cálculo de la edad fallaba el día del cumpleaños por la zona horaria: `new Date("AAAA-MM-DD")` se interpreta en UTC (GYM-10).
