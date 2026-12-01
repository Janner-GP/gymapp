# 📘 Sesión 1 · Flujo de trabajo profesional

> Guía de consulta: Jira, Git, commits convencionales, Git Flow, Pull Requests y versionado.
> Ejercicio relacionado: **Parte 1** de [ejercicio-semana-1.md](../ejercicio-semana-1.md) (GYM-1 y GYM-2).

---

## 1. ¿Por qué un flujo de trabajo?

Sin reglas, un equipo termina con código pisado, `main` roto y la pregunta de siempre: *"¿quién cambió esto?"*.
Un flujo de trabajo responde **qué hay que hacer** (Jira), **dónde se hace** (ramas), **cómo se describe** (commits) y **cómo se integra** (Pull Requests).

---

## 2. Jira

Jira organiza **qué hay que hacer, quién lo hace y en qué estado va**.

| Término | Qué es | Ejemplo en GymApp |
|---|---|---|
| Espacio (proyecto) | Donde vive todo el trabajo | `GymApp` |
| Clave | Prefijo de las tareas | `GYM` → `GYM-3` |
| Épica | Bloque grande de trabajo | `Socios` |
| Tarea | Algo concreto por hacer | `GYM-5 Validaciones del socio` |
| Bug | Error a corregir | `GYM-10 La edad falla el día anterior al cumpleaños` |
| Sprint | Periodo de trabajo con un objetivo | `Semana 1: Socios` |
| Tablero | Columnas por estado | `Por hacer → En curso → Listo` |

**Buenas prácticas**
- Mueve la tarjeta **cuando cambia el trabajo**, no al final de la semana.
- Títulos claros: ✅ `GYM-5 Validar mayoría de edad` · ❌ `arreglar cosas`.
- Una tarea = una rama = un Pull Request.

### Configurar Jira para GymApp (paso a paso)

1. Crea tu cuenta gratuita en **atlassian.com/software/jira/free** (con el mismo correo de GitHub).
2. **Crear espacio** → plantilla **Scrum** → **gestionado por el equipo**.
   Nombre: `GymApp` · Clave: **`GYM`** (revísala antes de crear: haz clic sobre ella para editarla).
3. ⚠️ **Crea las tareas en orden.** Jira numera todo (tareas, bugs y épicas) según el orden de creación y **nunca reutiliza números**:
   1. Primero las tareas **GYM-1 a GYM-9** del ejercicio, en orden.
   2. Después las épicas **Socios** y **Créditos**.
   3. Abre cada tarea → **Principal / Parent** → épica **Socios**.
4. **Backlog → Crear sprint** → arrastra las tareas → **Iniciar sprint** (1 semana).
5. **Configuración del espacio → Acceso → Añadir personas** → agrega al docente como **Observador**.
6. *(Opcional)* Cambia Jira a español: foto de perfil → **Personal settings → Language**.

### Conectar Jira con GitHub

Así cada tarea muestra sus ramas, commits y PRs, **siempre que lleven la clave** (`GYM-3`) en el nombre.

1. Jira → **Apps → Explore more apps** → busca **GitHub for Atlassian** → **Get app**.
2. **Connect a GitHub organization → GitHub Cloud** e inicia sesión.
3. Elige **Install Jira on a new organization**. Tu **cuenta personal** aparece en la lista: selecciónala (no hace falta tener una organización).
4. **Only select repositories** → `gymapp` → **Install**.
5. Vuelve a Jira y pulsa **Connect** junto a tu usuario. Espera a que la sincronización diga **Finished**.
6. Prueba: abre `GYM-3` → sección **Development**.

> Si ya tenías la app conectada a otra organización, revisa que **tu cuenta** también esté conectada. Jira solo ve los repos de las cuentas conectadas.

---

## 3. Git en 1 minuto

```
Working directory ──add──► Staging ──commit──► Repo local ──push──► GitHub
        ▲                                                            │
        └─────────────────────────── pull ◄──────────────────────────┘
```

| Comando | Qué hace |
|---|---|
| `git status` | Qué cambió |
| `git add .` | Prepara los cambios |
| `git commit -m "..."` | Guarda una "foto" con mensaje |
| `git push -u origin <rama>` | Sube la rama a GitHub |
| `git pull` | Trae los cambios de GitHub |
| `git switch develop` | Cambia de rama |
| `git switch -c feature/GYM-3-capa-api` | Crea una rama y se cambia a ella |
| `git log --oneline --graph` | Historial resumido |

---

## 4. Commits convencionales

**Formato:** `tipo(GYM-X): mensaje corto en imperativo`

| Tipo | Cuándo | Ejemplo |
|---|---|---|
| `feat` | Funcionalidad nueva | `feat(GYM-4): lista socios con estados de carga` |
| `fix` | Corrección de un error | `fix(GYM-10): calcula la edad sin desfase de zona horaria` |
| `docs` | Solo documentación | `docs(GYM-9): agrega instrucciones al README` |
| `style` | Formato, sin cambiar lógica | `style(GYM-2): ordena clases de Tailwind` |
| `refactor` | Mejora el código sin cambiar lo que hace | `refactor(GYM-3): centraliza peticiones en request()` |
| `chore` | Configuración, dependencias | `chore(GYM-1): configura json-server` |
| `test` | Pruebas | `test(GYM-5): agrega casos de mayoría de edad` |

**Buenas prácticas**
- Un cambio lógico por commit.
- En imperativo: *agrega*, *corrige*, *elimina* (no *agregué* ni *agregando*).
- Menos de 72 caracteres.
- Regla de oro: **si no lo puedes describir en una línea, es demasiado grande.**

❌ `cambios` · `asdf` · `ya funciona` · `final final ahora sí`
✅ `feat(GYM-6): bloquea la inscripción de documentos repetidos`

---

## 5. Git Flow: ramas

### Permanentes
- **`main`**: solo versiones publicadas. **Nunca se trabaja directo aquí.**
- **`develop`**: integración de lo que saldrá en la próxima versión. **Nunca se trabaja directo aquí.**

### Temporales

| Rama | Sale de | Vuelve a | Para qué | Ejemplo |
|---|---|---|---|---|
| `feature/` | `develop` | `develop` | Funcionalidad nueva | `feature/GYM-3-capa-api` |
| `bugfix/` | `develop` | `develop` | Error encontrado **antes** de publicar | `bugfix/GYM-10-edad-zona-horaria` |
| `release/` | `develop` | `main` **y** `develop` | Preparar una versión | `release/v1.0.0` |
| `hotfix/` | `main` | `main` **y** `develop` | Error urgente **en producción** | `hotfix/GYM-11-documento-vacio` |
| `chore/` | `develop` | `develop` | Configuración | `chore/GYM-1-estructura-inicial` |
| `docs/` | `develop` | `develop` | Documentación | `docs/GYM-17-readme` |

**Nombres:** `tipo/GYM-X-descripcion-corta`, en minúsculas y con guiones.

### El flujo completo

```
feature/* ─┐
bugfix/*  ─┼──► develop ──► release/vX ──► main (tag vX)
           │                    │              │
           │                    └──► develop   │
           │                                   ▼
           └──────────── develop ◄──── hotfix/* (sale de main)
```

### ¿Feature, bugfix o hotfix?
- *"Voy a agregar el login"* → `feature/`
- *"Encontré que la edad se calcula mal y aún no he publicado"* → `bugfix/`
- *"La v1.0.0 ya está publicada y permite documentos vacíos"* → `hotfix/`

---

## 6. Pull Requests

Un PR es una **solicitud para integrar tu rama** en otra. Permite revisar los cambios antes de que lleguen a `develop` o `main`.

### Ciclo de cada tarea

1. Jira: tarea a **En curso**.
2. `git switch develop && git pull`
3. `git switch -c feature/GYM-X-descripcion`
4. Commits pequeños con el formato `tipo(GYM-X): mensaje`.
5. `git push -u origin feature/GYM-X-descripcion`
6. En GitHub: **Pull Request hacia `develop`**, con el título `GYM-X Descripción` y la plantilla diligenciada.
7. **Merge** y **borrar la rama**.
8. Jira: tarea a **Listo**.

### Proteger las ramas (trabajo individual)

**Settings → Branches → Add rule**, para `main` y para `develop`:
- ✅ *Require a pull request before merging*
- ❌ *Require approvals* (desactivado: en trabajo individual nadie más puede aprobar tus PR)

### Plantilla de autorrevisión (`.github/pull_request_template.md`)

```markdown
## GYM-__ : título de la tarea

- [ ] La rama sale de la rama correcta
- [ ] Probé la funcionalidad en el navegador
- [ ] No dejé console.log de prueba
- [ ] Los commits siguen el formato tipo(GYM-X): mensaje
```

> ⚠️ No actives *"Automatically delete head branches"*: borraría la rama `release/` al fusionarla a `main` y no podrías hacer el PR hacia `develop`. Borra las ramas a mano después de cada merge.

---

## 7. Versionado semántico y releases

**`MAYOR.MENOR.PARCHE`**

| Cambio | Sube | Ejemplo |
|---|---|---|
| Corrección de errores | PARCHE | `v1.0.0 → v1.0.1` |
| Funcionalidad nueva compatible | MENOR | `v1.0.1 → v1.1.0` |
| Cambio grande del producto | MAYOR | `v1.1.0 → v2.0.0` |

### Hacer una release

1. `git switch develop && git pull`
2. `git switch -c release/v1.0.0`
3. Ajustes finales (versión en `package.json`, README, CHANGELOG): `chore(release): v1.0.0`
4. PR **→ `main`** y merge.
5. **Releases → Draft a new release** → tag `v1.0.0` sobre `main`.
6. PR **→ `develop`** y merge.
7. Borrar la rama `release/v1.0.0`.

---

## 8. Conflictos

Ocurren cuando dos ramas cambian **las mismas líneas** de un archivo.

```
<<<<<<< HEAD
export const API_URL = "http://localhost:3000";
=======
export const API_URL = "http://localhost:4000";
>>>>>>> feature/GYM-3-capa-api
```

**Cómo resolverlo**
1. Abre el archivo y decide qué versión queda (o combina ambas).
2. Borra las marcas `<<<<<<<`, `=======` y `>>>>>>>`.
3. `git add <archivo>` y `git commit`.

**Cómo evitarlos:** haz `git pull` seguido, mantén las ramas cortas y las tareas pequeñas.

---

## 9. Errores comunes

| Error | Cómo evitarlo |
|---|---|
| Trabajar en `main` o `develop` | Siempre crea una rama antes de escribir código |
| Commits gigantes | Un cambio lógico por commit |
| No hacer `pull` antes de crear la rama | `git switch develop && git pull` siempre primero |
| No borrar ramas | Bórrala justo después del merge |
| Rama sin clave de Jira | `tipo/GYM-X-descripcion` |
| Mover las tarjetas de Jira al final | Muévelas cuando cambia el trabajo |

---

## 📎 Referencia en este repositorio

- **PR #1** · `chore/GYM-1-estructura-inicial`
- **PR #2** · `feature/GYM-2-paginas-base`
- **PR #6** · `bugfix/GYM-10-edad-zona-horaria`: ejemplo real de `bugfix/`
- **PR #11 y #12** · `release/v1.0.0`: release hacia `main` y de vuelta a `develop`
