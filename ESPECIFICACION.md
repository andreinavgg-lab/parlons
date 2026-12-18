# Especificación: app personal para aprender francés

## 1. Objetivo
App gratuita, solo para uso personal, que enseña francés con práctica hablada:
- conversación con un tutor IA por texto y voz,
- corrección de pronunciación (orientativa) y de gramática,
- vocabulario con repetición espaciada,
- lecciones con esquemas visuales (colores e iconos) para aprendizaje visual.

## 2. Análisis de referencia: Praktika

Praktika es una app de tutor IA para practicar idiomas hablando. Su ficha en Google Play la describe con avatares IA con acentos regionales, más de 1.000 lecciones, temas de rol y métricas de fluidez. El francés está entre sus idiomas.

| Función | Praktika | Nuestra versión |
|---|---|---|
| Tutor IA | Avatares propios con acentos | Tutor IA por texto y voz del sistema (fr-FR). Sin avatares propios. |
| Escenarios de rol | Unos 40 temas | 7 escenarios iniciales, cada uno con su icono |
| Corrección | Pronunciación, gramática, vocabulario en tiempo real | Pronunciación por palabra (orientativa) y gramática vía IA |
| Lecciones | Más de 1.000 | Lecciones A1 a B1 en JSON propio, que crecen con el tiempo |
| Racha y progreso | Sí | Racha, XP y mapa de niveles con semáforo |
| Explicaciones en tu idioma | Sí | Interruptor "explicaciones en español" |
| Subir fotos o PDF | Sí | Fase 3, opcional |
| Descargar lecciones | PDF | Fase 3 |
| Cuentas, pagos, B2B | Sí | No. Sin cuentas. Datos solo en tu dispositivo. |

Lo que tomamos del concepto: hablar primero, corregir al instante, sesiones cortas y escenarios de rol.
Lo que no copiamos: avatares, textos, marca ni contenido de Praktika. Todo lo nuestro es original.

## 3. Alcance por fase

### Fase 0: base (1 sesión)
- Proyecto Vite + React + TS, PWA instalable, tests y lint configurados.
- Navegación inferior con 5 pestañas: Inicio, Vocabulario, Hablar, Escucha, Progreso.
- Tema visual (sección 5).
- Repositorio Git con `.gitignore` que excluye `.env.local`.
- Criterio: la app se instala en Android desde Chrome y abre sin conexión. Para probarla en el móvil, se sirve por HTTPS (ver sección 10): el micrófono y el service worker no funcionan en HTTP.

### Fase 1: MVP de estudio
- Onboarding de nivel: 10 preguntas de opción múltiple, resultado A1, A2, B1 o B2.
- Vocabulario con repetición espaciada (sección 7.1) y audio con `speechSynthesis`.
- Primera lección A1 con esquema de gramática (ej. verbo *être* en tabla con colores).
- Contenido mínimo: unas 100 tarjetas de vocabulario A1 y 3 lecciones. Claude Code puede generarlas, pero marca cada frase como "pendiente de revisión" hasta que la verifiques con un diccionario o un hablante nativo.
- "Escucha y repite": la app lee una frase, tú la repites, y se marca cada palabra en verde, amarillo o rojo (sección 7.2).
- Criterio: puedes completar una sesión de 10 minutos de principio a fin en el móvil.

### Fase 2: conversación con tutor IA
- Adaptador de IA en `src/ai/` con tres proveedores: Ollama (local), Gemini o Groq (capa gratuita), y modo sin IA (diálogos con ramas predefinidas).
- Chat con tutor por texto y dictado por voz.
- Corrección: cada turno muestra la respuesta en francés y, aparte, hasta 2 errores con explicación en español (sección 8).
- Escenarios: café, aeropuerto, hotel, mercado, restaurante, entrevista y perderse en la ciudad.
- Botón "Pedir ayuda 💡": muestra la frase clave en francés y en español.
- Criterio: funciona en modo sin IA aunque no haya clave ni conexión.

### Fase 3: progreso y extras (opcional)
- Racha, XP y mapa de niveles con semáforo.
- Exportar lecciones y vocabulario a PDF.
- Importar texto o foto para crear tarjetas de vocabulario (requiere un modelo IA con visión en la capa gratuita).

### Fase 4: pronunciación real (opcional)
- Reconocimiento local con Whisper (por ejemplo, `faster-whisper` en el PC) para una puntuación más fiable. Solo si la Fase 2 funciona bien.

## 4. Pantallas

| Pantalla | Contenido |
|---|---|
| Inicio 🏠 | Racha 🔥, tareas de hoy con iconos, mapa de niveles con semáforo |
| Vocabulario 📇 | Tarjeta con palabra, género (♂ / ♀), audio 🔊, botones de calificación |
| Hablar 💬 | Escenario con icono, chat, micrófono 🎤, botón "Pedir ayuda 💡" |
| Escucha 🎧 | Frase objetivo, micrófono, palabras coloreadas, puntuación orientativa |
| Progreso 📊 | Racha, XP, lecciones completadas, palabras dominadas por nivel |
| Lección 📘 | Esquema de gramática, ejemplos con audio, mini-ejercicios |

## 5. Sistema visual (para aprendizaje visual)

### Colores por categoría gramatical

| Categoría | Color | Icono |
|---|---|---|
| Verbo | Rojo `#E63946` | ⚡ |
| Sustantivo | Azul `#1D6FD8` | 📦 |
| Adjetivo | Verde `#2A9D59` | 🎨 |
| Adverbio | Naranja `#F4A261` | 🏃 |
| Pronombre | Morado `#8E44AD` | 👤 |
| Preposición | Gris `#7F8C8D` | 📍 |

### Género
- Masculino: ♂ "le" en azul.
- Femenino: ♀ "la" en rosa.
- Siempre con texto, para que se entienda sin color.

### Semáforo de pronunciación y progreso
- 🟢 Verde: 85 % o más.
- 🟡 Amarillo: de 60 % a 84 %.
- 🔴 Rojo: menos de 60 %.

### Escenarios con icono
☕ Café · ✈️ Aeropuerto · 🏨 Hotel · 🛒 Mercado · 🍽️ Restaurante · 💼 Entrevista · 🗺️ Perderse

### Esquema de lección
Cada lección abre con un cuadro de resumen: icono del tema, colores de las categorías que aparecen y una tabla de conjugación. Sin muros de texto.

## 6. Modelo de datos (TypeScript)

```ts
type Level = 'A1' | 'A2' | 'B1' | 'B2';
type PartOfSpeech = 'verb' | 'noun' | 'adj' | 'adv' | 'pron' | 'prep' | 'other';

interface VocabCard {
  id: string;
  fr: string;               // "bonjour"
  es: string;               // "hola"
  pos: PartOfSpeech;
  gender?: 'm' | 'f';       // solo sustantivos
  example_fr?: string;
  example_es?: string;
  level: Level;
  tags: string[];           // ["saludos", "viaje"]
}

interface Lesson {
  id: string;               // "a1-01-etre"
  level: Level;
  title_es: string;
  icon: string;             // emoji
  summary_table?: string[][]; // conjugaciones, con colores por categoría
  vocab_ids: string[];
  exercises: Exercise[];
}

type Exercise =
  | { type: 'repeat'; fr: string; es: string }                       // escucha y repite
  | { type: 'choose'; prompt_fr: string; options: string[]; answer: number }
  | { type: 'fill'; sentence_fr: string; answer: string };           // completar la palabra

interface SrsState {        // por tarjeta, guardado en IndexedDB
  cardId: string;
  ease: number;             // inicia en 2.5
  interval: number;         // días
  reps: number;
  due: string;              // ISO date
}

interface ScenarioTurn {
  role: 'user' | 'tutor';
  text_fr: string;
  correction?: { wrong: string; right: string; note_es: string }[];
}
```

## 7. Algoritmos

### 7.1 Repetición espaciada (SM-2 simplificado)
Entrada: `q` de 0 a 5 (0 = no lo recuerdo, 5 = fácil). La interfaz muestra 4 botones que se traducen así: "Otra vez" = 1, "Difícil" = 3, "Bien" = 4, "Fácil" = 5.
1. Si `q < 3`: `reps = 0`, `interval = 1`.
2. Si `q >= 3`:
   - `reps = 0` → `interval = 1`
   - `reps = 1` → `interval = 6`
   - si no → `interval = round(interval × ease)`
   - `reps += 1`
3. `ease = max(1.3, ease + 0.1 − (5 − q) × (0.08 + (5 − q) × 0.02))`
4. `due = hoy + interval días`

Tests obligatorios: tarjeta nueva, acierto, fallo, y ease que nunca baja de 1.3.

### 7.2 Puntuación de escucha y repetición (orientativa)
1. Normaliza ambos textos: minúsculas, sin signos, sin tildes (opción en ajustes).
2. Alinea palabras con distancia de Levenshtein.
3. Marca cada palabra como correcta (verde), parcial (amarillo, distancia ≤ 1 en palabras de 4 letras o más) o incorrecta (rojo).
4. Puntuación = palabras correctas + 0,5 × parciales, dividido entre el total, por 100.
5. Muestra siempre el aviso: "Puntuación orientativa: el navegador reconoce palabras, no sonidos."

## 8. Tutor IA

### Prompt de sistema (modelo para la Fase 2)
```
Eres una tutora de francés para una hispanohablante de nivel {nivel}.
Reglas:
1. Responde en francés, con frases cortas (máximo 3) y vocabulario del nivel.
2. Después de cada mensaje del usuario, indica hasta 2 errores.
3. Explica cada error en español, en una sola línea.
4. Termina con una pregunta sencilla para seguir la conversación.
5. Responde SOLO con este JSON:
{"reply_fr": "...", "corrections": [{"wrong": "...", "right": "...", "note_es": "..."}]}
```

Manejo de errores: si la respuesta no es JSON válido, muestra el texto en francés sin correcciones y reintenta una vez. Nunca dejes la conversación bloqueada.

### Proveedores gratuitos (verifica los límites vigentes antes de usarlos)
| Proveedor | Costo | Notas |
|---|---|---|
| Ollama | Gratis, sin límites | Corre en tu PC. Desde el móvil requiere estar en la misma red. |
| Google Gemini API | Capa gratuita con cuota | Clave en `.env.local`. Revisa las condiciones de uso de datos. |
| Groq | Capa gratuita con cuota | Clave en `.env.local`. |
| Modo sin IA | Gratis, sin conexión | Diálogos predefinidos con ramas. Siempre disponible. |

## 9. Contenido inicial: ejemplo de lección

```json
{
  "id": "a1-01-etre",
  "level": "A1",
  "title_es": "Presentarse con être",
  "icon": "🙋",
  "summary_table": [
    ["Pronombre", "Verbo ÊTRE", "Traducción"],
    ["je", "suis", "yo soy / estoy"],
    ["tu", "es", "tú eres / estás"],
    ["il / elle", "est", "él / ella es / está"]
  ],
  "vocab_ids": ["bonjour", "je-suis", "enchante"],
  "exercises": [
    { "type": "repeat", "fr": "Je suis Ana.", "es": "Soy Ana." }
  ]
}
```

## 10. Costo, privacidad y limitaciones
- Costo cero: Web Speech API y `speechSynthesis` del navegador, hosting gratis (GitHub Pages, Cloudflare Pages o Netlify) o uso local, y un proveedor de IA gratuito o local.
- Datos: el progreso y el vocabulario se guardan en IndexedDB del dispositivo. No hay cuentas ni analítica propia.
- Privacidad del audio: en Chrome, el reconocimiento de voz procesa el audio en servidores de Google. No es local. Muéstralo en la pantalla de ajustes. Solo la Fase 4 (Whisper) es 100 % local.
- Voces: `speechSynthesis` usa las voces francesas instaladas en el dispositivo. Si no hay voz fr-FR, la app debe avisarlo.
- HTTPS: el micrófono y el service worker requieren HTTPS o `localhost`. Para usar la app en el móvil, despliégala en GitHub Pages, Cloudflare Pages o Netlify (gratis).
- Claves: solo en `.env.local`. Si publicas la app en internet, no expongas una clave en el código del navegador. En ese caso, usa Ollama o el modo sin IA.
- Limitaciones: ver `CLAUDE.md`.

## 11. Criterios de aceptación generales
- [ ] Funciona en Chrome para Android y en escritorio.
- [ ] Se puede instalar como app desde el navegador.
- [ ] Funciona sin conexión en vocabulario y lecciones.
- [ ] Ningún color aparece solo, sin icono o texto que lo acompañe.
- [ ] Tests, lint y build pasan.
- [ ] Ninguna dependencia de pago.
