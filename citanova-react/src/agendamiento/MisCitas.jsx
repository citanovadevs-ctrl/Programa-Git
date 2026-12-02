import React, {useState} from 'react';
import { filtrarCitas } from './reglas.js';
import { formatoFecha } from './comunes.jsx';
/** P08: consulta las citas de demostración, incluso tras recargar el navegador. */
export default function MisCitas({citas,onNueva}) {
  const [filtro,setFiltro]=useState('proximas');
  const [detalle,setDetalle]=useState(null);
  const items=filtrarCitas(citas,filtro);
  return <section className="view" aria-labelledby="titulo-citas"><span className="eyebrow">P08 · MIS CITAS</span><h1 id="titulo-citas">MIS CITAS</h1>
    <div className="filter-tabs" role="group" aria-label="Filtro de citas">
      {[['proximas','Próximas'],['historial','Historial'],['canceladas','Canceladas']].map(([id,t])=><button type="button" key={id} aria-pressed={filtro===id} onClick={()=>{setFiltro(id);setDetalle(null);}}>{t}</button>)}
    </div><div className="appointment-list">{items.length===0?<p role="status">No hay citas para este filtro.</p>:items.map(c=><article key={c.id} data-appointment-id={c.id} className="appointment-card">
      <div><h2>{c.servicio}</h2><p>{c.profesional} · {formatoFecha(c.fecha)} · {c.hora}</p><span className="status-pill">{c.estado}</span> <small>{c.id}</small></div>
      <button type="button" className="text-link" aria-expanded={detalle===c.id} onClick={()=>setDetalle(detalle===c.id?null:c.id)}>Ver detalle</button>
      {detalle===c.id&&<div className="appointment-detail"><p>Duración: {c.duracionMin} min · Valor: {c.precio}</p><p>Registro local de demostración.</p></div>}
    </article>)}</div><p className="hint">Este alcance no incluye cancelación ni reprogramación.</p><button className="btn" type="button" onClick={onNueva}>Nueva cita</button>
  </section>;
}
