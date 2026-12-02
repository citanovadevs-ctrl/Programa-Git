# Trazabilidad de la contribución

| Vista | Referencia EV05 | Implementación |
|---|---|---|
| P05 | Tarjetas de servicios, precios, paso 1 | SelectorServicio.jsx de la base de Andrey; sin cambios |
| P06 | Servicio elegido, tarjetas de profesional, paso 1 | PasoProfesional.jsx |
| P07 | Calendario, fecha, horarios, paso 2 | PasoHorario.jsx |
| Revisión | Resumen previo a confirmar | RevisarCita en Confirmacion.jsx; pantalla adicional para revisar datos |
| P12 | Mensaje de éxito y datos de cita | CitaConfirmada; se retira la promesa de correo real |
| P08 | Próximas, Historial, Canceladas, detalle | MisCitas; detalle desplegable, no se incluye reprogramación o cancelación |

Se conservan la paleta, el catálogo y los horarios de referencia. Los profesionales se asocian a los tres servicios como supuesto de demostración; las relaciones y disponibilidad reales deberán consultarse al backend en otra etapa. No se registra como cita MySQL ni se envía notificación. Los filtros y restricciones operan en el navegador. Las pruebas unitarias no sustituyen las pruebas reales de navegación ni la comparación visual con prototipos.
