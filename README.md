# Keisy · Flores & Detalles 🌸

Página de presentación para la floristería **Flores & Detalles Keisy** (Grecia Centro, Alajuela).

## Correr en local

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Subir a Vercel

Opción 1 (más fácil):
1. Sube esta carpeta a un repositorio de GitHub.
2. En vercel.com → "Add New Project" → importa el repo.
3. Vercel detecta Vite automáticamente. Dale "Deploy" y listo.

Opción 2 (CLI):
```bash
npm i -g vercel
vercel
```

## Editar contenido

- **Número de WhatsApp e Instagram:** arriba de `src/App.jsx` (constantes `WHATSAPP` e `INSTAGRAM`).
- **Fotos:** carpeta `public/img/`. Para cambiar la galería, edita el arreglo `RAMOS` en `src/App.jsx`.
- **Colores y tipografía:** variables al inicio de `src/index.css`.
- **Logo / favicon:** `public/logo.svg`.
