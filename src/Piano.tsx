import { useState } from 'react'
import { Notes, Select, usePlayback } from './controls.tsx'
import { copy } from './copy.ts'
import type { Locale } from './exercises.ts'
import { frequencyFor, keyboardKeys, octaves, pianoPattern, pianoPatternIds, pianoPatterns, pitchClasses, speeds } from './piano.ts'
import type { PianoPattern } from './piano.ts'
import { noteName } from './routine.ts'

export function Piano({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const [octave, setOctave] = useState<typeof octaves[number]>(3)
  const [root, setRoot] = useState<typeof pitchClasses[number]>(0)
  const [pattern, setPattern] = useState<PianoPattern>('ascending')
  const [bpm, setBpm] = useState<typeof speeds[number]>(100)
  const [loop, setLoop] = useState(false)
  const [selected, setSelected] = useState<number>()
  const [source, setSource] = useState<'key' | 'pattern'>('key')
  const audio = usePlayback()
  const melody = pianoPattern(pattern, octave, root, bpm)
  const shown = audio.active?.note ?? selected

  function changeOctave(value: typeof octave) {
    audio.stop()
    setOctave(value)
    setSelected(undefined)
  }

  return <>
    <h1>{t.piano}</h1>
    <p className="lead">{t.pianoIntro}</p>
    <section className="panel piano-panel">
      <div className="piano-header">
        <div>
          <h2>{t.keyboard}</h2>
          <p className="meta">{noteName((octave + 1) * 12, locale)}–{noteName((octave + 3) * 12 - 1, locale)} · {noteName(69, locale)} = 440 Hz</p>
        </div>
        <div className="octave-control">
          <button aria-label={t.lowerOctave} onClick={() => changeOctave(octaves[octaves.indexOf(octave) - 1])}
            disabled={octave === octaves[0]}><span aria-hidden="true">−</span></button>
          <Select label={t.octave} value={octave} options={octaves} name={String} onChange={changeOctave} />
          <button aria-label={t.higherOctave} onClick={() => changeOctave(octaves[octaves.indexOf(octave) + 1])}
            disabled={octave === octaves.at(-1)}><span aria-hidden="true">+</span></button>
        </div>
      </div>
      <div className="keyboard-scroll">
        <div className="keyboard" role="group" aria-label={t.keyboard}>
          {keyboardKeys(octave).map(({ midi, black, position }) => <button
            key={midi}
            className={black ? 'piano-key black-key' : 'piano-key white-key'}
            data-playing={audio.active?.note === midi || undefined}
            style={{ left: `${position / 14 * 100}%` }}
            onClick={() => {
              setSelected(midi)
              setSource('key')
              void audio.play([midi], 0.9)
            }}
          >{noteName(midi, locale)}</button>)}
        </div>
      </div>
      <p className="keyboard-hint meta">{t.keyboardScroll}</p>
      <div className="piano-footer">
        <div>
          <p className="meta">{t.selectedPitch}</p>
          <p className="pitch-readout">{shown === undefined ? '—' : `${noteName(shown, locale)} · ${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(frequencyFor(shown))} Hz`}</p>
        </div>
        <button onClick={audio.stop} disabled={!audio.playing}>{t.stop}</button>
      </div>
    </section>
    <section className="panel piano-pattern">
      <h2>{t.pianoPatterns}</h2>
      <div className="piano-options">
        <Select label={t.patternChoice} value={pattern} options={pianoPatternIds}
          name={id => pianoPatterns[id].name[locale]} onChange={value => { audio.stop(); setPattern(value) }} />
        <Select label={t.startingNote} value={root} options={pitchClasses}
          name={pitch => noteName((octave + 1) * 12 + pitch, locale)} onChange={value => { audio.stop(); setRoot(value) }} />
        <Select label={t.speed} value={bpm} options={speeds}
          name={value => `${value} ${t.bpm}`} onChange={value => { audio.stop(); setBpm(value) }} />
      </div>
      <Notes notes={melody.notes} active={source === 'pattern' ? audio.active?.index : undefined} locale={locale} />
      <div className="actions">
        <button className="primary" onClick={() => {
          setSelected(undefined)
          setSource('pattern')
          void audio.play(melody.notes, melody.beat, loop)
        }}>{t.play}</button>
        <button onClick={audio.stop} disabled={!audio.playing}>{t.stop}</button>
        <label className="loop"><input type="checkbox" checked={loop} onChange={event => {
          audio.stop()
          setLoop(event.target.checked)
        }} /> {t.loop}</label>
      </div>
      {audio.error && <p role="alert">{t.audioError}</p>}
    </section>
  </>
}
