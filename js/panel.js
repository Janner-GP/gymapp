import { getMembers } from "./api.js";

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

    item.append(info);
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

loadMembers();
