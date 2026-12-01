import { bilingual, exerciseById } from './exercises.ts'
import type { ExerciseId, Goal, Level, Locale, Range, Settings } from './exercises.ts'

const sequences = {
  breathing: { 5: ['posture', 'quiet', 'hiss'], 10: ['posture', 'quiet', 'hiss', 'softF'], 15: ['posture', 'quiet', 'hiss', 'softF', 'breathPhrase'] },
  resonance: { 5: ['posture', 'hum', 'mSlide'], 10: ['posture', 'hum', 'mSlide', 'vowel'], 15: ['posture', 'hum', 'mSlide', 'ng', 'vowel'] },
  high: { 5: ['posture', 'trill', 'siren'], 10: ['posture', 'trill', 'siren', 'recovery'], 15: ['posture', 'trill', 'siren', 'fifth', 'recovery'] },
  articulation: { 5: ['posture', 'tongue', 'rhythm'], 10: ['posture', 'tongue', 'rhythm', 'taka'], 15: ['posture', 'tongue', 'rhythm', 'taka', 'lyrics'] },
  full: { 5: ['posture', 'hiss', 'hum'], 10: ['posture', 'hiss', 'hum', 'song'], 15: ['posture', 'hiss', 'hum', 'ng', 'song'] },
} satisfies Record<Goal, Record<Settings['minutes'], ExerciseId[]>>

const allocations = { 5: [60, 120, 120], 10: [90, 150, 180, 180], 15: [120, 180, 180, 210, 210] }
const roots: Record<Range, number> = { low: 48, middle: 55, upper: 60, unknown: 53 }
type Pattern = NonNullable<ReturnType<typeof exerciseById>['pattern']>
const intervals: Record<Pattern, Record<Level, number[]>> = {
  arch: { beginner: [0, 2, 0], intermediate: [0, 2, 4, 2, 0], advanced: [0, 2, 4, 5, 7, 5, 4, 2, 0] },
  descending: { beginner: [4, 2, 0], intermediate: [7, 5, 4, 2, 0], advanced: [7, 7, 5, 4, 4, 2, 0] },
  interval: { beginner: [0, 2, 0], intermediate: [0, 4, 0], advanced: [0, 7, 0] },
  syllables: { beginner: [0, 2, 0], intermediate: [0, 2, 4, 4, 2, 0], advanced: [0, 2, 4, 2, 4, 7, 4, 2, 0] },
}
const beats: Record<Level, number> = { beginner: 0.72, intermediate: 0.58, advanced: 0.48 }
const guidance = {
  beginner: bilingual('Try one short repetition at a time and pause freely.', 'Haz una repetición breve cada vez y descansa cuando lo necesites.'),
  intermediate: bilingual('Repeat in short sets and aim for consistency. Return to a slower pace when needed.', 'Repite en tandas breves y busca regularidad. Vuelve a un ritmo más lento cuando lo necesites.'),
  advanced: bilingual('Compare two comfortable repetitions for consistency of onset, rhythm or airflow. Keep the effort light.', 'Compara dos repeticiones cómodas y observa la regularidad del inicio, el ritmo o el flujo de aire. Mantén un esfuerzo ligero.'),
}
export const comfort = bilingual(
  'Practise comfortably and avoid excessive effort. Stop if you feel pain or discomfort.',
  'Practica con comodidad y evita el esfuerzo excesivo. Detente si sientes dolor o molestias.',
)
export const educational = bilingual(
  'For educational use. This tool cannot assess your voice or determine a safe vocal range.',
  'Herramienta educativa. No evalúa tu voz ni determina una tesitura segura.',
)

export function createRoutine(settings: Settings, date = new Date()) {
  const { goal, level, minutes } = settings
  return {
    settings: { ...settings },
    date,
    steps: sequences[goal][minutes].map((id, index) => ({
      id,
      seconds: allocations[minutes][index],
      instructions: guidance[level],
      melody: melodyFor(id, level, settings.range),
    })),
  }
}

export function melodyFor(id: ExerciseId, level: Level, range: Range) {
  const pattern = exerciseById(id).pattern
  if (!pattern) return undefined
  return { notes: intervals[pattern][level].map(offset => roots[range] + offset), beat: beats[level] }
}

export type Routine = ReturnType<typeof createRoutine>
export type Melody = NonNullable<ReturnType<typeof melodyFor>>
export const maxShift = 6

export function clampShift(semitones: number) {
  if (!Number.isFinite(semitones)) return 0
  return Math.max(-maxShift, Math.min(maxShift, Math.round(semitones)))
}

export function transpose(melody: Melody, semitones: number) {
  return melody.notes.map(note => note + clampShift(semitones))
}

const names = {
  en: ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'],
  es: ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'],
}

export function noteName(midi: number, locale: Locale) {
  return names[locale][midi % 12] + (Math.floor(midi / 12) - 1)
}

export function clockText(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
