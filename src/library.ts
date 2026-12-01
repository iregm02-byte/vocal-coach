import { bilingual, exerciseById, exerciseIds } from './exercises.ts'
import type { ExerciseId, Goal, Locale } from './exercises.ts'

export const categories = {
  breathing: {
    icon: '≈', name: bilingual('Breathing', 'Respiración'),
    description: bilingual('Explore posture, quiet inhalation and steady airflow.', 'Explora la postura, la inspiración silenciosa y el flujo de aire regular.'),
  },
  resonance: {
    icon: '◉', name: bilingual('Resonance', 'Resonancia'),
    description: bilingual('Explore easy onset and changes in resonance with hums and glides.', 'Explora el inicio cómodo de la emisión y los cambios de resonancia con tarareos y deslizamientos.'),
  },
  high: {
    icon: '↑', name: bilingual('High notes and vocal extension', 'Notas agudas y extensión vocal'),
    description: bilingual('Explore upward movement and intervals within a comfortable range.', 'Explora el movimiento ascendente y los intervalos en una zona cómoda.'),
  },
  articulation: {
    icon: 'Aa', name: bilingual('Articulation and diction', 'Articulación y dicción'),
    description: bilingual('Practise syllable clarity, spoken rhythm and lyric diction.', 'Practica la claridad de las sílabas, el ritmo hablado y la dicción del texto.'),
  },
  full: {
    icon: '♫', name: bilingual('Integrated warm-up', 'Calentamiento integrado'),
    description: bilingual('Bring easy voicing and clear text into a musical phrase.', 'Traslada la emisión cómoda y el texto claro a una frase musical.'),
  },
}

export const difficulties = ['gentle', 'moderate', 'focused'] as const
export type Difficulty = typeof difficulties[number]

export function difficultyOf(id: ExerciseId): Difficulty {
  const { stage } = exerciseById(id)
  return stage <= 1 ? 'gentle' : stage <= 3 ? 'moderate' : 'focused'
}

const normalize = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()

export function findExercises(locale: Locale, query: string, category?: Goal, difficulty?: Difficulty) {
  const name = normalize(query)
  return exerciseIds.filter(id => {
    const exercise = exerciseById(id)
    return (!category || exercise.category === category)
      && (!difficulty || difficultyOf(id) === difficulty)
      && normalize(exercise.title[locale]).includes(name)
  })
}
