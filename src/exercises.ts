export type Locale = 'en' | 'es'
export type Localized = Record<Locale, string>
export const bilingual = (en: string, es: string): Localized => ({ en, es })

export const goals = ['breathing', 'resonance', 'high', 'articulation', 'full'] as const
export const ranges = ['low', 'middle', 'upper', 'unknown'] as const
export const levels = ['beginner', 'intermediate', 'advanced'] as const
export const durations = [5, 10, 15] as const
export type Goal = typeof goals[number]
export type Range = typeof ranges[number]
export type Level = typeof levels[number]
export type Settings = { goal: Goal; range: Range; level: Level; minutes: typeof durations[number] }

export const goalNames = {
  breathing: bilingual('Breathing', 'Respiración'),
  resonance: bilingual('Resonance', 'Resonancia'),
  high: bilingual('High notes', 'Notas agudas'),
  articulation: bilingual('Articulation', 'Articulación'),
  full: bilingual('Full warm-up', 'Calentamiento completo'),
}
export const rangeNames = {
  low: bilingual('Low', 'Grave'),
  middle: bilingual('Middle', 'Medio'),
  upper: bilingual('High', 'Agudo'),
  unknown: bilingual('Unsure', 'Desconocido'),
}
export const levelNames = {
  beginner: bilingual('Beginner', 'Principiante'),
  intermediate: bilingual('Intermediate', 'Intermedio'),
  advanced: bilingual('Advanced', 'Avanzado'),
}

type Pattern = 'arch' | 'descending' | 'interval' | 'syllables'

export interface Exercise {
  title: Localized
  category: Goal
  stage: 0 | 1 | 2 | 3 | 4
  objective: Localized
  instructions: Localized
  recommendation: Localized
  pattern?: Pattern
}

export const exercises = {
  posture: {
    title: bilingual('Release & posture', 'Relajación y postura'), category: 'breathing', stage: 0,
    objective: bilingual('Find a comfortable starting position.', 'Encontrar una posición inicial cómoda.'),
    instructions: bilingual('Sit or stand with your weight balanced. Release the shoulders and jaw, then take a few quiet breaths.', 'Siéntate o ponte de pie con el peso equilibrado. Suelta los hombros y la mandíbula y respira con calma varias veces.'),
    recommendation: bilingual('Let your ribs move freely.', 'Deja que las costillas se muevan con libertad.'),
  },
  quiet: {
    title: bilingual('Quiet inhalation', 'Inspiración silenciosa'), category: 'breathing', stage: 1,
    objective: bilingual('Notice the movement of an easy breath.', 'Percibir el movimiento de una respiración cómoda.'),
    instructions: bilingual('Part your lips gently as for an O. Breathe in quietly, then let the air leave at its own pace.', 'Separa los labios como para una O. Inspira en silencio y deja salir el aire a su ritmo.'),
    recommendation: bilingual('Take an ordinary breath and rest between cycles.', 'Toma una respiración normal y descansa entre ciclos.'),
  },
  hiss: {
    title: bilingual('Steady S', 'S sostenida'), category: 'breathing', stage: 2,
    objective: bilingual('Explore a steady, unvoiced exhalation.', 'Explorar una espiración sorda y regular.'),
    instructions: bilingual('After an easy breath, make a soft S for a few seconds. Release it and return to normal breathing.', 'Tras una inspiración cómoda, haz una S suave durante unos segundos. Suéltala y vuelve a respirar con normalidad.'),
    recommendation: bilingual('End the S while you still have air to spare.', 'Termina la S cuando aún te quede aire.'),
  },
  softF: {
    title: bilingual('Gentle F', 'F suave'), category: 'breathing', stage: 3,
    objective: bilingual('Explore airflow with a different consonant.', 'Explorar el flujo de aire con otra consonante.'),
    instructions: bilingual('Rest the lower lip lightly against the upper teeth. Exhale on a quiet F, then breathe normally.', 'Apoya ligeramente el labio inferior en los dientes superiores. Espira con una F suave y luego respira con normalidad.'),
    recommendation: bilingual('Keep the contact between lip and teeth light.', 'Mantén un contacto ligero entre el labio y los dientes.'),
  },
  breathPhrase: {
    title: bilingual('Breath into speech', 'Respiración y frase hablada'), category: 'breathing', stage: 4,
    objective: bilingual('Coordinate an easy breath with a short phrase.', 'Coordinar una respiración cómoda con una frase breve.'),
    instructions: bilingual('Choose a short sentence. Breathe in gently and speak it at a conversational volume, then pause.', 'Elige una frase breve. Inspira con suavidad, dilo a volumen de conversación y haz una pausa.'),
    recommendation: bilingual('Break up the sentence if the breath feels short.', 'Divide la frase si te falta aire.'),
  },
  hum: {
    title: bilingual('Gentle humming', 'Tarareo suave'), category: 'resonance', stage: 2, pattern: 'arch',
    objective: bilingual('Explore an easy onset and the sensation of humming.', 'Explorar un inicio cómodo y la sensación del tarareo.'),
    instructions: bilingual('With lips lightly together, hum the notes on M. Rest after each pass through the pattern.', 'Con los labios apenas juntos, tararea las notas con M. Descansa después de cada vuelta al patrón.'),
    recommendation: bilingual('Keep the jaw loose and the volume easy.', 'Mantén la mandíbula suelta y un volumen cómodo.'),
  },
  mSlide: {
    title: bilingual('M slides', 'Deslizamientos con M'), category: 'resonance', stage: 3, pattern: 'interval',
    objective: bilingual('Explore a smooth change of pitch on M.', 'Explorar un cambio continuo de altura con M.'),
    instructions: bilingual('Listen to the reference pitches, then glide between them on a soft M.', 'Escucha las alturas de referencia y deslízate entre ellas con una M suave.'),
    recommendation: bilingual('Make the slide smaller whenever that feels easier.', 'Reduce la amplitud del deslizamiento si te resulta más cómodo.'),
  },
  ng: {
    title: bilingual('NG glide', 'Deslizamiento con NG'), category: 'resonance', stage: 3,
    objective: bilingual('Explore resonance during a small free glide.', 'Explorar la resonancia durante un deslizamiento libre y breve.'),
    instructions: bilingual('Make the final sound in “sing” and glide a short distance up and down at your own pitch.', 'Pronuncia el sonido nasal previo a la G en «tango» y deslízalo un poco hacia arriba y hacia abajo a tu altura.'),
    recommendation: bilingual('Keep your tongue and jaw comfortable and pause between glides.', 'Mantén cómodas la lengua y la mandíbula y descansa entre deslizamientos.'),
  },
  vowel: {
    title: bilingual('Hum into a vowel', 'Del tarareo a la vocal'), category: 'resonance', stage: 4, pattern: 'descending',
    objective: bilingual('Coordinate the transition from a hum to a vowel.', 'Coordinar el paso del tarareo a una vocal.'),
    instructions: bilingual('Begin each note on M and open gently to a vowel such as O. Listen for an even sound.', 'Empieza cada nota con M y abre suavemente hacia una vocal como O. Escucha si el sonido se mantiene uniforme.'),
    recommendation: bilingual('Keep the opening small and easy.', 'Abre la boca con suavidad y sin exagerar el movimiento.'),
  },
  trill: {
    title: bilingual('Lip trills', 'Vibración de labios'), category: 'high', stage: 2, pattern: 'arch',
    objective: bilingual('Explore light voicing with moving lips.', 'Explorar una emisión ligera con los labios en movimiento.'),
    instructions: bilingual('Let the air flutter loosely closed lips. If the flutter comes easily, add the pitches softly.', 'Deja que el aire vibre entre los labios relajados. Si la vibración sale con facilidad, añade las alturas con suavidad.'),
    recommendation: bilingual('If the flutter takes effort, use a soft hum instead.', 'Si la vibración exige esfuerzo, usa un tarareo suave.'),
  },
  siren: {
    title: bilingual('Soft sirens', 'Sirenas suaves'), category: 'high', stage: 3,
    objective: bilingual('Explore upward movement within a comfortable range.', 'Explorar el movimiento ascendente en una zona cómoda.'),
    instructions: bilingual('Glide up and back down on a quiet OO over a small distance of your choosing.', 'Deslízate hacia arriba y vuelve a bajar con una U suave en un recorrido corto que tú elijas.'),
    recommendation: bilingual('Turn back while the sound still feels easy.', 'Vuelve hacia abajo mientras el sonido aún resulte fácil.'),
  },
  fifth: {
    title: bilingual('Light interval glides', 'Deslizamientos interválicos suaves'), category: 'high', stage: 4, pattern: 'interval',
    objective: bilingual('Explore an ascending interval with light volume.', 'Explorar un intervalo ascendente con volumen suave.'),
    instructions: bilingual('Listen to the endpoints and glide between them on OO. Take a normal breath between glides.', 'Escucha los extremos y deslízate entre ellos con U. Respira con normalidad entre deslizamientos.'),
    recommendation: bilingual('Choose a smaller interval or a lower key when it feels more comfortable.', 'Elige un intervalo menor o una tonalidad más baja si te resulta más cómodo.'),
  },
  recovery: {
    title: bilingual('Easy descending notes', 'Descenso cómodo'), category: 'high', stage: 4, pattern: 'descending',
    objective: bilingual('Return to a comfortable pitch area after upward work.', 'Volver a una zona cómoda después del trabajo ascendente.'),
    instructions: bilingual('Follow a short descending pattern on OO or M at a gentle volume.', 'Sigue un patrón descendente breve con U o M a volumen suave.'),
    recommendation: bilingual('Use a smaller descent if the lowest notes feel awkward.', 'Reduce el descenso si las notas más graves resultan incómodas.'),
  },
  tongue: {
    title: bilingual('Tongue & jaw release', 'Relajación de lengua y mandíbula'), category: 'articulation', stage: 1,
    objective: bilingual('Notice independent movement of the tongue and jaw.', 'Percibir el movimiento independiente de la lengua y la mandíbula.'),
    instructions: bilingual('With a loose jaw, touch the tongue tip lightly behind the upper teeth, then let it rest.', 'Con la mandíbula suelta, toca ligeramente con la punta de la lengua detrás de los dientes superiores y déjala descansar.'),
    recommendation: bilingual('Use a small movement without stretching to the limit.', 'Haz un movimiento pequeño sin llevar el estiramiento al límite.'),
  },
  rhythm: {
    title: bilingual('Spoken rhythm', 'Ritmo hablado'), category: 'articulation', stage: 2,
    objective: bilingual('Keep consonants clear on a steady beat.', 'Mantener claras las consonantes sobre un pulso regular.'),
    instructions: bilingual('Tap a slow beat and speak TA–KA–PA, one syllable per beat. Pause between groups.', 'Marca un pulso lento y di TA–KA–PA, una sílaba por pulso. Haz una pausa entre grupos.'),
    recommendation: bilingual('Slow the beat if any syllable becomes unclear.', 'Reduce el pulso si alguna sílaba pierde claridad.'),
  },
  taka: {
    title: bilingual('Pitched TA–KA–PA', 'TA–KA–PA entonado'), category: 'articulation', stage: 3, pattern: 'syllables',
    objective: bilingual('Coordinate different consonants with pitch changes.', 'Coordinar consonantes diferentes con cambios de altura.'),
    instructions: bilingual('Repeat TA–KA–PA through the reference pattern, one syllable per note.', 'Repite TA–KA–PA siguiendo el patrón de referencia, una sílaba por nota.'),
    recommendation: bilingual('Use light consonant contacts and take breaks.', 'Articula con contactos ligeros y haz pausas.'),
  },
  lyrics: {
    title: bilingual('Clear lyric diction', 'Dicción del texto'), category: 'articulation', stage: 4,
    objective: bilingual('Apply clear diction to a short line of text.', 'Aplicar una dicción clara a una línea breve de texto.'),
    instructions: bilingual('Choose a short lyric. Speak it slowly, then speak it again in its intended rhythm.', 'Elige una línea breve de una letra. Dila despacio y repítela en su ritmo previsto.'),
    recommendation: bilingual('Keep the natural stresses of the words.', 'Conserva los acentos naturales de las palabras.'),
  },
  song: {
    title: bilingual('Short song phrase', 'Frase breve de una canción'), category: 'full', stage: 4,
    objective: bilingual('Transfer easy voicing and clear text to a musical phrase.', 'Trasladar la emisión cómoda y el texto claro a una frase musical.'),
    instructions: bilingual('Choose a short phrase you already know. Speak it once, then sing it at an easy pitch and volume.', 'Elige una frase breve que ya conozcas. Dila una vez y luego cántala a una altura y un volumen cómodos.'),
    recommendation: bilingual('Leave time to rest between repeats.', 'Deja tiempo para descansar entre repeticiones.'),
  },
} satisfies Record<string, Exercise>

export type ExerciseId = keyof typeof exercises
export const exerciseIds = Object.keys(exercises) as ExerciseId[]
export function exerciseById(id: ExerciseId): Exercise {
  return exercises[id]
}
