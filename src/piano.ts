import { bilingual } from './exercises.ts'

export const octaves = [2, 3, 4, 5, 6] as const
export const pitchClasses = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const
export const speeds = [60, 80, 100, 120, 144] as const

export const pianoPatterns = {
  ascending: { name: bilingual('Ascending scale', 'Escala ascendente'), offsets: [0, 2, 4, 5, 7, 9, 11, 12] },
  descending: { name: bilingual('Descending scale', 'Escala descendente'), offsets: [0, -1, -3, -5, -7, -8, -10, -12] },
  major: { name: bilingual('Major arpeggio', 'Arpegio mayor'), offsets: [0, 4, 7, 12, 7, 4, 0] },
  minor: { name: bilingual('Minor arpeggio', 'Arpegio menor'), offsets: [0, 3, 7, 12, 7, 3, 0] },
  intervals: { name: bilingual('Intervals', 'Intervalos'), offsets: [0, 2, 0, 4, 0, 5, 0, 7] },
  three: { name: bilingual('Three-note sequence', 'Secuencia de tres notas'), offsets: [0, 2, 4] },
  five: { name: bilingual('Five-note sequence', 'Secuencia de cinco notas'), offsets: [0, 2, 4, 2, 0] },
  eight: { name: bilingual('Eight-note sequence', 'Secuencia de ocho notas'), offsets: [0, 2, 4, 7, 9, 7, 4, 2] },
}
export type PianoPattern = keyof typeof pianoPatterns
export const pianoPatternIds = Object.keys(pianoPatterns) as PianoPattern[]

export const frequencyFor = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

export function pianoPattern(id: PianoPattern, octave: number, pitchClass: number, bpm: number) {
  const root = (octave + 1) * 12 + pitchClass
  return { notes: pianoPatterns[id].offsets.map(offset => root + offset), beat: 60 / bpm }
}

export function keyboardKeys(octave: number) {
  let whites = 0
  return Array.from({ length: 24 }, (_, index) => {
    const black = [1, 3, 6, 8, 10].includes(index % 12)
    const position = whites
    if (!black) whites++
    return { midi: (octave + 1) * 12 + index, black, position }
  })
}
