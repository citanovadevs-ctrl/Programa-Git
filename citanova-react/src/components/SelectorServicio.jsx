import React from 'react';
import { PROFESIONALES_PREVIA, buscarServicio } from '../data/servicios.js';

/** P05: componente controlado. El padre conserva la selección para el siguiente paso. */
export default function SelectorServicio({ servicios, servicioId, onSeleccionar, onContinuar, onVolver }) {
  const seleccionado = buscarServicio(servicioId, servicios);

  return (
    <section className="view" aria-labelledby="titulo-servicio">
      <span className="eyebrow">P05 · SELECCIÓN DE SERVICIO</span>
      <h1 id="titulo-servicio">Selecciona tu servicio</h1>
      <ol className="stepper" aria-label="Pasos de agendamiento">
        <li aria-current="step"><span>1</span>Servicio</li>
        <li><span>2</span>Fecha y hora</li>
        <li><span>3</span>Confirmar</li>
      </ol>
      <div className="selection-grid" role="group" aria-label="Servicios disponibles">
        {servicios.map(servicio => (
          <button key={servicio.id} type="button"
            className={`selection-card ${servicio.id === servicioId ? 'selected' : ''}`}
            aria-pressed={servicio.id === servicioId}
            data-service-id={servicio.id}
            onClick={() => onSeleccionar(servicio.id)}>
            <span className="select-check" aria-hidden="true">{servicio.id === servicioId ? '✓' : ''}</span>
            <span className="service-icon" aria-hidden="true">{servicio.icono}</span>
            <span className="service-name">{servicio.nombre}</span>
            <span className="service-meta">{servicio.duracion} - {servicio.precio}</span>
          </button>
        ))}
      </div>
      <h2 className="subsection-title">Profesional</h2>
      <div className="preview-professionals">
        {PROFESIONALES_PREVIA.map(profesional => (
          <article key={profesional.id}>
            <strong>{profesional.nombre}</strong>
            <span>{profesional.disponibilidad}</span>
          </article>
        ))}
      </div>
      <p className="hint">Disponibilidad ilustrativa. Podrás seleccionar tu profesional en el siguiente paso.</p>
      <p role="status" className="selection-status" data-testid="selection-status">
        {seleccionado ? `Servicio seleccionado: ${seleccionado.nombre}` : 'Selecciona un servicio para continuar.'}
      </p>
      <div className="actions">
        <button type="button" className="text-link" onClick={onVolver}>Volver</button>
        {/* Evita avanzar sin un servicio válido, incluso si el estado cambia. */}
        <button id="serviceContinue" type="button" className="btn" disabled={!seleccionado}
          onClick={() => seleccionado && onContinuar(seleccionado)}>Continuar</button>
      </div>
    </section>
  );
}
