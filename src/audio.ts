import type { Melody } from './routine.ts'
import { transpose } from './routine.ts'

export class PatternPlayer {
  private context?: AudioContext
  private voices: OscillatorNode[] = []
  private revision = 0

  async play(melody: Melody, shift: number, finished: () => void) {
    this.stop()
    const revision = this.revision
    const context = this.context ??= new AudioContext()
    await context.resume()
    if (revision !== this.revision) return
    const notes = transpose(melody, shift)
    const start = context.currentTime + 0.04
    for (const [index, note] of notes.entries()) {
      const onset = start + index * melody.beat
      const end = onset + melody.beat * 0.96
      const frequency = 440 * 2 ** ((note - 69) / 12)
      for (const [partial, volume] of [[1, 0.13], [2, 0.042], [3, 0.017], [4, 0.008]]) {
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        oscillator.frequency.value = frequency * partial
        oscillator.connect(gain).connect(context.destination)
        gain.gain.setValueAtTime(0.0001, onset)
        gain.gain.linearRampToValueAtTime(volume, onset + 0.009)
        gain.gain.exponentialRampToValueAtTime(0.0001, end)
        oscillator.onended = () => {
          oscillator.disconnect()
          gain.disconnect()
          this.voices = this.voices.filter(voice => voice !== oscillator)
          if (revision === this.revision && !this.voices.length) finished()
        }
        this.voices.push(oscillator)
        oscillator.start(onset)
        oscillator.stop(end)
      }
    }
  }

  stop() {
    this.revision++
    for (const voice of this.voices) {
      voice.disconnect()
      voice.stop()
    }
    this.voices = []
  }

  dispose() {
    this.stop()
    if (this.context) void this.context.close().catch(() => undefined)
    this.context = undefined
  }
}
