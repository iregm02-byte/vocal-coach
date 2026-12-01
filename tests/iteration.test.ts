import { test } from 'node:test'
import assert from 'node:assert/strict'
import { exerciseById, exerciseIds, goals } from '../src/exercises.ts'
import { categories, difficultyOf, findExercises } from '../src/library.ts'
import { customizeRoutine, phaseFor } from '../src/phases.ts'
import { frequencyFor, keyboardKeys, octaves, pianoPattern, pianoPatternIds, pianoPatterns, pitchClasses, speeds } from '../src/piano.ts'
import { createRoutine } from '../src/routine.ts'

test('all 18 exercises belong to one bilingual category and can be found by localized name', () => {
  assert.equal(exerciseIds.length, 18)
  assert.deepEqual(goals.map(goal => findExercises('es', '', goal).length), [5, 4, 4, 4, 1])
  for (const locale of ['en', 'es'] as const) {
    for (const id of exerciseIds) {
      const exercise = exerciseById(id)
      assert.ok(categories[exercise.category].description[locale].trim())
      assert.ok(findExercises(locale, exercise.title[locale].toUpperCase(), exercise.category, difficultyOf(id)).includes(id))
      assert.ok(phaseFor(id).purpose[locale].trim())
    }
  }
  assert.deepEqual(findExercises('es', 'vibracion'), ['trill'])
  assert.deepEqual(findExercises('es', 'vibracion', 'high', 'gentle'), [])
})

test('library additions preserve the base plan, level guidance and exact total', () => {
  for (const minutes of [5, 10, 15] as const) {
    const base = createRoutine({ goal: 'full', range: 'low', level: 'advanced', minutes })
    assert.equal(customizeRoutine(base, []), base)
    assert.equal(customizeRoutine(base, ['posture']), base)
    const custom = customizeRoutine(base, ['trill', 'trill', 'tongue', 'posture'])
    assert.equal(custom.steps.length, base.steps.length + 2)
    assert.equal(custom.steps[0].id, 'posture')
    assert.equal(custom.steps.reduce((total, step) => total + step.seconds, 0), minutes * 60)
    assert.equal(new Set(custom.steps.map(step => step.id)).size, custom.steps.length)
    const trill = custom.steps.find(step => step.id === 'trill')!
    assert.equal(trill.instructions, base.steps[0].instructions)
    assert.equal(trill.melody?.notes[0], 48)
    assert.equal(trill.melody?.notes.length, 9)
  }
})

test('the 24-key piano supplies 14 white and 10 black keys at every supported starting octave', () => {
  assert.equal(frequencyFor(69), 440)
  assert.equal(frequencyFor(81), 880)
  assert.equal(frequencyFor(57), 220)
  for (const octave of octaves) {
    const keys = keyboardKeys(octave)
    assert.equal(keys.length, 24)
    assert.equal(keys[0].midi, (octave + 1) * 12)
    assert.equal(keys.at(-1)?.midi, (octave + 3) * 12 - 1)
    assert.deepEqual(keys.filter(key => key.black).map(key => key.position), [1, 2, 4, 5, 6, 8, 9, 11, 12, 13])
  }
})

test('the eight patterns can be transposed to every piano root at all five tempi', () => {
  assert.equal(pianoPatternIds.length, 8)
  for (const id of pianoPatternIds) for (const octave of octaves) for (const pitch of pitchClasses) for (const bpm of speeds) {
    const pattern = pianoPattern(id, octave, pitch, bpm)
    assert.ok(pianoPatterns[id].name.en && pianoPatterns[id].name.es)
    assert.equal(pattern.notes[0], (octave + 1) * 12 + pitch)
    assert.equal(pattern.beat, 60 / bpm)
    assert.ok(pattern.notes.every(note => Number.isInteger(note) && note >= 24 && note <= 107))
    assert.deepEqual(pattern.notes.map(note => note - pattern.notes[0]), pianoPatterns[id].offsets)
  }
  assert.deepEqual(pianoPattern('descending', 4, 0, 60).notes, [60, 59, 57, 55, 53, 52, 50, 48])
  assert.deepEqual(pianoPattern('minor', 4, 9, 120).notes.slice(0, 4), [69, 72, 76, 81])
})
