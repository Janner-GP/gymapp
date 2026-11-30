// Manejo de la sesión del administrador.
// IMPORTANTE: esto es seguridad del lado del cliente y solo sirve para practicar.
// Cualquiera puede editar el localStorage desde DevTools; un backend real
// valida la sesión en el servidor (por ejemplo con tokens JWT).

const SESSION_KEY = "gymapp_session";
const SESSION_MINUTES = 30;
const LOGIN_PAGE = "./login.html";
const PANEL_PAGE = "./panel.html";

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

function isExpired(session) {
  const loginTime = new Date(session.loginAt).getTime();
  if (Number.isNaN(loginTime)) return true;
  return Date.now() - loginTime > SESSION_MINUTES * 60 * 1000;
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

/** Sesión válida = existe y no ha expirado. */
function getValidSession() {
  const session = getSession();
  if (!session || isExpired(session)) {
    clearSession();
    return null;
  }
  return session;
}

/** Guard: se llama al inicio de cada página privada. */
export function requireAuth() {
  const session = getValidSession();
  if (!session) {
    window.location.replace(LOGIN_PAGE);
    return null;
  }
  return session;
}

/** Redirección inversa: con sesión activa no tiene sentido ver el login. */
export function redirectIfLogged() {
  if (getValidSession()) {
    window.location.replace(PANEL_PAGE);
  }
}

export function logout() {
  clearSession();
  window.location.replace(LOGIN_PAGE);
}
