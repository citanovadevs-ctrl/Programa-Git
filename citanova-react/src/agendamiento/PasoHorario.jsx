import React from 'react';
import { HORARIOS, fechaLocal, fechaValida, asignarProfesional } from './reglas.js';
import { Pasos, Acciones } from './comunes.jsx';

/** P07: el calendario y la entrada de fecha comparten el mismo estado. */
export default function PasoHorario({ servicio, profesionalId, fecha, hora, citas, onFecha, onHora, onVolver, onContinuar }) {
  const ahora = new Date();
  const base = new Date(`${fechaValida(fecha,ahora) ? fecha : fechaLocal(ahora)}T12:00:00`);
  const y = base.getFullYear(), m = base.getMonth();
  const offset = (new Date(y,m,1).getDay()+6)%7;
  const dias = new Date(y,m+1,0).getDate();
  const disponible = h => Boolean(asignarProfesional({servicio,profesionalId,fecha,hora:h,citas,ahora}));
  return <section className="view" aria-labelledby="titulo-horario">
    <span className="eyebrow">P07 · FECHA Y HORA</span><h1 id="titulo-horario">Selecciona fecha y hora</h1><Pasos paso={2}/>
    <div className="schedule-card">
      <div><h2>{new Intl.DateTimeFormat('es-CO',{month:'long',year:'numeric'}).format(base)}</h2>
        <div className="calendar-grid" aria-label="Calendario">
          {['L','M','M','J','V','S','D'].map((d,i)=><span key={`dia${i}`}>{d}</span>)}
          {Array.from({length:offset},(_,i)=><span key={`v${i}`}/>)}
          {Array.from({length:dias},(_,i)=>{ const iso=fechaLocal(new Date(y,m,i+1));return <button type="button" key={iso}
            data-calendar-date={iso} disabled={!fechaValida(iso,ahora)} aria-label={iso} aria-pressed={fecha===iso} onClick={()=>onFecha(iso)}>{i+1}</button>;})}
        </div>
        <label className="date-label" htmlFor="appointmentDate">Fecha</label>
        <input id="appointmentDate" type="date" min={fechaLocal(ahora)} value={fecha} onChange={e=>onFecha(e.target.value)} />
        {!fechaValida(fecha,ahora)&&<p role="alert" className="validation">Selecciona una fecha válida, no anterior a hoy.</p>}
      </div>
      <div><h2>Horarios disponibles</h2><div className="time-grid" role="group" aria-label="Horarios disponibles">
        {HORARIOS.map(h=><button key={h} type="button" data-time={h} aria-pressed={hora===h} disabled={!disponible(h)} onClick={()=>onHora(h)}>{h}</button>)}
      </div><p className="hint">Horarios simulados. Los horarios vencidos u ocupados localmente se deshabilitan.</p>
      {fechaValida(fecha,ahora)&&!HORARIOS.some(disponible)&&<p role="status">No hay horarios disponibles para esta fecha.</p>}</div>
    </div><Acciones id="confirmAppointment" onVolver={onVolver} onContinuar={onContinuar} disabled={!disponible(hora)}/>
  </section>;
}
