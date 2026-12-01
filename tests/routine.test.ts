import { test } from 'node:test'
import assert from 'node:assert/strict'
import { copy } from '../src/copy.ts'
import { durations, exerciseById, exerciseIds, goalNames, goals, levelNames, levels, rangeNames, ranges } from '../src/exercises.ts'
import { clampShift, comfort, createRoutine, educational, maxShift, melodyFor, noteName, transpose } from '../src/routine.ts'
import { resetTimer, startTimer, pauseTimer, tick } from '../src/timer.ts'
import { routinePdf } from '../src/pdf.ts'

test('all 180 configurations yield exact, ordered, distinct exercises with a goal-specific activity', () => {
  let tested = 0
  for (const goal of goals) for (const range of ranges) for (const level of levels) for (const minutes of durations) {
    const settings = { goal, range, level, minutes }
    const { steps } = createRoutine(settings)
    const activity = steps.map(step => exerciseById(step.id))
    const label = JSON.stringify(settings)
    assert.equal(steps.length, minutes / 5 + 2, label)
    assert.equal(steps.reduce((total, step) => total + step.seconds, 0), minutes * 60, label)
    assert.ok(steps.every(step => Number.isInteger(step.seconds) && step.seconds > 0), label)
    assert.equal(new Set(steps.map(step => step.id)).size, steps.length, label)
    assert.equal(activity[0].stage, 0, label)
    if (goal === 'full') {
      assert.ok(activity.some(exercise => exercise.category === 'breathing' && exercise.stage > 0), label)
      assert.ok(activity.some(exercise => exercise.category === 'resonance'), label)
    } else {
      assert.ok(activity.some(exercise => exercise.category === goal && exercise.stage > 0), label)
    }
    assert.ok(activity.every((exercise, index) => !index || activity[index - 1].stage <= exercise.stage), label)
    assert.deepEqual(createRoutine(settings).steps, steps, label)
    tested++
  }
  assert.equal(tested, 180)
})

test('experience changes guidance and musical difficulty', () => {
  for (const goal of goals) {
    const plans = levels.map(level => createRoutine({ goal, range: 'middle', minutes: 15, level }))
    assert.equal(new Set(plans.map(plan => plan.steps[0].instructions.en)).size, 3)
    assert.equal(new Set(plans.map(plan => plan.steps[0].instructions.es)).size, 3)
  }
  for (const id of exerciseIds.filter(id => exerciseById(id).pattern)) {
    const melodies = levels.map(level => melodyFor(id, level, 'middle')!)
    assert.equal(new Set(melodies.map(melody => melody.notes.join())).size, 3)
    assert.ok(melodies[0].beat > melodies[1].beat && melodies[1].beat > melodies[2].beat)
    assert.equal(new Set(ranges.map(range => melodyFor(id, 'beginner', range)!.notes[0])).size, 4)
  }
})

test('melodies exist only when assigned and all transpositions remain in the supported MIDI range', () => {
  assert.equal(maxShift, 6)
  assert.equal(clampShift(1.6), 2)
  assert.equal(clampShift(NaN), 0)
  assert.equal(clampShift(100), maxShift)
  assert.equal(clampShift(-100), -maxShift)
  assert.equal(noteName(60, 'en'), 'C4')
  assert.equal(noteName(60, 'es'), 'Do4')
  for (const id of exerciseIds) for (const level of levels) for (const range of ranges) {
    const melody = melodyFor(id, level, range)
    assert.equal(Boolean(melody), Boolean(exerciseById(id).pattern), id)
    if (!melody) continue
    assert.ok(melody.notes.length >= 3 && melody.notes.length <= 9 && melody.beat > 0)
    for (let shift = -maxShift; shift <= maxShift; shift++) {
      const pitched = transpose(melody, shift)
      assert.deepEqual(pitched, melody.notes.map(note => note + shift))
      assert.ok(pitched.every(note => Number.isInteger(note) && note >= 42 && note <= 73))
    }
  }
})

test('timer starts, pauses, resumes, expires and resets without negative time or drift', () => {
  const idle = resetTimer(60)
  const running = startTimer(idle, 1000)
  assert.equal(startTimer(running, 1200), running)
  assert.equal(tick(running, 11000).remaining, 50000)
  const paused = pauseTimer(running, 11250)
  assert.deepEqual(paused, { remaining: 49750, deadline: null })
  assert.equal(tick(paused, 30000), paused)
  const resumed = startTimer(paused, 30000)
  assert.equal(tick(resumed, 32000).remaining, 47750)
  const expired = tick(resumed, 90000)
  assert.deepEqual(expired, { remaining: 0, deadline: null })
  assert.equal(startTimer(expired, 90000), expired)
  assert.deepEqual(resetTimer(60), idle)
})

test('library, settings, session guidance and interface strings have both translations', () => {
  assert.deepEqual(Object.keys(copy.en).sort(), Object.keys(copy.es).sort())
  for (const language of ['en', 'es'] as const) {
    assert.ok(Object.values(copy[language]).every(text => text.trim()))
    const keys = ['title', 'objective', 'instructions', 'recommendation'] as const
    for (const id of exerciseIds) for (const key of keys) assert.ok(exerciseById(id)[key][language].trim())
    for (const labels of [Object.values(goalNames), Object.values(rangeNames), Object.values(levelNames)]) {
      assert.ok(labels.every(label => label[language].trim()))
    }
    assert.ok(comfort[language] && educational[language])
  }
})

test('English and Spanish PDFs contain routine metadata, exercise content, notes, authorship and notices', () => {
  const routine = createRoutine({ goal: 'resonance', range: 'unknown', level: 'advanced', minutes: 15 }, new Date('2026-01-02T12:00:00Z'))
  for (const locale of ['en', 'es'] as const) {
    const pdf = routinePdf(routine, locale)
    const content = Buffer.from(pdf.output('arraybuffer')).toString('latin1')
    assert.ok(content.startsWith('%PDF-'))
    assert.ok(pdf.getNumberOfPages() >= 2)
    assert.ok(content.includes('The Vocal Warm-Up'))
    assert.ok(content.includes('2026'))
    assert.ok(content.includes(goalNames.resonance[locale]))
    assert.ok(content.includes(rangeNames.unknown[locale]))
    assert.ok(content.includes(levelNames.advanced[locale]))
    assert.ok(content.includes('15 min'))
    assert.ok(content.includes('Irene García Martín'))
    assert.ok(content.includes(educational[locale].split('. ')[0]))
    assert.ok(content.includes(locale === 'es' ? 'Patrón de referencia' : 'Reference pattern'))
    for (const step of routine.steps) assert.ok(content.includes(exerciseById(step.id).title[locale]))
  }
})
