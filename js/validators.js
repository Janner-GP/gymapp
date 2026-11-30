// Cada validador devuelve { ok, mensaje }.
// No tocan el DOM: así se pueden reutilizar y probar fácilmente.

const VALID = { ok: true, mensaje: "" };
const PLANS = ["Mensual", "Trimestral", "Anual"];

/** Convierte "AAAA-MM-DD" en { year, month, day } sin problemas de zona horaria. */
function parseDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return { year, month, day };
}

/** Fecha de hoy en formato "AAAA-MM-DD" (hora local). */
function todayAsString(today = new Date()) {
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

/** Edad exacta en años, teniendo en cuenta mes y día. */
export function calculateAge(birthDate, today = new Date()) {
  const { year, month, day } = parseDate(birthDate);
  let age = today.getFullYear() - year;

  const currentMonth = today.getMonth() + 1; // getMonth() empieza en 0
  const birthdayNotYet =
    currentMonth < month || (currentMonth === month && today.getDate() < day);

  if (birthdayNotYet) age--;
  return age;
}

export function validateRequired(member) {
  const empty = ["name", "document", "birthDate", "plan"].some(
    (field) => !member[field] || member[field].trim() === ""
  );
  return empty ? { ok: false, mensaje: "Todos los campos son obligatorios." } : VALID;
}

export function validateDocument(document) {
  return /^\d{6,10}$/.test(document)
    ? VALID
    : { ok: false, mensaje: "El documento debe tener solo números, entre 6 y 10 dígitos." };
}

export function validatePlan(plan) {
  return PLANS.includes(plan) ? VALID : { ok: false, mensaje: "Selecciona un plan válido." };
}

export function validateBirthDate(birthDate, today = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
    return { ok: false, mensaje: "La fecha de nacimiento no es válida." };
  }
  if (birthDate > todayAsString(today)) {
    return { ok: false, mensaje: "La fecha de nacimiento no puede ser futura." };
  }
  return VALID;
}

export function validateAdult(birthDate, today = new Date()) {
  return calculateAge(birthDate, today) >= 18
    ? VALID
    : { ok: false, mensaje: "Debe inscribirse con un acudiente en la recepción." };
}

/** Ejecuta todas las validaciones y devuelve la primera que falle. */
export function validateMember(member, today = new Date()) {
  const checks = [
    () => validateRequired(member),
    () => validateDocument(member.document),
    () => validatePlan(member.plan),
    () => validateBirthDate(member.birthDate, today),
    () => validateAdult(member.birthDate, today),
  ];

  for (const check of checks) {
    const result = check();
    if (!result.ok) return result;
  }
  return VALID;
}
