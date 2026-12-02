// Catálogo de demostración conservado del prototipo P05 de la EV05.
export const SERVICIOS = Object.freeze([
  { id: 'srv1', nombre: 'Corte de cabello', icono: '✂️', duracion: '45 min', precio: '$35.000' },
  { id: 'srv2', nombre: 'Manicure', icono: '💅', duracion: '50 min', precio: '$45.000' },
  { id: 'srv3', nombre: 'Masaje relajante', icono: '✦', duracion: '60 min', precio: '$70.000' },
]);

export const PROFESIONALES_PREVIA = Object.freeze([
  { id: 'pro1', nombre: 'Laura Poveda', disponibilidad: 'Disponible ahora' },
  { id: 'pro2', nombre: 'Andrés Angarita', disponibilidad: 'Disponible esta semana' },
  { id: 'pro3', nombre: 'Cualquiera disponible', disponibilidad: 'Primera opción libre' },
]);

// Una selección solo es válida si su identificador pertenece al catálogo.
export function buscarServicio(id, catalogo = SERVICIOS) {
  return catalogo.find(servicio => servicio.id === id) ?? null;
}
