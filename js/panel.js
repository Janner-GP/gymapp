import { getMembers, createMember, deleteMember, findMemberByDocument } from "./api.js";
import { validateMember } from "./validators.js";
import { requireAuth, logout } from "./auth.js";

// El guard se ejecuta ANTES de cargar cualquier dato.
const session = requireAuth();
if (session) init(session);

function init(session) {
  const greeting = document.querySelector("#greeting");
  const logoutBtn = document.querySelector("#logout-btn");
  const form = document.querySelector("#member-form");
  const submitBtn = document.querySelector("#submit-btn");
  const statusEl = document.querySelector("#members-status");
  const listEl = document.querySelector("#members-list");

  greeting.textContent = `Hola, ${session.user}`;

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
      item.className =
        "flex items-center justify-between rounded-lg bg-slate-800 px-4 py-3 animate__animated animate__fadeIn";

      const info = document.createElement("div");
      const name = document.createElement("p");
      name.className = "font-semibold";
      name.textContent = member.name; // textContent evita inyectar HTML
      const detail = document.createElement("p");
      detail.className = "text-sm text-slate-400";
      detail.textContent = `Doc. ${member.document} · Plan ${member.plan}`;
      info.append(name, detail);

      const deleteBtn = document.createElement("button");
      deleteBtn.className =
        "rounded-md bg-red-600 px-3 py-1 text-sm font-medium hover:bg-red-700";
      deleteBtn.textContent = "Eliminar";
      deleteBtn.dataset.id = member.id;
      deleteBtn.dataset.name = member.name;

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

    const member = {
      name: form.name.value.trim(),
      document: form.document.value.trim(),
      birthDate: form.birthDate.value,
      plan: form.plan.value,
    };

    const validation = validateMember(member);
    if (!validation.ok) {
      Swal.fire({ icon: "warning", title: "Revisa los datos", text: validation.mensaje });
      return;
    }

    submitBtn.disabled = true; // evita el doble envío
    try {
      const existing = await findMemberByDocument(member.document);
      if (existing) {
        Swal.fire({
          icon: "error",
          title: "Documento repetido",
          text: `Ya existe un socio con el documento ${member.document}.`,
        });
        return;
      }

      await createMember(member);
      form.reset();
      Swal.fire({ icon: "success", title: "Socio inscrito", text: `${member.name} ya es parte del gimnasio.` });
      await loadMembers();
    } catch {
      Swal.fire({ icon: "error", title: "Error", text: "No se pudo inscribir el socio. Intenta de nuevo." });
    } finally {
      submitBtn.disabled = false;
    }
  });

  // ---------- Eliminar (delegación de eventos) ----------

  listEl.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-id]");
    if (!button) return;

    const { id, name } = button.dataset;
    const result = await Swal.fire({
      icon: "question",
      title: "Eliminar socio",
      text: `¿Seguro que deseas eliminar a ${name}?`,
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#dc2626",
    });
    if (!result.isConfirmed) return;

    button.disabled = true;
    try {
      await deleteMember(id);
      Swal.fire({ icon: "success", title: "Socio eliminado", timer: 1500, showConfirmButton: false });
      await loadMembers();
    } catch {
      button.disabled = false;
      Swal.fire({ icon: "error", title: "Error", text: "No se pudo eliminar el socio." });
    }
  });

  // ---------- Cerrar sesión ----------

  logoutBtn.addEventListener("click", async () => {
    const result = await Swal.fire({
      icon: "question",
      title: "Cerrar sesión",
      text: "¿Deseas salir de GymApp?",
      showCancelButton: true,
      confirmButtonText: "Sí, salir",
      cancelButtonText: "Cancelar",
    });
    if (result.isConfirmed) logout();
  });

  loadMembers();
}
