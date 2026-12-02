import React from 'react';
export function Pasos({paso}) {
  return <ol className="stepper" aria-label="Pasos de agendamiento">
    {['Servicio','Fecha y hora','Confirmar'].map((t,i) => <li key={t} aria-current={paso===i+1?'step':undefined}><span>{i+1}</span>{t}</li>)}
  </ol>;
}
export function Acciones({onVolver,onContinuar,disabled,id,texto='Continuar'}) {
  return <div className="actions"><button type="button" className="text-link" onClick={onVolver}>Volver</button>
    <button type="button" id={id} className="btn" disabled={disabled} onClick={onContinuar}>{texto}</button></div>;
}
export function formatoFecha(fecha) {
  return new Intl.DateTimeFormat('es-CO',{dateStyle:'long'}).format(new Date(`${fecha}T12:00:00`));
}
