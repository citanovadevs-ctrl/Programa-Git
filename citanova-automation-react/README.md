# CitaNOVA React · Automatización E2E v1.0.0
Evidencia GA7-220501096-AA4-EV03. Basada en el módulo React integrado (commit de referencia 6961f9f), no en el WAR anterior.

## Ejecución
1. En una consola Git Bash dentro de `citanova-react`, ejecutar `npm run dev` y mantener Vite abierto en `http://127.0.0.1:5173/`.
2. Abrir CMD en esta carpeta. Verificar `mvn -version` (Java 17+; JDK 21 recomendado) y tener Chrome instalado.
3. Ejecutar `run-tests.bat` o `mvn clean test -DbaseUrl=http://127.0.0.1:5173/ -Dheadless=false`.
4. Revisar `target/reporte-citanova.html`, `target/surefire-reports/` (TXT/XML) y `target/evidencias/`. Para el informe compartir el ZIP de `target` completo. No ejecutar `serenity:aggregate`.

Selenium Manager resuelve el driver si está disponible y tiene acceso a las descargas requeridas. Cada prueba abre una sesión temporal independiente de Chrome; las reservas manuales no se modifican. No se borra el almacenamiento de tu navegador habitual. Las citas se generan por la interfaz con una fecha futura proporcionada por la aplicación y se descartan al cerrar cada perfil temporal. No usa MySQL ni Tomcat. CP-10 verifica ancho de viewport y ausencia de desbordamiento horizontal en emulación, no un dispositivo físico. Historial muestra todas las citas; Canceladas verifica el estado vacío (no prueba cancelación). No se incluyen cancelación ni reprogramación.

## Casos previstos
CP-01 catálogo; CP-02 selección obligatoria y única; CP-03 profesional; CP-04 fecha/horario y revisión; CP-05 confirmación; CP-06 consulta/detalle; CP-07 persistencia; CP-08 bloqueo de horario; CP-09 filtros; CP-10 responsive.

Cada caso registra su resultado y captura final, también ante fallo cuando el navegador está disponible. CP-09 y CP-10 añaden capturas intermedias. El HTML se genera al terminar la clase; el XML de Surefire constituye el registro técnico de la ejecución. No se suministran resultados simulados. Primera ejecución real verificada: 10 pruebas aprobadas, 0 fallos, 0 errores y 0 omitidas. Tiempo Surefire: 42,014 segundos. Las pruebas son independientes, aunque su orden facilita leer el reporte.
