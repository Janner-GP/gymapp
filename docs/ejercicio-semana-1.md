# 🏋️ GymApp · Semana 1: Los socios

> **Modalidad:** individual · **Duración:** 4 sesiones · **Tiempo por parte:** máximo 3 horas
> **Meta de la semana:** publicar la versión **v1.0.0** de GymApp.

---

## 📖 Contexto

Un gimnasio de barrio lleva el registro de sus socios en un cuaderno. Se pierden datos, se repiten inscripciones y cualquiera puede tachar o agregar nombres.

El dueño quiere una aplicación web sencilla en la que **solo el administrador**, después de iniciar sesión, pueda **inscribir, consultar y eliminar socios**. Por políticas del gimnasio, **los menores de edad no pueden inscribirse solos**: deben hacerlo en la recepción con un acudiente.

Durante esta semana vas a construir esa aplicación **parte por parte**, al ritmo de cada sesión, con el mismo flujo de trabajo que se usa en un equipo profesional.

> En la **semana 2** este mismo proyecto va a crecer. No lo borres ni empieces uno nuevo.

---

## 🧰 Tecnologías

| Herramienta | Uso |
|---|---|
| HTML + TailwindCSS | Maquetación y estilos |
| JavaScript (ES Modules) | Lógica de la aplicación |
| JSON Server | API simulada |
| SweetAlert2 | Alertas y confirmaciones |
| Git + GitHub | Control de versiones |
| Jira | Organización del trabajo |
| Animate.css *(opcional)* | Animaciones |

> No se permiten frameworks de JavaScript (React, Vue, Angular).

---

## 🔀 Flujo de trabajo (obligatorio en todo el ejercicio)

### Ramas

| Rama | Sale de | Vuelve a | Cuándo se usa |
|---|---|---|---|
| `main` | — | — | Solo versiones publicadas. **Nunca se trabaja directo aquí.** |
| `develop` | `main` | — | Integración. **Nunca se trabaja directo aquí.** |
| `feature/GYM-X-descripcion` | `develop` | `develop` | Funcionalidad nueva |
| `bugfix/GYM-X-descripcion` | `develop` | `develop` | Error encontrado **antes** de publicar |
| `release/vX.Y.Z` | `develop` | `main` y `develop` | Preparar una versión |
| `hotfix/GYM-X-descripcion` | `main` | `main` y `develop` | Error **en producción** (semana 2) |
| `chore/GYM-X-descripcion` | `develop` | `develop` | Configuración, dependencias, estructura |
| `docs/GYM-X-descripcion` | `develop` | `develop` | Solo documentación |

### Commits

Formato: `tipo(GYM-X): mensaje corto en imperativo`

```
feat(GYM-4): muestra estado de carga en el listado
fix(GYM-5): rechaza fechas de nacimiento futuras
chore(GYM-1): configura json-server
docs(GYM-9): agrega instrucciones al README
```

Tipos permitidos: `feat`, `fix`, `docs`, `style`, `refactor`, `chore`, `test`.

### Ciclo de cada tarea

1. En Jira, mueve la tarea a **En curso**.
2. `git switch develop && git pull`
3. `git switch -c feature/GYM-X-descripcion`
4. Haz commits pequeños con el formato indicado.
5. `git push -u origin feature/GYM-X-descripcion`
6. Abre un **Pull Request hacia `develop`** y diligencia la plantilla.
7. Haz el merge y **borra la rama**.
8. En Jira, mueve la tarea a **Listo**.

---

## 🗄️ Datos iniciales (`db.json`)

Usa este archivo como punto de partida:

```json
{
  "admins": [
    { "id": "1", "user": "admin", "password": "Gym2026*" }
  ],
  "members": [
    { "id": "1", "name": "Ana Ruiz", "document": "1001001", "birthDate": "1995-03-10", "plan": "Mensual" },
    { "id": "2", "name": "Carlos Pérez", "document": "1002002", "birthDate": "1988-11-22", "plan": "Anual" },
    { "id": "3", "name": "Luisa Mora", "document": "1003003", "birthDate": "2001-07-05", "plan": "Trimestral" }
  ]
}
```

> Los datos son ficticios y la contraseña está en texto plano **solo porque es un ejercicio**. Un backend real nunca guarda contraseñas así.

---

## 🧩 Parte 1: Flujo de trabajo profesional
**Sesión 1 · Temas:** Jira, Git, commits convencionales, Git Flow, Pull Requests, versionado semántico.
**Tiempo estimado:** ≈2 horas

### Tareas

1. **Repositorio**
   - Crea el repositorio `gymapp` en GitHub con un `README.md` en `main`.
   - Crea la rama `develop` desde `main`.
   - Protege `main` y `develop`: activa *Require a pull request before merging* y **deja desactivado** *Require approvals*, porque el trabajo es individual.
   - Crea el archivo `.github/pull_request_template.md` con este contenido:
     ```markdown
     ## GYM-__ : título de la tarea

     - [ ] La rama sale de la rama correcta
     - [ ] Probé la funcionalidad en el navegador
     - [ ] No dejé console.log de prueba
     - [ ] Los commits siguen el formato tipo(GYM-X): mensaje
     ```
2. **Jira**
   - Crea un proyecto **Scrum** con la clave `GYM` y agrega al docente como observador.
   - Crea las épicas **Socios** y **Créditos** (Créditos se usará en la semana 2).
   - Crea las tareas **GYM-1 a GYM-9** de este documento dentro de la épica **Socios**.
   - Configura el tablero con las columnas `Por hacer`, `En curso` y `Listo`.
3. **GYM-1 Estructura y JSON Server**, en la rama `chore/GYM-1-estructura-inicial`:
   - Crea las carpetas `pages/`, `js/` y `css/`.
   - Crea `package.json` con `json-server` como dependencia y el script `"api": "json-server --watch db.json --port 3000"`.
   - Agrega el `db.json` inicial y un `.gitignore` con `node_modules/`.
4. **GYM-2 Páginas base**, en la rama `feature/GYM-2-paginas-base`:
   - Maqueta `pages/login.html`, con un formulario de usuario y contraseña.
   - Maqueta `pages/panel.html`, con encabezado, botón "Cerrar sesión", formulario de inscripción y un contenedor para la lista de socios.
   - Todavía sin JavaScript.

### Criterios de aceptación
- [ ] `main` y `develop` existen y están protegidas (no permiten push directo).
- [ ] La plantilla de PR aparece al abrir un Pull Request.
- [ ] El proyecto de Jira tiene las 2 épicas y las tareas GYM-1 a GYM-9.
- [ ] GYM-1 y GYM-2 entraron a `develop` por PR, y sus ramas fueron borradas.
- [ ] `npm run api` levanta JSON Server y responde en `http://localhost:3000/members`.
- [ ] GYM-1 y GYM-2 están en **Listo** en Jira.

---

## 🧩 Parte 2: Organización del código y comunicación con la API
**Sesión 2 · Temas:** separación de responsabilidades, módulos ES, capa de acceso a datos, HTTP y códigos de estado, manejo de errores, estados de la interfaz.
**Tiempo estimado:** ≈2 h 30 min

### Tareas

1. **GYM-3 Capa de API**, en la rama `feature/GYM-3-capa-api`:
   - `js/config.js` exporta `API_URL`. **Es el único lugar del proyecto donde aparece la URL.**
   - `js/api.js` exporta `getMembers()`, `createMember(member)` y `deleteMember(id)`.
   - Cada función revisa `res.ok` y lanza un error con un mensaje claro si la respuesta no es exitosa.
2. **GYM-4 Listado e inscripción con estados**, en la rama `feature/GYM-4-listado-crud`:
   - `js/panel.js` (cargado con `type="module"`) usa **solo** las funciones de `api.js`.
   - Al cargar el panel, se muestra **"Cargando socios…"** mientras llega la respuesta.
   - Si no hay socios, se muestra **"No hay socios registrados"**.
   - Si la API no responde, se muestra **"No pudimos conectar con el servidor"** en lugar de romperse.
   - Se muestran los socios con nombre, documento, plan y un botón **Eliminar**.
   - El formulario inscribe un socio nuevo y actualiza la lista.
   - El botón de enviar **se deshabilita mientras se procesa**, para evitar el doble envío.

### Criterios de aceptación
- [ ] La URL de la API aparece **una sola vez** en todo el proyecto (en `config.js`).
- [ ] Ningún archivo, aparte de `api.js`, usa `fetch`.
- [ ] Con JSON Server **apagado**, el panel muestra el mensaje de error y no queda en blanco.
- [ ] Con `db.json` sin socios, se ve el mensaje de lista vacía.
- [ ] Inscribir y eliminar se reflejan en `db.json` y en pantalla sin recargar manualmente.
- [ ] Hacer clic varias veces seguidas en "Inscribir" no crea socios duplicados.
- [ ] GYM-3 y GYM-4 entraron por PR y están en **Listo**.

---

## 🧩 Parte 3: Reglas de negocio y feedback al usuario
**Sesión 3 · Temas:** validaciones de formato frente a reglas de negocio, validadores reutilizables, fechas en JavaScript, consultas con filtros, UX del feedback.
**Tiempo estimado:** ≈2 h 30 min

### Tareas

1. **GYM-5 Validaciones del socio**, en la rama `feature/GYM-5-validaciones`:
   - `js/validators.js` exporta funciones que devuelven `{ ok: boolean, mensaje: string }`.
   - Reglas:
     - Todos los campos son obligatorios.
     - El documento solo contiene números y tiene entre 6 y 10 dígitos.
     - La fecha de nacimiento no puede ser futura.
     - El socio debe tener **18 años o más**, calculando la edad con día y mes.
   - Si el socio es menor de edad, el mensaje es: **"Debe inscribirse con un acudiente en la recepción."**
   - Las validaciones **no se escriben dentro del evento** del formulario; el evento solo llama a los validadores.
2. **GYM-6 Documento único**, en la rama `feature/GYM-6-documento-unico`:
   - Agrega en `api.js` la función `findMemberByDocument(document)`, que consulta `GET /members?document=...`.
   - Si el documento ya existe, no se inscribe y se informa al usuario.
3. **GYM-7 Alertas**, en la rama `feature/GYM-7-alertas`:
   - Usa SweetAlert2 para:
     - Socio inscrito con éxito.
     - Errores de validación o del servidor.
     - Confirmar antes de eliminar un socio (*"¿Seguro que deseas eliminar a Ana Ruiz?"*).

*Opcional:* usa Animate.css para animar la aparición y la eliminación de socios.

### Criterios de aceptación
- [ ] Un socio que cumple 18 años **mañana** es rechazado; uno que los cumplió **hoy** es aceptado.
- [ ] Una fecha de nacimiento futura es rechazada.
- [ ] Inscribir dos veces el mismo documento muestra un error y no crea el segundo registro.
- [ ] Ningún dato inválido llega a `db.json`.
- [ ] Cancelar la confirmación de eliminar **no** elimina al socio.
- [ ] Toda la lógica de validación está en `validators.js`.
- [ ] Si encontraste errores antes de publicar, los corregiste en ramas `bugfix/`.
- [ ] GYM-5 a GYM-7 entraron por PR y están en **Listo**.

---

## 🧩 Parte 4: Sesión de usuario, rutas protegidas y primera versión
**Sesión 4 · Temas:** autenticación y autorización, sesiones en la web, `localStorage` y `sessionStorage`, riesgos del lado del cliente, guards de rutas, expiración de sesión, releases.
**Tiempo estimado:** ≈2 h 45 min

### Tareas

1. **GYM-8 Login**, en la rama `feature/GYM-8-login`:
   - `js/login.js` valida el usuario y la contraseña contra `/admins`, siempre a través de `api.js`.
   - Si los datos son incorrectos, muestra un error con SweetAlert2.
   - Si son correctos, guarda en `localStorage` un objeto de sesión con `id`, `user` y `loginAt` (fecha y hora de inicio), y redirige al panel.
   - **Nunca se guarda la contraseña en el storage.**
2. **GYM-9 Guard de rutas y expiración**, en la rama `feature/GYM-9-guard-sesion`:
   - `js/auth.js` exporta:
     - `getSession()`: devuelve la sesión o `null`.
     - `requireAuth()`: si no hay sesión, o si pasaron más de **30 minutos** desde `loginAt`, borra la sesión y redirige al login.
     - `redirectIfLogged()`: si ya hay sesión válida, redirige al panel.
     - `logout()`: borra la sesión y redirige al login.
   - `panel.js` llama a `requireAuth()` **antes de cargar cualquier dato**.
   - `login.js` llama a `redirectIfLogged()`.
   - El panel muestra *"Hola, admin"* con el usuario de la sesión.
   - "Cerrar sesión" pide confirmación con SweetAlert2.
3. **Release v1.0.0**, en la rama `release/v1.0.0`:
   - Crea la rama desde `develop`.
   - Actualiza el `README.md` con la descripción del proyecto, la versión, cómo instalar y ejecutar, y el usuario de prueba.
   - Commit: `chore(release): v1.0.0`.
   - Haz un PR hacia **`main`**, el merge y crea el tag **`v1.0.0`** (desde GitHub Releases o con `git tag`).
   - Haz un PR hacia **`develop`** y el merge.
   - Borra la rama `release/v1.0.0`.

### Criterios de aceptación
- [ ] Con credenciales incorrectas no se accede y se muestra un error.
- [ ] El objeto guardado en `localStorage` **no contiene la contraseña**.
- [ ] Abrir `panel.html` directamente, sin sesión, redirige al login.
- [ ] Con sesión activa, abrir `login.html` redirige al panel.
- [ ] Si se modifica `loginAt` en DevTools a una hora de hace más de 30 minutos y se recarga, la sesión se cierra.
- [ ] Cerrar sesión limpia el storage y vuelve al login.
- [ ] Existe el tag `v1.0.0` en GitHub y `main` contiene la versión publicada.
- [ ] Los cambios de la release también están en `develop`.
- [ ] GYM-8 y GYM-9 están en **Listo**.

---

## 📦 Entrega de la semana

| # | Entregable |
|---|---|
| 1 | Enlace al repositorio `gymapp` en GitHub |
| 2 | Tag **`v1.0.0`** publicado |
| 3 | Captura del tablero de Jira con GYM-1 a GYM-9 en **Listo** |
| 4 | `README.md` actualizado |

### Revisión general
- [ ] Ningún commit fue hecho directamente en `main` ni en `develop`.
- [ ] Todas las ramas tienen el prefijo correcto y la clave de Jira.
- [ ] Todos los commits siguen el formato `tipo(GYM-X): mensaje`.
- [ ] Todos los PR tienen la plantilla diligenciada.
- [ ] No quedan ramas temporales sin borrar.

---

## 💡 Recomendaciones

- Lee **toda la parte del día** antes de escribir código.
- Haz commits pequeños: si no puedes describir el cambio en una línea, es demasiado grande.
- Si te bloqueas más de 20 minutos, pregunta. No lo dejes para el final.
- Prueba los casos raros: campos vacíos, servidor apagado, doble clic, fecha de hoy.
- Lo que aprendas aquí lo vas a necesitar para el **proyecto del banco**: la capa de API, las validaciones, el login y la protección de rutas funcionan igual.

**¡Éxitos!** 💪
