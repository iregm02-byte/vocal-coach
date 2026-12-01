import { copy } from './copy.ts'
import { bilingual } from './exercises.ts'
import type { Locale } from './exercises.ts'
import { version } from '../package.json'

const guide = {
  studio: bilingual(
    'Choose a goal, a self-reported range, an experience level and a duration. Generate the routine, expand its exercises for instructions, or download a PDF.',
    'Elige un objetivo, un rango autopercibido, un nivel de experiencia y una duración. Genera la rutina, abre los ejercicios para ver las instrucciones o descarga el PDF.',
  ),
  practice: bilingual(
    'Open your routine in the Practice Room. Start or pause each timer, follow the instructions and mark the exercise complete when ready. Move between exercises at your own pace.',
    'Abre tu rutina en la Sala de práctica. Inicia o pausa cada temporizador, sigue las instrucciones y marca el ejercicio como completado cuando quieras. Avanza a tu ritmo.',
  ),
  library: bilingual(
    'Open a category or search by exercise name. Filter by difficulty and open a card for detailed instructions and audio when available. Add an exercise to your current routine from its card.',
    'Abre una categoría o busca por nombre. Filtra por dificultad y abre una ficha para consultar las instrucciones y el audio, si está disponible. Añade un ejercicio a tu rutina desde su ficha.',
  ),
  piano: bilingual(
    'Play any key or choose a pattern. Set the starting octave and note, then adjust the tempo or repeat the pattern as needed.',
    'Toca cualquier tecla o elige un patrón. Selecciona la octava y la nota inicial, ajusta la velocidad o repite el patrón según prefieras.',
  ),
  pattern: bilingual(
    'Use Play and Stop to hear the reference. In the Practice Room, choose a semitone shift to transpose both the displayed notes and the audio.',
    'Usa Reproducir y Detener para escuchar la referencia. En la Sala de práctica, elige el número de semitonos para transponer las notas en pantalla y el audio.',
  ),
}

const project = bilingual(
  'A bilingual educational tool for singers and voice teachers. Plan a warm-up, practise with a timer and reference pitches, browse vocal exercises and explore melodies on an interactive piano.',
  'Una herramienta educativa bilingüe para cantantes y profesorado de canto. Planifica un calentamiento, practica con temporizador y alturas de referencia, consulta ejercicios vocales y explora melodías en un piano interactivo.',
)
const technology = bilingual(
  'Vocal Coach began as a Python and Streamlit project for Stanford University’s Code in Place course. The current version runs in the browser with React, TypeScript, Vite, CSS and Web Audio API.',
  'Vocal Coach comenzó como un proyecto en Python y Streamlit para el curso Code in Place de Stanford University. La versión actual funciona en el navegador con React, TypeScript, Vite, CSS y Web Audio API.',
)
const limits = bilingual(
  'The tool provides reference pitches and practice guidance. A self-reported range is a preference. It does not evaluate the voice, determine a safe tessitura or measure learning outcomes.',
  'La herramienta ofrece alturas de referencia e indicaciones de práctica. El rango autopercibido expresa una preferencia. La aplicación no evalúa la voz, determina una tesitura segura ni mide resultados de aprendizaje.',
)

export function Info({ locale, section }: { locale: Locale; section: 'guide' | 'about' }) {
  const t = copy[locale]
  return <>
    <h1>{t[section]}</h1>
    {section === 'guide' ? <div className="panel info-panel">
      {(Object.keys(guide) as (keyof typeof guide)[]).map(key => <section key={key}>
        <h2>{t[key]}</h2><p>{guide[key][locale]}</p>
      </section>)}
    </div> : <article className="panel info-panel">
      <h2>The Vocal Warm-Up</h2>
      <p className="meta">{t.author} · {t.version} {version}</p>
      <p>{project[locale]}</p>
      <h2>{t.technology}</h2><p>{technology[locale]}</p>
      <h2>{t.limits}</h2><p>{limits[locale]}</p>
    </article>}
  </>
}
