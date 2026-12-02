@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
echo CitaNOVA React - GA7-220501096-AA4-EV03
 echo Mantenga Vite activo en http://127.0.0.1:5173/
call mvn clean test -DbaseUrl=http://127.0.0.1:5173/ -Dheadless=false
set "RESULT=%ERRORLEVEL%"
if exist "target\reporte-citanova.html" start "" "%CD%\target\reporte-citanova.html"
echo Resultado Maven: %RESULT%
echo Consulte target\surefire-reports y target\evidencias.
exit /b %RESULT%
