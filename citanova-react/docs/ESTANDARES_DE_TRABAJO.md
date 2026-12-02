# Estándares de trabajo para CitaNOVA

## Nomenclatura

- Variables y funciones JavaScript: `camelCase`.
- Clases o constructores: `PascalCase` cuando aplique.
- Constantes globales: `UPPER_SNAKE_CASE` cuando sean valores inmutables compartidos.
- Clases CSS: nombres descriptivos en minúscula y separados por guion.
- Archivos: nombres descriptivos, sin espacios ni caracteres especiales.

## Formato

- Indentación consistente de 2 espacios en HTML, CSS y JavaScript.
- Una responsabilidad principal por función.
- Evitar duplicación de lógica y estilos.
- Comentarios solo cuando expliquen reglas de negocio o decisiones que no sean evidentes en el código.

## Git

- Rama principal: `main`.
- Commits pequeños y descriptivos.
- No incluir contraseñas, tokens, variables de entorno ni archivos temporales.
- Revisar `git status` antes de cada commit.
- Ejecutar `git pull` antes de comenzar trabajo colaborativo cuando el repositorio ya tenga cambios remotos.
