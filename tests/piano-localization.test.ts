import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('the piano renders its range, tuning, keys, starting-note options and pattern in the selected language', async () => {
  const vite = await createServer({ configFile: false, server: { middlewareMode: true }, appType: 'custom' })
  try {
    const { Piano } = await vite.ssrLoadModule('/src/Piano.tsx') as typeof import('../src/Piano.tsx')
    for (const [locale, naturalNotes, sharp, tuning] of [
      ['en', ['C', 'D', 'E', 'F', 'G', 'A', 'B'], 'C#', 'A'],
      ['es', ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], 'Do#', 'La'],
    ] as const) {
      const html = renderToStaticMarkup(createElement(Piano, { locale }))
      const [first, , , , , , last] = naturalNotes
      assert.ok(html.includes(`${first}3–${last}4 · ${tuning}4 = 440 Hz`))
      const keys = [...html.matchAll(/class="piano-key [^"]+"[^>]*>([^<]+)<\/button>/g)].map(match => match[1])
      assert.deepEqual(keys.filter(name => !name.includes('#')), [3, 4].flatMap(octave => naturalNotes.map(note => note + octave)))
      assert.equal(keys[1], sharp + '3')
      const options = [...html.matchAll(/<option value="\d+"[^>]*>([^<]+)<\/option>/g)].map(match => match[1])
      assert.deepEqual(options.filter(name => keys.slice(0, 12).includes(name)), keys.slice(0, 12))
      const pattern = html.match(/<span class="notes">([\s\S]*?)<\/span><\/span>/)?.[1]
      assert.ok(pattern)
      assert.deepEqual([...pattern.matchAll(/<span>([^<]+)/g)].map(match => match[1]), [...naturalNotes.map(note => note + '3'), first + '4'])
    }
  } finally {
    await vite.close()
  }
})
