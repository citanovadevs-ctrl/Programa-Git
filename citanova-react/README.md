# CitaNOVA React · contribución P05

GA7-220501096-AA4-EV03. Base inicial para Andrey: selección de servicio. Conserva nombres, precios, duración, paleta e indicador de pasos de la EV05. Catálogo ilustrativo, sin API, sin MySQL y sin reservas reales. P06, P07, P12 y P08 no están implementadas en esta base. La pantalla temporal de resumen solo comprueba el contrato del componente.

## Ejecutar

Node.js 22.12 o superior (recomendado Node 22 LTS actualizado), npm y Git. Desde esta carpeta:

```bash
npm install
npm test
npm run build
npm run dev
```

Abrir http://localhost:5173/; Ctrl+C detiene Vite. Si el puerto está ocupado, cerrar la instancia anterior. `npm install` crea `package-lock.json`: incluirlo en Git. No subir `node_modules` ni `dist`. No se requieren Tomcat ni MySQL.

## Verificación

- P05 muestra tres tarjetas y Continuar deshabilitado inicialmente.
- Seleccionar Manicure: tarjeta marcada, mensaje y botón habilitado.
- Cambiar a Corte de cabello: solo una tarjeta seleccionada.
- Continuar: resumen con el servicio correcto; Volver a servicios conserva la selección.
- Volver: entrada de prueba; Seleccionar servicio retorna a P05.
- Responsive: en modo dispositivo 390 px, una columna sin desplazamiento horizontal.
- `npm test` verifica la lógica de catálogo (no sustituye las pruebas visuales).

## Contrato de integración

`SelectorServicio({ servicios, servicioId, onSeleccionar, onContinuar, onVolver })`: `servicioId` es el ID de catálogo o null; `onSeleccionar(id)` cambia estado; `onContinuar(servicio)` recibe el objeto seleccionado; `onVolver()` delega navegación. El padre deberá sustituir la vista de resumen por P06 y reiniciar las selecciones dependientes cuando cambie el servicio. Los identificadores srv1–srv3 son de demostración, no IDs de MySQL.

## Versionamiento

Rama `andrey-react-servicios` a partir de `origin/dev`. Usar el repositorio existente https://github.com/citanovadevs-ctrl/Programa-Git. No crear otro repositorio ni modificar backend-jdbc o citanova-web. PR con base `dev` y compare `andrey-react-servicios`. Registrar la ejecución real en `docs/RESULTADOS_P05.md`.
