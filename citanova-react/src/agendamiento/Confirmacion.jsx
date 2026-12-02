import React from 'react';
import { Pasos, Acciones, formatoFecha } from './comunes.jsx';
export function RevisarCita({servicio, profesional, fecha, hora, onVolver, onConfirmar, error}) {
  return <section className="view" aria-labelledby="titulo-confirmar"><span className="eyebrow">REVISIÓN · PASO 3</span>
    <h1 id="titulo-confirmar">Confirma tu cita</h1><Pasos paso={3}/>
    <div className="summary-card"><h2>{servicio.nombre}</h2><p>{profesional} · {formatoFecha(fecha)} · {hora}</p><p>{servicio.duracion} · {servicio.precio}</p></div>
    <p>La reserva se guardará únicamente en este navegador. No se enviarán correos ni se realizará un agendamiento real.</p>
    {error&&<p role="alert" className="validation">{error}</p>}
    <Acciones id="guardarCita" texto="Confirmar cita" onVolver={onVolver} onContinuar={onConfirmar} disabled={false}/>
  </section>;
}
export function CitaConfirmada({cita,onInicio,onMisCitas}) {
  return <section className="view" aria-labelledby="titulo-exito"><span className="eyebrow">P12 · ESTADOS / MENSAJES</span>
    <div className="confirmation-panel"><div className="success-icon" aria-hidden="true">✓</div><h1 id="titulo-exito">¡Cita confirmada con éxito!</h1>
      <p role="status">Tu cita de demostración quedó guardada en este navegador.</p><dl className="appointment-summary"><dt>Servicio</dt><dd>{cita.servicio}</dd><dt>Cita</dt><dd data-testid="appointment-code">{cita.id}</dd><dt>Profesional</dt><dd>{cita.profesional}</dd><dt>Fecha</dt><dd>{formatoFecha(cita.fecha)}</dd><dt>Hora</dt><dd>{cita.hora}</dd></dl>
      <div className="actions"><button type="button" className="btn" onClick={onInicio}>Agendar otra cita</button><button type="button" className="btn accent-btn" onClick={onMisCitas}>Ver mis citas</button></div>
    </div></section>;
}
