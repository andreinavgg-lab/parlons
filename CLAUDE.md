# CLAUDE.md — Instrucciones del proyecto

## Qué es
App personal y GRATUITA para aprender francés practicando al hablar: conversación con un tutor IA, corrección de pronunciación y gramática, y vocabulario con repetición espaciada.
Es solo para uso personal. No se publica en tiendas de apps.
La especificación completa está en `ESPECIFICACION.md`. Léela antes de escribir código.

## Idioma
- Interfaz (textos de pantalla): español neutro. Evita modismos chilenos o regionales.
- Contenido de aprendizaje: francés, con explicaciones breves en español.
- Código, nombres de variables, comentarios técnicos y commits: inglés.

## Stack obligatorio
- Vite + React + TypeScript
- PWA con `vite-plugin-pwa` (instalable en el móvil desde el navegador)
- Estado: Zustand
- Persistencia local: Dexie (IndexedDB)
- Voz: Web Speech API (`SpeechRecognition` y `speechSynthesis`, idioma `fr-FR`)
- IA: adaptador intercambiable en `src/ai/` (Gemini, Groq, Ollama o modo sin IA)
- Tests: Vitest + Testing Library

## Reglas de costo (no negociables)
- No añadir servicios, SDK ni APIs de pago.
- Si una librería o servicio pide pago, detente y pregúntame antes.
- Las claves de API van en `.env.local` (ignorado por git). Nunca en el código ni en commits.

## Reglas de calidad
1. Cada lógica nueva (repetición espaciada, puntuación de pronunciación, lectura de lecciones, adaptador de IA) lleva tests unitarios.
2. El contenido de lecciones y vocabulario vive en `/content` como JSON. No lo escribas dentro del código.
3. Mobile first: la app debe verse bien desde 360 px de ancho.
4. Accesibilidad: el color nunca es el único indicador. Acompaña cada color con icono o texto.
5. Diseño visual original. No copies marcas, avatares, textos ni recursos de Praktika ni de otras apps.
6. Antes de dar una tarea por terminada, ejecuta `npm run lint`, `npm test` y `npm run build`. Muestra el resultado.

## Trabajo por fases
- Trabaja una fase a la vez, según `ESPECIFICACION.md`, sección 3.
- Al terminar una fase, explica cómo probarla en el móvil y espera mi confirmación antes de empezar la siguiente.
- Si una decisión cambia el alcance, pregúntame antes de implementarla.

## Comandos
- `npm run dev`: servidor de desarrollo
- `npm test`: tests
- `npm run lint`: revisión de estilo
- `npm run build`: build de producción

## Limitaciones conocidas que debes respetar
- El reconocimiento de voz del navegador no es un evaluador fonético. Compara palabras, no sonidos. Déjalo indicado en la UI como "Puntuación orientativa".
- Firefox no soporta reconocimiento de voz. Recomienda Chrome (Android o escritorio).
- Safari en iOS tiene soporte parcial. Detecta la falta de soporte y muestra un mensaje claro.
- El micrófono y el service worker solo funcionan en HTTPS o `localhost`. Para probar en el móvil, usa un despliegue HTTPS, no una IP local por HTTP.
- En Chrome, el reconocimiento de voz envía el audio a servidores de Google. Avísalo en ajustes; no lo presentes como privado.
- El contenido de francés generado (frases, traducciones, conjugaciones) debe marcarse como "pendiente de revisión" hasta que yo lo confirme.
