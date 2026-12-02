// Datos de demostración basados en los prototipos EV05; no son disponibilidad real.
export const PROFESIONALES = [
  { id: 'pro1', nombre: 'Laura Poveda', iniciales: 'LP', servicios: ['srv1', 'srv2', 'srv3'] },
  { id: 'pro2', nombre: 'Andrés Angarita', iniciales: 'AA', servicios: ['srv1', 'srv2', 'srv3'] },
];
export const HORARIOS = ['08:00', '09:30', '11:00', '14:00', '15:30', '17:00'];
export const STORAGE_KEY = 'citanova_react_aa4_ev03_citas_v1';
export function fechaLocal(fecha = new Date()) {
  return `${fecha.getFullYear()}-${String(fecha.getMonth()+1).padStart(2,'0')}-${String(fecha.getDate()).padStart(2,'0')}`;
}
export function manana(ahora = new Date()) {
  const fecha = new Date(ahora); fecha.setDate(fecha.getDate()+1); return fechaLocal(fecha);
}
export function fechaValida(fecha, ahora = new Date()) {
  if (typeof fecha !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
  const parsed = new Date(`${fecha}T12:00:00`);
  return !Number.isNaN(parsed.getTime()) && fechaLocal(parsed) === fecha && fecha >= fechaLocal(ahora);
}
export function profesionalesPara(servicioId) {
  return PROFESIONALES.filter(p => p.servicios.includes(servicioId));
}
function minutos(hora) { const [h,m] = hora.split(':').map(Number); return h*60+m; }
// Cada horario debe estar en el catálogo, ser futuro y no solaparse con una cita local.
export function asignarProfesional({ servicio, profesionalId, fecha, hora, citas = [], ahora = new Date() }) {
  if (!servicio || !fechaValida(fecha, ahora) || !HORARIOS.includes(hora)) return null;
  if (new Date(`${fecha}T${hora}:00`) <= ahora) return null;
  const duracion = Number.parseInt(servicio.duracion,10);
  if (!Number.isFinite(duracion) || duracion <= 0) return null;
  const inicio = minutos(hora);
  return profesionalesPara(servicio.id).filter(p => profesionalId === 'pro3' || p.id === profesionalId)
    .find(p => !citas.some(c => c.profesionalId === p.id && c.fecha === fecha && c.estado !== 'Cancelada' &&
      minutos(c.hora) < inicio+duracion && inicio < minutos(c.hora)+c.duracionMin)) ?? null;
}
export function crearCita(datos, id) {
  const profesional = asignarProfesional(datos);
  if (!profesional) throw new Error('Selecciona una fecha y un horario disponibles.');
  const {servicio, fecha, hora} = datos;
  return { id, servicioId: servicio.id, servicio: servicio.nombre, precio: servicio.precio,
    duracionMin: Number.parseInt(servicio.duracion,10), profesionalId: profesional.id,
    profesional: profesional.nombre, fecha, hora, estado: 'Confirmada' };
}
export function filtrarCitas(citas, filtro, ahora = new Date()) {
  if (filtro === 'canceladas') return citas.filter(c => c.estado === 'Cancelada');
  if (filtro === 'proximas') return citas.filter(c => c.estado === 'Confirmada' && new Date(`${c.fecha}T${c.hora}:00`) > ahora);
  return [...citas];
}
export function leerCitas(storage) {
  const raw = storage.getItem(STORAGE_KEY);
  if (!raw) return [];
  const items = JSON.parse(raw);
  if (!Array.isArray(items) || items.some(c => !c || typeof c.id !== 'string' || typeof c.hora !== 'string' || !Number.isFinite(c.duracionMin))) {
    throw new Error('Los datos locales de demostración no son válidos.');
  }
  return items;
}
export function guardarCitas(storage, citas) { storage.setItem(STORAGE_KEY, JSON.stringify(citas)); }
