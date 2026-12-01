# 📘 Sesión 2 · Código organizado y comunicación con la API

> Guía de consulta: separación de responsabilidades, módulos ES, la trampa de `fetch`, estados de la interfaz y doble envío.
> Ejercicio relacionado: **Parte 2** de [ejercicio-semana-1.md](../ejercicio-semana-1.md) (GYM-3 y GYM-4).

---

## 1. El problema

```js
// script.js ❌
fetch("http://localhost:3000/members").then(/* ... pinta la lista ... */);
// ... 80 líneas después ...
fetch("http://localhost:3000/members", { method: "POST", /* ... */ });
// ... y la misma URL en 3 lugares más, mezclada con validaciones e innerHTML
```

> **Si mañana cambia el backend, ¿cuántos lugares tienes que tocar?**

---

## 2. Cada archivo, un solo trabajo

| Archivo | Responsabilidad | Nunca debe… |
|---|---|---|
| `config.js` | Saber dónde está el backend | Hacer peticiones |
| `api.js` | Hablar con el backend | Tocar el DOM |
| `panel.js` | Pintar y reaccionar a eventos | Llamar a `fetch` directamente |

```
panel.js  ──►  api.js  ──►  config.js  ──►  Backend (JSON Server o uno real)
```

### ✅ Reglas de oro
1. **Solo `api.js` usa `fetch`.**
2. **La URL vive solo en `config.js`.**

---

## 3. Módulos ES

```js
// js/config.js
export const API_URL = "http://localhost:3000";
```

```js
// js/api.js
import { API_URL } from "./config.js";
```

```html
<!-- pages/panel.html -->
<script type="module" src="../js/panel.js"></script>
```

- `export` / `import` evitan las variables globales: cada archivo comparte solo lo que necesita.
- Un `<script type="module">` se ejecuta cuando el HTML ya está cargado.
- En los `import` locales **la extensión `.js` es obligatoria**: `./config.js`, no `./config`.

> ⚠️ **Los módulos NO funcionan abriendo el HTML con doble clic** (`file://`). Usa siempre **Live Server** (o cualquier servidor local).

---

## 4. La trampa de `fetch` ⚠️

> **`fetch` NO lanza error con un 404 ni con un 500.**

| Situación | ¿Entra al `catch` por sí sola? |
|---|---|
| 200 / 201 · Todo bien | No |
| 404 · No existe | **No** |
| 500 · Falla del servidor | **No** |
| Servidor apagado (sin respuesta) | Sí |

```js
// ❌ Con un 404 este código sigue como si nada
try {
  const res = await fetch(`${API_URL}/members/999`);
  const data = await res.json();
} catch (error) {
  // nunca llega aquí con un 404
}
```

Para `fetch`, un 404 o un 500 **son respuestas válidas**: el servidor contestó. Por eso hay que revisar **`res.ok`** (que es `true` solo con códigos 200 a 299).

---

## 5. La solución: una función central

```js
// js/api.js
import { API_URL } from "./config.js";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`El servidor respondió con un error (${res.status}).`);
  }

  return res.json();
}

export const getMembers = () => request("/members");

export const createMember = (member) =>
  request("/members", { method: "POST", body: JSON.stringify(member) });

export const deleteMember = (id) =>
  request(`/members/${id}`, { method: "DELETE" });
```

**¿Quién hace qué?**
- `api.js` **lanza** el error.
- La página **lo captura** y decide qué mostrarle al usuario.

**Mensajes**
- En la consola puede decir `Error 500 en /members`.
- El usuario debe leer **"No pudimos conectar con el servidor."**

---

## 6. Los 4 estados de la interfaz

Una buena app **siempre dice qué está pasando**.

| Estado | Qué ve el usuario |
|---|---|
| ⏳ Cargando | `Cargando socios…` |
| 📭 Vacío | `No hay socios registrados.` |
| ❌ Error | `No pudimos conectar con el servidor.` |
| ✅ Con datos | La lista de socios |

```js
// js/panel.js
import { getMembers } from "./api.js";

async function loadMembers() {
  showStatus("Cargando socios…");
  try {
    const members = await getMembers();
    if (members.length === 0) {
      showStatus("No hay socios registrados.");
    } else {
      renderMembers(members);
    }
  } catch {
    showStatus("No pudimos conectar con el servidor.");
  }
}
```

> 💡 Al pintar datos que escribió un usuario, usa **`textContent`**, no `innerHTML`. Si alguien inscribe un socio con nombre `<img src=x onerror=alert(1)>`, `innerHTML` ejecutaría ese código y `textContent` lo muestra como texto.

---

## 7. El doble envío

Si el usuario hace doble clic rápido en **Inscribir**, se envían 2 peticiones y aparecen **2 socios iguales**.

```js
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  submitBtn.disabled = true;        // 1. bloquea el botón
  try {
    await createMember(member);     // 2. envía
    await loadMembers();            // 3. refresca la lista
  } catch {
    formMessage.textContent = "No se pudo inscribir el socio.";
  } finally {
    submitBtn.disabled = false;     // 4. siempre lo vuelve a habilitar
  }
});
```

`finally` se ejecuta **siempre**: si todo salió bien y también si hubo un error.

---

## 8. Cambiar de backend en 1 línea

```js
// js/config.js
export const API_URL = "http://localhost:3000";
// export const API_URL = "https://api.migimnasio.com";
```

**Ninguna pantalla se entera del cambio.** Esto es lo que te pide el proyecto final: que el backend se pueda conectar y desconectar fácilmente.

**Pruébalo:**
1. Levanta JSON Server en otro puerto: `npx json-server --watch db.json --port 4000`
2. Cambia **solo** `config.js` a `http://localhost:4000`.
3. La app debe seguir funcionando igual.

---

## 9. Errores comunes

| Síntoma | Causa | Solución |
|---|---|---|
| `Cannot use import statement outside a module` | Falta `type="module"` | Agrégalo al `<script>` |
| Error de CORS o pantalla en blanco | Abriste el HTML con doble clic | Usa Live Server |
| `Failed to fetch` en la consola | JSON Server no está corriendo | `npm run api` |
| `404` al importar un archivo | Falta `.js` o la ruta es incorrecta | `import ... from "./api.js"` |
| La lista no cambia al inscribir | No volviste a cargar los datos | Llama a `loadMembers()` después de crear o eliminar |
| Socios duplicados | Doble envío | `disabled` + `finally` |
| Commits en `develop` | No creaste la rama | Repasa el [flujo de la sesión 1](sesion-1-flujo-de-trabajo.md#6-pull-requests) |

---

## ✅ Checklist antes de abrir tu PR

- [ ] La URL aparece **una sola vez** en el proyecto (`config.js`).
- [ ] **Solo** `api.js` usa `fetch`.
- [ ] Con JSON Server **apagado**, el panel muestra el mensaje de error.
- [ ] Con `db.json` sin socios, se ve el mensaje de lista vacía.
- [ ] Doble clic en **Inscribir** no crea socios duplicados.
- [ ] Inscribir y eliminar se reflejan sin recargar la página.
- [ ] GYM-3 y GYM-4 entraron por **Pull Request** hacia `develop`.

> Truco: en GitHub, busca `fetch(` dentro de tu repo. Solo debe aparecer en `api.js`.

---

## 📎 Referencia en este repositorio

- **PR #3** · `feature/GYM-3-capa-api` → `js/config.js` y `js/api.js`
- **PR #4** · `feature/GYM-4-listado-crud` → `js/panel.js` con los 4 estados y el doble envío
