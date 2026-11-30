// Manejo de la sesión del administrador.
// IMPORTANTE: esto es seguridad del lado del cliente y solo sirve para practicar.
// Cualquiera puede editar el localStorage desde DevTools; un backend real
// valida la sesión en el servidor (por ejemplo con tokens JWT).

const SESSION_KEY = "gymapp_session";

/** Guarda la sesión SIN la contraseña. */
export function saveSession(admin) {
  const session = {
    id: admin.id,
    user: admin.user,
    loginAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/** Devuelve la sesión guardada o null. */
export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}
