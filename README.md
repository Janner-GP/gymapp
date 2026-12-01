# 🏋️ GymApp

Panel de administración para gestionar los socios de un gimnasio.
Solo el administrador, después de iniciar sesión, puede inscribir, consultar y eliminar socios.

> **Versión actual:** v1.0.0
> Proyecto de referencia del ejercicio **GymApp · Semana 1**.

## 📚 Documentación de clase

- [Enunciado del ejercicio · Semana 1](docs/ejercicio-semana-1.md)
- [Guía sesión 1 · Flujo de trabajo profesional](docs/guias/sesion-1-flujo-de-trabajo.md)
- [Guía sesión 2 · Código organizado y comunicación con la API](docs/guias/sesion-2-codigo-y-api.md)

Índice completo en [docs/](docs/README.md).

## Funcionalidades

- Inicio de sesión del administrador, con la sesión guardada sin contraseña.
- Rutas protegidas: el panel no se puede abrir sin sesión.
- Redirección inversa: con sesión activa, el login lleva directo al panel.
- La sesión expira a los 30 minutos.
- Inscripción de socios con validaciones:
  - Campos obligatorios.
  - Documento numérico de 6 a 10 dígitos.
  - Fecha de nacimiento no futura.
  - **Mayoría de edad**: si el socio es menor, se le indica que debe inscribirse con un acudiente en la recepción.
  - Documento único (no se repite).
- Listado con estados de carga, vacío y error de conexión.
- Eliminación con confirmación.
- Mensajes con SweetAlert2.

## Tecnologías

HTML · TailwindCSS · JavaScript (ES Modules) · JSON Server · SweetAlert2 · Animate.css

## Cómo ejecutarlo

**Requisitos:** Node.js 18+ y la extensión *Live Server* de VS Code (o cualquier servidor estático).

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar la API en http://localhost:3000
npm run api
```

3. Abre `index.html` con **Live Server**. Los módulos ES no funcionan abriendo el archivo con doble clic (`file://`).

**Usuario de prueba**

| Usuario | Contraseña |
|---|---|
| `admin` | `Gym2026*` |

> Los datos son ficticios y la contraseña está en texto plano solo porque es un ejercicio. Un backend real nunca guarda contraseñas así.

## Estructura

```
gymapp/
├── .github/
│   └── pull_request_template.md
├── js/
│   ├── config.js       # URL del backend (único lugar donde aparece)
│   ├── api.js          # Todas las peticiones al backend
│   ├── validators.js   # Reglas de negocio: { ok, mensaje }
│   ├── auth.js         # Sesión, guard de rutas y expiración
│   ├── login.js        # Lógica del login
│   └── panel.js        # Lógica del panel de socios
├── pages/
│   ├── login.html
│   └── panel.html
├── db.json             # Datos de JSON Server
├── index.html          # Redirige al login
└── package.json
```

## Cambiar de backend

Toda la comunicación con el backend pasa por `js/api.js`, y la URL vive solo en `js/config.js`:

```js
export const API_URL = "http://localhost:3000";
```

Para conectar otro backend con los mismos endpoints, solo se cambia esa línea.

## Flujo de trabajo

Este repositorio usa **Git Flow**:

| Rama | Sale de | Vuelve a | Uso |
|---|---|---|---|
| `main` | — | — | Versiones publicadas |
| `develop` | `main` | — | Integración |
| `feature/GYM-X-...` | `develop` | `develop` | Funcionalidades nuevas |
| `bugfix/GYM-X-...` | `develop` | `develop` | Errores antes de publicar |
| `release/vX.Y.Z` | `develop` | `main` y `develop` | Preparar una versión |
| `hotfix/GYM-X-...` | `main` | `main` y `develop` | Errores en producción |
| `chore/GYM-X-...` | `develop` | `develop` | Configuración |

Los commits siguen el formato `tipo(GYM-X): mensaje` ([Conventional Commits](https://www.conventionalcommits.org/es/)).

Consulta el historial de cambios en [CHANGELOG.md](CHANGELOG.md).
