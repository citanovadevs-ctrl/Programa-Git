# CitaNOVA React

## Evidencia GA7-220501096-AA4-EV03

Componente front-end del proyecto formativo.

### Aprendices

- Fredy Alberto Castañeda Ramírez
- Andrey Yamá Manihuari

Ficha: 3336091 - SENA ADSO
Instructor: Julián Pirabán

## Alcance funcional

- P05: selección de servicios.
- P06: selección del profesional.
- P07: selección de fecha y horario.
- Revisión de los datos del agendamiento.
- P12: confirmación exitosa de la cita.
- P08: consulta, detalle y filtros de citas.
- Validación de horarios ocupados.
- Persistencia mediante localStorage.
- Diseño responsive.

El módulo utiliza datos académicos de demostración.
No realiza reservas reales ni conexiones con MySQL.
No incluye cancelación ni reprogramación.

## Tecnologías verificadas

- React 19.2.0
- Vite 7.3.8
- Node.js 22.23.5
- npm 10.9.9
- JavaScript, JSX y CSS
- Git y GitHub

## Instalación y ejecución

Desde la carpeta citanova-react:

    npm ci
    npm test
    npm run build
    npm run dev

Abrir http://127.0.0.1:5173/

No se requiere iniciar Tomcat ni MySQL.

## Resultados de calidad

- Pruebas unitarias: 13 aprobadas, 0 fallidas.
- Etapas funcionales manuales: 10 verificadas.
- Pruebas Selenium E2E: 10 aprobadas, 0 fallidas.
- Tiempo de ejecución E2E: 42,014 segundos.
- Capturas automáticas: 14.
- Responsive: emulación de 390 x 844 px.
- Última auditoría npm: 0 vulnerabilidades detectadas.
- Compilación Vite: exitosa.

Las pruebas unitarias, manuales y E2E corresponden
a niveles de validación complementarios.

## Trabajo colaborativo

Andrey: componente P05, pruebas de catálogo y evidencias.

Fredy: componentes de agendamiento, integración,
validaciones, seguridad y automatización E2E.

## Automatización y evidencias

Código de automatización:
../citanova-automation-react/

Resultados de Andrey:
../evidencias/Capturas_P05/

Resultados automatizados:
../evidencias/Resultados_E2E_React/

Registro de pruebas P05:
docs/RESULTADOS_P05.md

Alcance del agendamiento:
docs/ALCANCE_FREDY.md

## Repositorio

https://github.com/citanovadevs-ctrl/Programa-Git
