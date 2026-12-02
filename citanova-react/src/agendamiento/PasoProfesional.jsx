import React from 'react';
import { profesionalesPara } from './reglas.js';
import { Pasos, Acciones } from './comunes.jsx';

/** P06: conserva el servicio elegido en P05 y permite seleccionar un profesional. */
export default function PasoProfesional({ servicio, profesionalId, onSeleccionar, onVolver, onContinuar }) {
  const opciones = [...profesionalesPara(servicio.id), {id:'pro3', nombre:'Cualquiera disponible', iniciales:'CD'}];
  const valido = opciones.some(p => p.id === profesionalId);
  return <section className="view" aria-labelledby="titulo-profesional">
    <span className="eyebrow">P06 · SELECCIÓN DE PROFESIONAL</span>
    <h1 id="titulo-profesional">Selecciona tu profesional</h1><Pasos paso={1}/>
    <div className="summary-card"><strong>Servicio elegido</strong><p>{servicio.nombre} · {servicio.duracion} · {servicio.precio}</p></div>
    <h2 className="subsection-title">Profesional</h2>
    <div className="selection-grid" role="group" aria-label="Profesionales disponibles">
      {opciones.map(p => <button type="button" key={p.id} data-professional-id={p.id}
        className={`selection-card ${profesionalId === p.id ? 'selected' : ''}`} aria-pressed={profesionalId === p.id} onClick={() => onSeleccionar(p.id)}>
        <span className="select-check" aria-hidden="true">{profesionalId === p.id ? '✓' : ''}</span>
        <span className="professional-avatar">{p.iniciales}</span><span className="service-name">{p.nombre}</span>
        <span className="service-meta">{p.id === 'pro3' ? 'Primera opción libre' : 'Disponibilidad de demostración'}</span>
      </button>)}
    </div><p className="hint">Los profesionales y servicios son datos de demostración.</p>
    <Acciones onVolver={onVolver} onContinuar={onContinuar} disabled={!valido} id="professionalContinue"/>
  </section>;
}
