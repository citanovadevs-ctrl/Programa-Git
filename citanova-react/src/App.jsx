import React, { useState } from 'react';
import SelectorServicio from './components/SelectorServicio.jsx';
import { SERVICIOS, buscarServicio } from './data/servicios.js';

export default function App() {
  const [vista, setVista] = useState('p05');
  const [servicioId, setServicioId] = useState(null);
  const servicio = buscarServicio(servicioId);

  // El contenedor es un banco de pruebas de P05; no implementa el agendamiento completo.
  function continuar(servicioElegido) {
    if (buscarServicio(servicioElegido.id)) setVista('resumen');
  }

  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <div className="brand">
            <img src={`${import.meta.env.BASE_URL}citanova-mark.svg`} alt="" width="34" height="34" />
            <div><strong>CitaNOVA</strong><small>Gestión inteligente de citas</small></div>
          </div>
          <span className="nav-label">Agendar</span>
        </div>
      </header>
      <main className="page-shell">
        {vista === 'p05' && <SelectorServicio servicios={SERVICIOS} servicioId={servicioId}
          onSeleccionar={setServicioId} onContinuar={continuar} onVolver={() => setVista('inicio')} />}
        {vista === 'inicio' && <section className="view demo-panel">
          <span className="eyebrow">Punto de entrada de prueba</span>
          <h1>Agendar una cita</h1>
          <p>Demostración del componente P05. No se realizan reservas reales.</p>
          <button className="btn" onClick={() => setVista('p05')}>Seleccionar servicio</button>
        </section>}
        {vista === 'resumen' && servicio && <section className="view demo-panel" aria-labelledby="titulo-resumen">
          <span className="eyebrow">P05 · salida del componente</span>
          <h1 id="titulo-resumen">Servicio seleccionado</h1>
          <div className="summary-card"><h2>{servicio.nombre}</h2><p>{servicio.duracion} · {servicio.precio}</p></div>
          <p>Selección recibida correctamente. Esta vista temporal verifica el dato que se enviará a P06; aún no reserva una cita.</p>
          <button className="btn" onClick={() => setVista('p05')}>Volver a servicios</button>
        </section>}
      </main>
      <footer className="footer-shell"><strong>CitaNOVA</strong><span>GA7-220501096-AA4-EV03 · Prototipo React P05</span></footer>
    </>
  );
}
