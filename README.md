# Parlons · francés hablado

App personal y gratuita para aprender francés hablando. Especificación: [`ESPECIFICACION.md`](ESPECIFICACION.md). Reglas del proyecto: [`CLAUDE.md`](CLAUDE.md).

## Estado

| Fase | Estado |
|---|---|
| 0 · Base (PWA, navegación, tema visual) | ✅ Lista |
| 1 · MVP de estudio | Pendiente |
| 2 · Tutor IA | Pendiente |
| 3 · Progreso y extras | Opcional |
| 4 · Pronunciación con Whisper | Opcional |

## Comandos

```bash
npm install        # una vez
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm test           # tests
npm run lint       # revisión de estilo
npm run build      # build de producción en dist/
npm run preview    # sirve dist/ con el service worker activo (http://localhost:4173)
npm run icons      # regenera los iconos desde public/logo.svg
```

## Probar en el móvil (HTTPS)

El micrófono y el modo sin conexión solo funcionan con HTTPS o `localhost`. Una IP local por HTTP (`http://192.168.x.x`) **no sirve**.

1. Crea un repositorio en GitHub y sube el proyecto a la rama `main`.
2. En el repositorio: **Settings › Pages › Source: GitHub Actions**.
3. Cada `push` a `main` ejecuta lint, tests y build, y publica en `https://<usuario>.github.io/<repositorio>/`.
4. Abre esa dirección en Chrome para Android › menú ⋮ › **Instalar app** (o **Agregar a la pantalla principal**).
5. Abre la app una vez con conexión, activa el modo avión y vuelve a abrirla: debe cargar igual.
6. En **Inicio › ⚙️ Ajustes** verás qué funciones admite tu navegador (HTTPS, reconocimiento de voz, voz francesa, modo sin conexión).

## Estructura

```
content/            contenido de aprendizaje en JSON (marcado "pending" hasta revisarlo)
src/components/     piezas de interfaz (navegación, etiquetas de color + icono + texto)
src/platform/       detección de HTTPS, voz y conexión
src/screens/        Inicio, Vocabulario, Hablar, Escucha, Progreso, Ajustes
src/theme/visual.ts colores por categoría, género y semáforo (§5 de la spec)
src/types.ts        modelo de datos (§6 de la spec)
```

## Claves de IA

Solo en `.env.local` (ignorado por Git). No hacen falta hasta la Fase 2.
