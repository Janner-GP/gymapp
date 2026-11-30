import { API_URL } from "./config.js";

/**
 * Hace una petición al backend y devuelve el JSON de la respuesta.
 * fetch NO lanza error con un 404 o un 500, por eso revisamos res.ok.
 */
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

// ---------- Socios ----------

export function getMembers() {
  return request("/members");
}

export function createMember(member) {
  return request("/members", {
    method: "POST",
    body: JSON.stringify(member),
  });
}

export function deleteMember(id) {
  return request(`/members/${id}`, { method: "DELETE" });
}

export async function findMemberByDocument(document) {
  const members = await request(`/members?document=${encodeURIComponent(document)}`);
  return members[0] ?? null;
}

// ---------- Administradores ----------

export async function findAdminByUser(user) {
  const admins = await request(`/admins?user=${encodeURIComponent(user)}`);
  return admins[0] ?? null;
}
