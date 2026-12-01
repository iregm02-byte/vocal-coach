import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ExerciseText, Notes, PatternControls, Select } from './controls.tsx'
import { Info } from './Info.tsx'
import { Library } from './Library.tsx'
import { Piano } from './Piano.tsx'
import { customizeRoutine, phaseFor } from './phases.ts'
import {
  durations, exerciseById, goalNames, goals, levelNames, levels, rangeNames, ranges,
} from './exercises.ts'
import type { ExerciseId, Locale, Settings } from './exercises.ts'
import { clockText, comfort, createRoutine, educational } from './routine.ts'
import type { Routine } from './routine.ts'
import { pauseTimer, resetTimer, startTimer, tick } from './timer.ts'
import { copy } from './copy.ts'
import './styles.css'

const sections = ['studio', 'practice', 'library', 'piano'] as const
const infoSections = ['guide', 'about'] as const
type Section = typeof sections[number] | typeof infoSections[number]
const defaults: Settings = { goal: 'full', range: 'unknown', level: 'beginner', minutes: 10 }
const initialLocale: Locale = navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'

function Practice({ routine, locale, active }: { routine: Routine; locale: Locale; active: boolean }) {
  const t = copy[locale]
  const [index, setIndex] = useState(0)
  const [timer, setTimer] = useState(() => resetTimer(routine.steps[0].seconds))
  const [logged, setLogged] = useState<Record<number, number>>({})
  const [finished, setFinished] = useState(false)
  const [completed, setCompleted] = useState<ExerciseId[]>([])
  const current = routine.steps[index]
  const exercise = exerciseById(current.id)
  const remaining = Math.ceil(timer.remaining / 1000)
  const running = timer.deadline !== null
  const total = routine.settings.minutes * 60
  const elapsed = current.seconds * 1000 - timer.remaining
  const progress = Math.floor(routine.steps.reduce((sum, _, i) => sum + (i === index ? elapsed : (logged[i] ?? 0)), 0) / 1000)

  useEffect(() => {
    if (!active) setTimer(value => pauseTimer(value, performance.now()))
  }, [active])

  useEffect(() => {
    if (!running || !active) return
    const id = window.setInterval(() => setTimer(value => tick(value, performance.now())), 100)
    return () => window.clearInterval(id)
  }, [running, active])

  function goTo(next: number) {
    const snapshot = pauseTimer(timer, performance.now())
    const carried = { ...logged, [index]: current.seconds * 1000 - snapshot.remaining }
    setLogged(carried)
    setIndex(next)
    setTimer({ remaining: routine.steps[next].seconds * 1000 - (carried[next] ?? 0), deadline: null })
  }

  function finish() {
    setTimer(value => pauseTimer(value, performance.now()))
    setFinished(true)
  }

  function toggleCompletion() {
    setTimer(value => pauseTimer(value, performance.now()))
    setCompleted(previous => previous.includes(current.id)
      ? previous.filter(id => id !== current.id)
      : [...previous, current.id])
  }

  return <div hidden={!active}>
    <h1>{t.practice}</h1>
    <div className="layout practice">
      <aside className="panel">
        <h2>{t.progress}</h2>
        <progress aria-label={t.progress} max={total} value={progress} />
        <p className="muted">{clockText(progress)} / {clockText(total)}</p>
        <p><strong>{t.stepsCompleted}</strong> {completed.length} / {routine.steps.length}</p>
        <ol className="practice-list">
          {routine.steps.map((step, i) => {
            const done = (i === index ? remaining === 0 : logged[i] === step.seconds * 1000)
            const activeStep = i === index && !finished
            const partiallyPractised = (i === index ? elapsed : (logged[i] ?? 0)) > 0
            const status = completed.includes(step.id) ? t.completed : done ? t.elapsed : activeStep ? t.current : partiallyPractised ? t.inProgress : t.upcoming
            return <li key={step.id} aria-current={activeStep ? 'step' : undefined}>
              {exerciseById(step.id).title[locale]} <small>{status}</small>
            </li>
          })}
        </ol>
      </aside>
      {finished ? <section className="panel">
        <h2 role="status">{t.finished}</h2>
        <button className="primary" onClick={() => {
          setFinished(false)
          setLogged({})
          setIndex(0)
          setCompleted([])
          setTimer(resetTimer(routine.steps[0].seconds))
        }}>{t.repeat}</button>
      </section> : <section className="panel">
        <p className="meta">{t.step} {index + 1} / {routine.steps.length}</p>
        <h2>{exercise.title[locale]}</h2>
        <p className="objective">{exercise.objective[locale]}</p>
        <ExerciseText exercise={exercise} locale={locale} />
        <p><strong>{t.levelGuide}</strong> {current.instructions[locale]}</p>
        {current.melody && <PatternControls key={current.id} melody={current.melody} locale={locale} transposable enabled={active} />}
        {!current.melody && <p className="muted">{t.noPattern}</p>}
        <div className="timer-block">
          <div><small>{t.remaining}</small><div className="timer">{clockText(remaining)}</div></div>
          <div className="actions">
            {running ? <button className="primary" onClick={() => setTimer(value => pauseTimer(value, performance.now()))}>{t.pause}</button>
              : <button className="primary" disabled={remaining === 0} onClick={() => setTimer(value => startTimer(value, performance.now()))}>{t.start}</button>}
            <button onClick={() => setTimer(resetTimer(current.seconds))}>{t.restart}</button>
          </div>
          {remaining === 0 && <p role="status">{t.timeUp}</p>}
        </div>
        <div className="actions practice-controls">
          <button disabled={index === 0} onClick={() => goTo(index - 1)}>{t.previous}</button>
          <button disabled={index === routine.steps.length - 1} onClick={() => goTo(index + 1)}>{t.next}</button>
          <button onClick={toggleCompletion}>{completed.includes(current.id) ? t.undoComplete : t.markComplete}</button>
          <button onClick={finish}>{t.finish}</button>
        </div>
      </section>}
    </div>
  </div>
}

function App() {
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const [section, setSection] = useState<Section>('studio')
  const [settings, setSettings] = useState(defaults)
  const [generated, setGenerated] = useState(() => createRoutine(defaults))
  const [additions, setAdditions] = useState<ExerciseId[]>([])
  const routine = customizeRoutine(generated, additions)
  const [revision, setRevision] = useState(0)
  const [pdfError, setPdfError] = useState(false)
  const main = useRef<HTMLElement>(null)
  const t = copy[locale]

  useEffect(() => { document.documentElement.lang = locale }, [locale])

  function navigate(next: Section) {
    setSection(next)
    main.current?.focus()
    window.scrollTo(0, 0)
  }

  function change<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings(previous => ({ ...previous, [key]: value }))
  }

  async function download() {
    setPdfError(false)
    try {
      const { routinePdf } = await import('./pdf.ts')
      routinePdf(routine, locale).save(`the-vocal-warm-up-${locale}.pdf`)
    } catch {
      setPdfError(true)
    }
  }

  return <>
    <a className="skip" href="#content">{t.skip}</a>
    <header>
      <div className="masthead">
        <div className="brand"><span className="mark" aria-hidden="true">♫</span> The Vocal Warm-Up</div>
        <div className="languages" role="group" aria-label={locale === 'es' ? 'Idioma' : 'Language'}>
          <button lang="en" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>English</button>
          <button lang="es" aria-pressed={locale === 'es'} onClick={() => setLocale('es')}>Español</button>
        </div>
      </div>
      <nav aria-label={locale === 'es' ? 'Navegación principal' : 'Main navigation'}>
        {sections.map(item => <button key={item} aria-current={item === section ? 'page' : undefined}
          onClick={() => navigate(item)}>{t[item]}</button>)}
      </nav>
    </header>
    <main id="content" ref={main} tabIndex={-1}>
      {section === 'studio' && <>
        <div className="hero">
          <h1>{t.studio}</h1>
          <p>{t.introduction}</p>
          <div className="staff" aria-hidden="true"><span>♪</span><span>♫</span><span>♪</span></div>
        </div>
        <div className="layout studio">
          <form className="panel settings" onSubmit={event => {
            event.preventDefault()
            setGenerated(createRoutine(settings))
            setAdditions([])
            setRevision(value => value + 1)
            setPdfError(false)
          }}>
            <h2>{t.settings}</h2>
            <Select label={t.goal} value={settings.goal} options={goals} name={key => goalNames[key][locale]} onChange={value => change('goal', value)} />
            <Select label={t.range} value={settings.range} options={ranges} name={key => rangeNames[key][locale]} onChange={value => change('range', value)} hint={t.rangeHint} />
            <Select label={t.level} value={settings.level} options={levels} name={key => levelNames[key][locale]} onChange={value => change('level', value)} />
            <Select label={t.duration} value={settings.minutes} options={durations} name={value => value + ' min'} onChange={value => change('minutes', value)} />
            <button className="primary generate" type="submit">{t.generate}</button>
            <span className="sr-only" role="status" key={revision}>{revision > 0 && t.generated}</span>
          </form>
          <section className="panel plan">
            <div className="plan-header">
              <div>
                <h2>{t.plan}</h2>
                <p className="muted">{goalNames[routine.settings.goal][locale]} · {rangeNames[routine.settings.range][locale]} · {levelNames[routine.settings.level][locale]}</p>
              </div>
              <span className="duration">{routine.settings.minutes} min</span>
            </div>
            {additions.length > 0 && <p className="muted">{t.customPlan}</p>}
            <ol>
              {routine.steps.map((step, i) => {
                const exercise = exerciseById(step.id)
                const phase = phaseFor(step.id)
                const firstInPhase = i === 0 || phase !== phaseFor(routine.steps[i - 1].id)
                return <li key={step.id}>
                  {firstInPhase && <div className="phase-label"><h3>{phase.name[locale]}</h3><p>{phase.purpose[locale]}</p></div>}
                  <details>
                  <summary><span className="step-count" aria-hidden="true">{i + 1}</span><span className="summary-text">
                    <strong>{exercise.title[locale]}</strong><small>{exercise.objective[locale]}</small>
                  </span><span className="step-time">{clockText(step.seconds)}</span></summary>
                  <div className="detail"><ExerciseText exercise={exercise} locale={locale} />
                    <p><strong>{t.levelGuide}</strong> {step.instructions[locale]}</p>
                    {step.melody && <><small>{t.pattern}</small><Notes notes={step.melody.notes} locale={locale} /></>}
                    {additions.includes(step.id) && <button onClick={() => {
                      setAdditions(previous => previous.filter(id => id !== step.id))
                      setRevision(value => value + 1)
                      setPdfError(false)
                    }}>{t.removeExercise}</button>}
                  </div>
                </details></li>
              })}
            </ol>
            <div className="actions">
              <button className="primary" onClick={() => navigate('practice')}>{t.begin} <span aria-hidden="true">→</span></button>
              <button onClick={download}>{t.download}</button>
            </div>
            {pdfError && <p role="alert">{t.downloadError}</p>}
          </section>
        </div>
      </>}
      <Practice key={revision} routine={routine} locale={locale} active={section === 'practice'} />
      {section === 'library' && <Library locale={locale} planned={routine.steps.map(step => step.id)}
        onAdd={id => {
          setAdditions(previous => previous.includes(id) ? previous : [...previous, id])
          setRevision(value => value + 1)
          setPdfError(false)
        }} openStudio={() => navigate('studio')} />}
      {section === 'piano' && <Piano locale={locale} />}
      {(section === 'guide' || section === 'about') && <Info locale={locale} section={section} />}
      <aside className="comfort">{comfort[locale]} {educational[locale]}</aside>
    </main>
    <footer>
      <span>{t.author}</span>
      <nav className="footer-nav" aria-label={t.projectLinks}>
        {infoSections.map(item => <button key={item} aria-current={item === section ? 'page' : undefined}
          onClick={() => navigate(item)}>{t[item]}</button>)}
      </nav>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
