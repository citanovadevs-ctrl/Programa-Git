# Registro de pruebas de Andrey — P05

Completar después de ejecutar. No marcar pruebas que no se hayan realizado.

Fecha: 2026-12-01
Node/npm: Node v26.14.0 / npm 11.21.3
Navegador: Google Chrome (vista escritorio y móvil 390 px)

| Caso | Esperado | Obtenido | Estado |
|---|---|---|---|
| P05-01 | Tres servicios; Continuar deshabilitado | Se muestran tres tarjetas de servicios y el botón Continuar está deshabilitado inicialmente en botón de color gris | Aprobado |
| P05-02 | Manicure seleccionado y Continuar habilitado | Tarjeta de servicio seleccionada resaltada, resumen actualizado y botón Continuar habilitado en un botón de color azul | Aprobado |
| P05-03 | Cambiar servicio mantiene selección única | Al seleccionar otro servicio se desmarca el anterior, se actualiza el resumen y permanece selección única | Aprobado |
| P05-04 | Resumen muestra servicio elegido; volver conserva selección | Al confirmar con Continuar se muestra ventana "Resumen de servicio" seleccionado con el servicio elegido, tiempo y precio | Aprobado |
| P05-05 | Volver y regresar a P05 funciona | Al seleccionar volver a servicios, quedamos en la ventana Seleccionar servicios | Aprobado |
| P05-06 | Una columna a 390 px, sin desplazamiento horizontal | Vista móvil de 390 px x 844px adaptada en una columna sin desbordamiento horizontal | Aprobado |
| P05-07 | npm test: tres pruebas lógicas aprobadas | `npm test` ejecutado con `tests 3`, `pass 3`, `fail 0` | Aprobado |
| P05-08 | npm run build: compilación correcta | `npm run build` compiló correctamente con Vite (`✓ built in 732ms`) | Aprobado |

Capturas: enviar a Fredy con nombres P05-01.png, etc. No subir credenciales ni información personal.
