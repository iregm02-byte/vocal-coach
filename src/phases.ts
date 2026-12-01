import { bilingual, exerciseById } from './exercises.ts'
import type { ExerciseId } from './exercises.ts'
import { melodyFor } from './routine.ts'
import type { Routine } from './routine.ts'

const phases = [
  {
    name: bilingual('Body and breath preparation', 'Preparación corporal y respiratoria'),
    purpose: bilingual('Release tension and find an easy breath before more focused work.', 'Suelta la tensión y busca una respiración cómoda antes del trabajo específico.'),
  },
  {
    name: bilingual('Vocal activation', 'Activación vocal'),
    purpose: bilingual('Begin voicing gently with simple sounds and movements.', 'Empieza a emitir la voz con suavidad mediante sonidos y movimientos sencillos.'),
  },
  {
    name: bilingual('Technical development', 'Desarrollo técnico'),
    purpose: bilingual('Focus on the chosen skill through a more specific task.', 'Trabaja la habilidad elegida mediante una tarea más específica.'),
  },
  {
    name: bilingual('Musical integration', 'Integración musical'),
    purpose: bilingual('Apply the work to a familiar musical phrase.', 'Aplica lo trabajado a una frase musical conocida.'),
  },
] as const

const phaseOrder = {
  posture: 0, quiet: 0, hiss: 0, softF: 0, breathPhrase: 2,
  hum: 1, mSlide: 2, ng: 2, vowel: 2,
  trill: 1, siren: 2, fifth: 2, recovery: 2,
  tongue: 0, rhythm: 2, taka: 2, lyrics: 2, song: 3,
} satisfies Record<ExerciseId, 0 | 1 | 2 | 3>

export function phaseFor(id: ExerciseId) {
  return phases[phaseOrder[id]]
}

export function customizeRoutine(base: Routine, additions: readonly ExerciseId[]): Routine {
  const existing = new Set(base.steps.map(step => step.id))
  const extra = [...new Set(additions)].filter(id => !existing.has(id))
  if (!extra.length) return base

  const { level, range, minutes } = base.settings
  const steps = [...base.steps, ...extra.map(id => ({
    id, seconds: 0, instructions: base.steps[0].instructions, melody: melodyFor(id, level, range),
  }))]

  steps.sort((a, b) => phaseOrder[a.id] - phaseOrder[b.id] || exerciseById(a.id).stage - exerciseById(b.id).stage)
  const total = minutes * 60
  const share = Math.floor(total / steps.length)
  return {
    ...base,
    steps: steps.map((step, index) => ({ ...step, seconds: share + Number(index < total % steps.length) })),
  }
}
