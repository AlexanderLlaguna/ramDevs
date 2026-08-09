# RAM DEVs - Base del sistema (Semanas 4 a 6)

Proyecto académico de una plataforma educativa para cursos online de informática,
programación y tecnología.

## Abrir en Visual Studio Code

1. Descomprimí la carpeta `RAM_DEVs`.
2. Abrila en Visual Studio Code desde **Archivo > Abrir carpeta**.
3. Instalá la extensión **Live Server** si todavía no la tenés.
4. Hacé clic derecho sobre `index.html` y elegí **Open with Live Server**.

## Estructura

```text
RAM_DEVs/
├── index.html
├── cursos.html
├── comunidad.html
├── acceso.html
├── mis-cursos.html
├── css/
│   └── estilos.css
└── js/
    ├── app.js
    └── firebase-config.example.js
```

## Qué incluye esta base

- HTML5 semántico.
- Bootstrap 5.3.8 mediante CDN.
- CSS personalizado y diseño responsive.
- Navegación entre las páginas principales.
- Catálogo con búsqueda y filtros básicos en JavaScript.
- Formularios visuales de acceso y registro.
- Panel visual de cursos del estudiante.
- Archivo de ejemplo para la configuración inicial de Firebase.

No incluye todavía pagos reales, compras, progreso persistente ni paneles completos
de instructor o administrador. Esas funciones corresponden a etapas posteriores.

## Configurar Firebase

1. Creá el proyecto y registrá una aplicación web en Firebase.
2. Copiá `js/firebase-config.example.js` como `js/firebase-config.js`.
3. Reemplazá los valores `TU_...` con la configuración entregada por Firebase.
4. No publiques contraseñas, claves privadas ni cuentas de servicio.

La configuración web de Firebase identifica el proyecto, pero la seguridad real debe
controlarse mediante Authentication y reglas de Firestore.

## Flujo Git acordado por RAM DEVs

No trabajar directamente en `main`.

```bash
git switch develop
git pull
git switch -c feature/base-sistema
```

Después de trabajar:

```bash
git add .
git commit -m "Crear base responsive de RAM DEVs"
git push -u origin feature/base-sistema
```

Luego se crea un Pull Request hacia `develop`. `main` queda reservada para versiones
estables y revisadas.
