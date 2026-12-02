import React, {useState} from 'react';
import SelectorServicio from './components/SelectorServicio.jsx';
import {SERVICIOS,buscarServicio} from './data/servicios.js';
import PasoProfesional from './agendamiento/PasoProfesional.jsx';
import PasoHorario from './agendamiento/PasoHorario.jsx';
import {RevisarCita,CitaConfirmada} from './agendamiento/Confirmacion.jsx';
import MisCitas from './agendamiento/MisCitas.jsx';
import {manana, asignarProfesional, crearCita, leerCitas, guardarCitas} from './agendamiento/reglas.js';
import './agendamiento/agendamiento.css';

export default function App() {
  const [vista,setVista]=useState('p05');
  const [servicioId,setServicioId]=useState(null);
  const [profesionalId,setProfesionalId]=useState(null);
  const [fecha,setFecha]=useState(manana);
  const [hora,setHora]=useState(null);
  const [citas,setCitas]=useState(()=>{try{return leerCitas(window.localStorage);}catch{return [];}});
  const [confirmada,setConfirmada]=useState(null);
  const [error,setError]=useState('');
  const servicio=buscarServicio(servicioId);
  const profesional=asignarProfesional({servicio,profesionalId,fecha,hora,citas});
  function ir(destino){setError('');setVista(destino);window.scrollTo(0,0);}
  function nueva(){setServicioId(null);setProfesionalId(null);setFecha(manana());setHora(null);setConfirmada(null);ir('p05');}
  function seleccionarServicio(id){if(id!==servicioId){setServicioId(id);setProfesionalId(null);setHora(null);}}
  function seleccionarProfesional(id){if(id!==profesionalId){setProfesionalId(id);setHora(null);}}
  function cambiarFecha(valor){setFecha(valor);setHora(null);}
  function consultar(){try{setCitas(leerCitas(window.localStorage));ir('p08');}catch{setError('No fue posible leer las citas locales.');}}
  function confirmar(){
    // Relee el almacenamiento antes de confirmar y valida nuevamente la disponibilidad.
    try {
      const actuales=leerCitas(window.localStorage);
      const cita=crearCita({servicio,profesionalId,fecha,hora,citas:actuales},`CN-${crypto.randomUUID().slice(0,8).toUpperCase()}`);
      guardarCitas(window.localStorage,[cita,...actuales]);
      setCitas([cita,...actuales]);setConfirmada(cita);ir('p12');
    }catch(e){setError(e.message || 'No fue posible guardar la cita local.');}
  }
  return <><header className="site-header"><div className="nav-shell"><div className="brand"><img src={`${import.meta.env.BASE_URL}citanova-mark.svg`} alt="" width="34" height="34"/><div><strong>CitaNOVA</strong><small>Gestión inteligente de citas</small></div></div>
    <nav className="booking-nav" aria-label="Navegación principal"><button className="text-link" onClick={nueva}>Agendar</button><button className="text-link" onClick={consultar}>Mis citas</button></nav></div></header>
    <main className="page-shell"><p className="demo-notice">Entorno académico · datos y reservas locales de demostración</p>
      {error&&vista!=='revision'&&<p role="alert" className="validation">{error}</p>}
      {vista==='inicio'&&<section className="view"><h1>Agendar una cita</h1><p>Selecciona un servicio para iniciar una reserva de demostración.</p><button className="btn" onClick={nueva}>Seleccionar servicio</button></section>}
      {vista==='p05'&&<SelectorServicio servicios={SERVICIOS} servicioId={servicioId} onSeleccionar={seleccionarServicio} onContinuar={s=>buscarServicio(s.id)&&ir('p06')} onVolver={()=>ir('inicio')}/>}
      {vista==='p06'&&servicio&&<PasoProfesional servicio={servicio} profesionalId={profesionalId} onSeleccionar={seleccionarProfesional} onVolver={()=>ir('p05')} onContinuar={()=>ir('p07')}/>}
      {vista==='p07'&&servicio&&<PasoHorario servicio={servicio} profesionalId={profesionalId} fecha={fecha} hora={hora} citas={citas} onFecha={cambiarFecha} onHora={setHora} onVolver={()=>ir('p06')} onContinuar={()=>ir('revision')}/>}
      {vista==='revision'&&servicio&&<RevisarCita servicio={servicio} profesional={profesional?.nombre??'Horario pendiente de verificar'} fecha={fecha} hora={hora} onVolver={()=>ir('p07')} onConfirmar={confirmar} error={error}/>}
      {vista==='p12'&&confirmada&&<CitaConfirmada cita={confirmada} onInicio={nueva} onMisCitas={consultar}/>}
      {vista==='p08'&&<MisCitas citas={citas} onNueva={nueva}/>}
    </main><footer className="footer-shell"><strong>CitaNOVA</strong><span>GA7-220501096-AA4-EV03 · Agendamiento React</span></footer></>;
}
