import { useId, useRef, useState } from 'react'
import { copy } from './copy.ts'
import { ExerciseText, PatternControls, Select } from './controls.tsx'
import { exerciseById, goals } from './exercises.ts'
import type { ExerciseId, Goal, Locale } from './exercises.ts'
import { categories, difficulties, difficultyOf, findExercises } from './library.ts'
import type { Difficulty } from './library.ts'
import { melodyFor } from './routine.ts'

export function Library({ locale, planned, onAdd, openStudio }: {
  locale: Locale; planned: readonly ExerciseId[]; onAdd: (id: ExerciseId) => void; openStudio: () => void
}) {
  const t = copy[locale]
  const [category, setCategory] = useState<Goal>()
  const [selected, setSelected] = useState<ExerciseId>()
  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all')
  const heading = useRef<HTMLHeadingElement>(null)
  const searchId = useId()
  const results = findExercises(locale, query, category, difficulty === 'all' ? undefined : difficulty)
  const exercise = selected && exerciseById(selected)
  const melody = selected && melodyFor(selected, 'beginner', 'unknown')
  const featured = category && categories[category]

  function show(nextCategory?: Goal, nextExercise?: ExerciseId) {
    setCategory(nextCategory)
    setSelected(nextExercise)
    window.scrollTo(0, 0)
    heading.current?.focus()
  }

  return <>
    <h1 tabIndex={-1} ref={heading}>{exercise ? exercise.title[locale] : featured ? featured.name[locale] : t.library}</h1>
    <p className="lead">{exercise ? categories[exercise.category].name[locale] : featured ? featured.description[locale] : t.libraryIntro}</p>
    {(category || selected) && <div className="actions library-nav">
      <button onClick={() => { setQuery(''); setDifficulty('all'); show() }}>{t.backLibrary}</button>
      {selected && category && <button onClick={() => show(category)}>{t.backCategory}</button>}
    </div>}
    {selected && exercise ? <article className="panel exercise-sheet">
      <p className="meta">{t.difficulty} · {t[difficultyOf(selected)]}</p>
      <h2>{t.exerciseObjective}</h2>
      <p className="objective">{exercise.objective[locale]}</p>
      <h2>{t.instructions}</h2>
      <ExerciseText exercise={exercise} locale={locale} />
      {melody && <PatternControls melody={melody} locale={locale} />}
      <div className="actions">
        {planned.includes(selected)
          ? <><span role="status">{t.inRoutine}</span><button onClick={openStudio}>{t.openStudio}</button></>
          : <button className="primary" onClick={() => onAdd(selected)}>{t.addExercise}</button>}
      </div>
    </article> : <>
      <div className="panel library-filters">
        <div className="select-field">
          <label htmlFor={searchId}>{t.searchExercise}</label>
          <input id={searchId} type="search" value={query} onChange={event => setQuery(event.target.value)} />
        </div>
        <Select label={t.difficulty} value={difficulty} options={['all', ...difficulties]}
          name={key => key === 'all' ? t.allDifficulties : t[key]} onChange={setDifficulty} />
      </div>
      {!category && <div className="category-grid">
        {goals.map(goal => {
          const item = categories[goal]
          const count = findExercises(locale, '', goal).length
          return <button className="panel category-card" key={goal} onClick={() => {
            setQuery('')
            setDifficulty('all')
            show(goal)
          }}>
            <span className="category-icon" aria-hidden="true">{item.icon}</span>
            <strong>{item.name[locale]}</strong>
            <span>{item.description[locale]}</span>
            <small>{count} {count === 1 ? t.exerciseSingular : t.exercisePlural}</small>
          </button>
        })}
      </div>}
      {(category || query.trim() || difficulty !== 'all') && <div className="library-grid">
        {!results.length && <p role="status">{t.noExercises}</p>}
        {results.map(id => {
          const item = exerciseById(id)
          return <article className="panel library-card" key={id}>
            <p className="meta">{categories[item.category].name[locale]} · {t[difficultyOf(id)]}</p>
            <h2><button className="text-button" onClick={() => show(category, id)}>{item.title[locale]}</button></h2>
            <p>{item.objective[locale]}</p>
          </article>
        })}
      </div>}
    </>}
  </>
}
