import { getMembers, createMember, deleteMember, findMemberByDocument } from "./api.js";
import { validateMember } from "./validators.js";

const form = document.querySelector("#member-form");
const submitBtn = document.querySelector("#submit-btn");
const formMessage = document.querySelector("#form-message");
const statusEl = document.querySelector("#members-status");
const listEl = document.querySelector("#members-list");

// ---------- Render ----------

function showStatus(message) {
  listEl.innerHTML = "";
  statusEl.textContent = message;
  statusEl.classList.remove("hidden");
}

function renderMembers(members) {
  statusEl.classList.add("hidden");
  listEl.innerHTML = "";

  members.forEach((member) => {
    const item = document.createElement("li");
    item.className = "flex items-center justify-between rounded-lg bg-slate-800 px-4 py-3";

    const info = document.createElement("div");
    const name = document.createElement("p");
    name.className = "font-semibold";
    name.textContent = member.name; // textContent evita inyectar HTML
    const detail = document.createElement("p");
    detail.className = "text-sm text-slate-400";
    detail.textContent = `Doc. ${member.document} · Plan ${member.plan}`;
    info.append(name, detail);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "rounded-md bg-red-600 px-3 py-1 text-sm font-medium hover:bg-red-700";
    deleteBtn.textContent = "Eliminar";
    deleteBtn.dataset.id = member.id;

    item.append(info, deleteBtn);
    listEl.append(item);
  });
}

// ---------- Datos ----------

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

// ---------- Inscribir ----------

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  const member = {
    name: form.name.value.trim(),
    document: form.document.value.trim(),
    birthDate: form.birthDate.value,
    plan: form.plan.value,
  };

  const validation = validateMember(member);
  if (!validation.ok) {
    formMessage.textContent = validation.mensaje;
    return;
  }

  submitBtn.disabled = true; // evita el doble envío
  try {
    const existing = await findMemberByDocument(member.document);
    if (existing) {
      formMessage.textContent = `Ya existe un socio con el documento ${member.document}.`;
      return;
    }

    await createMember(member);
    form.reset();
    await loadMembers();
  } catch {
    formMessage.textContent = "No se pudo inscribir el socio. Intenta de nuevo.";
  } finally {
    submitBtn.disabled = false;
  }
});

// ---------- Eliminar (delegación de eventos) ----------

listEl.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;

  button.disabled = true;
  try {
    await deleteMember(button.dataset.id);
    await loadMembers();
  } catch {
    button.disabled = false;
    showStatus("No se pudo eliminar el socio.");
  }
});

loadMembers();
