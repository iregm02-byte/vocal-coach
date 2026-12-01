import { jsPDF } from 'jspdf'
import { exerciseById, goalNames, levelNames, rangeNames } from './exercises.ts'
import type { Locale } from './exercises.ts'
import { clockText, comfort, educational, noteName } from './routine.ts'
import type { Routine } from './routine.ts'

export function routinePdf(routine: Routine, locale: Locale) {
  const es = locale === 'es'
  const pdf = new jsPDF()
  const date = new Intl.DateTimeFormat(es ? 'es-ES' : 'en-GB', { dateStyle: 'long' }).format(routine.date)
  pdf.setProperties({ title: 'The Vocal Warm-Up', author: 'Irene García Martín' })
  let y = 22

  function paragraph(text: string, size = 10, bold = false) {
    pdf.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size)
    const lines: string[] = pdf.splitTextToSize(text, 166)
    const lineHeight = size * 0.46
    for (const line of lines) {
      if (y + lineHeight > 277) {
        pdf.addPage()
        y = 22
      }
      pdf.text(line, 22, y)
      y += lineHeight
    }
    y += 1.8
  }

  pdf.setTextColor('#263d36')
  paragraph('The Vocal Warm-Up', 24, true)
  paragraph(`${es ? 'Rutina generada el' : 'Routine generated on'} ${date}`)
  const { goal, range, level, minutes } = routine.settings
  paragraph(`${es ? 'Objetivo' : 'Goal'}: ${goalNames[goal][locale]}\n${es ? 'Rango autopercibido' : 'Self-reported range'}: ${rangeNames[range][locale]}\n${es ? 'Experiencia' : 'Experience'}: ${levelNames[level][locale]}\n${es ? 'Duración total' : 'Total duration'}: ${minutes} min`)
  y += 4
  for (const [index, step] of routine.steps.entries()) {
    if (y > 248) {
      pdf.addPage()
      y = 22
    }
    const exercise = exerciseById(step.id)
    paragraph(`${index + 1}. ${exercise.title[locale]}  |  ${clockText(step.seconds)}`, 13, true)
    paragraph(exercise.objective[locale], 10, true)
    paragraph(exercise.instructions[locale])
    paragraph(step.instructions[locale])
    paragraph(exercise.recommendation[locale])
    if (step.melody) paragraph(`${es ? 'Patrón de referencia' : 'Reference pattern'}: ${step.melody.notes.map(note => noteName(note, locale)).join('  ·  ')}`)
    y += 4
  }
  paragraph(comfort[locale])
  paragraph(educational[locale])
  paragraph(`${es ? 'Autoría del software' : 'Software author'}: Irene García Martín`)
  for (let page = 1; page <= pdf.getNumberOfPages(); page++) {
    pdf.setPage(page).setFontSize(9).text(`${page} / ${pdf.getNumberOfPages()}`, 188, 287, { align: 'right' })
  }
  return pdf
}
