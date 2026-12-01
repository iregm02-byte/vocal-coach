import { useEffect, useId, useRef, useState } from 'react'
import { PatternPlayer } from './audio.ts'
import { copy } from './copy.ts'
import type { Exercise, Locale } from './exercises.ts'
import { maxShift, noteName, transpose } from './routine.ts'
import type { Melody } from './routine.ts'

export function Select<T extends string | number>({ label, value, options, name, onChange, hint }: {
  label: string; value: T; options: readonly T[]; name: (value: T) => string; onChange: (value: T) => void; hint?: string
}) {
  const id = useId()
  return <div className="select-field">
    <label htmlFor={id}>{label}</label>
    <select id={id} aria-describedby={hint ? id + '-hint' : undefined} value={value} onChange={event => {
      const match = options.find(option => String(option) === event.target.value)
      if (match !== undefined) onChange(match)
    }}>
      {options.map(option => <option key={option} value={option}>{name(option)}</option>)}
    </select>
    {hint && <small id={id + '-hint'}>{hint}</small>}
  </div>
}

export function Notes({ notes, locale, active }: { notes: readonly number[]; locale: Locale; active?: number }) {
  return <span className="notes">{notes.map((note, index) =>
    <span key={index} aria-current={index === active ? 'true' : undefined}>{noteName(note, locale)}</span>)}</span>
}

export function ExerciseText({ exercise, locale }: { exercise: Exercise; locale: Locale }) {
  return <>
    <p>{exercise.instructions[locale]}</p>
    <p className="tip"><strong>{copy[locale].recommendation}</strong> {exercise.recommendation[locale]}</p>
  </>
}

export function usePlayback(enabled = true) {
  const player = useRef<PatternPlayer | null>(null)
  const revision = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [active, setActive] = useState<{ note: number; index: number }>()
  const [error, setError] = useState(false)

  useEffect(() => () => {
    revision.current++
    player.current?.dispose()
  }, [])

  useEffect(() => {
    if (enabled) return
    revision.current++
    player.current?.dispose()
    setPlaying(false)
    setActive(undefined)
  }, [enabled])

  function stop() {
    revision.current++
    player.current?.stop()
    setPlaying(false)
    setActive(undefined)
  }

  async function play(notes: readonly number[], beat: number, repeat = false) {
    const request = ++revision.current
    setError(false)
    setPlaying(true)
    setActive(undefined)
    try {
      player.current ??= new PatternPlayer()
      await player.current.play({
        notes, beat, repeat,
        noteChanged: (note, index) => setActive({ note, index }),
        finished: () => {
          setPlaying(false)
          setActive(undefined)
        },
      })
    } catch {
      if (request === revision.current) {
        stop()
        setError(true)
      }
    }
  }

  return { playing, active, error, play, stop }
}

const shifts = Array.from({ length: maxShift * 2 + 1 }, (_, index) => index - maxShift)
export function PatternControls({ melody, locale, transposable = false, enabled = true }: {
  melody: Melody; locale: Locale; transposable?: boolean; enabled?: boolean
}) {
  const t = copy[locale]
  const [shift, setShift] = useState(0)
  const audio = usePlayback(enabled)
  const notes = transpose(melody, shift)

  return <section className="pattern">
    <h3>{t.pattern}</h3>
    <Notes notes={notes} locale={locale} active={audio.active?.index} />
    <div className="pattern-controls">
      {transposable && <Select label={t.semitones} value={shift} options={shifts}
        name={value => value > 0 ? '+' + value : String(value)}
        onChange={value => { audio.stop(); setShift(value) }} />}
      <div className="actions">
        <button className="primary" onClick={() => audio.play(notes, melody.beat)} disabled={audio.playing}>{t.play}</button>
        <button onClick={audio.stop} disabled={!audio.playing}>{t.stop}</button>
      </div>
    </div>
    {audio.error && <p role="alert">{t.audioError}</p>}
  </section>
}
