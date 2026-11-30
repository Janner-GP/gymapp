import { findAdminByUser } from "./api.js";
import { saveSession, redirectIfLogged } from "./auth.js";

redirectIfLogged();

const form = document.querySelector("#login-form");
const submitBtn = document.querySelector("#login-btn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const user = form.user.value.trim();
  const password = form.password.value;

  if (!user || !password) {
    Swal.fire({ icon: "warning", title: "Campos incompletos", text: "Ingresa usuario y contraseña." });
    return;
  }

  submitBtn.disabled = true;
  try {
    const admin = await findAdminByUser(user);

    // La contraseña se compara aquí y nunca viaja en la URL.
    if (!admin || admin.password !== password) {
      Swal.fire({ icon: "error", title: "Acceso denegado", text: "Usuario o contraseña incorrectos." });
      return;
    }

    saveSession(admin);
    window.location.replace("./panel.html");
  } catch {
    Swal.fire({ icon: "error", title: "Sin conexión", text: "No pudimos conectar con el servidor." });
  } finally {
    submitBtn.disabled = false;
  }
});
