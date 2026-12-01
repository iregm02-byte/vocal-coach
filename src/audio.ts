import { frequencyFor } from './piano.ts'

type Playback = {
  notes: readonly number[]
  beat: number
  repeat?: boolean
  noteChanged: (note: number, index: number) => void
  finished: () => void
}

export class PatternPlayer {
  private context?: AudioContext
  private wave?: PeriodicWave
  private cycle?: { output: GainNode; voices: OscillatorNode[]; timers: number[] }
  private revision = 0

  async play(playback: Playback) {
    this.stop()
    const revision = this.revision
    const context = this.context ??= new AudioContext()
    const wave = this.wave ??= context.createPeriodicWave(
      new Float32Array(7), new Float32Array([0, 1, 0.33, 0.18, 0.09, 0.04, 0.025]),
    )
    await context.resume()
    if (revision !== this.revision) return

    const schedule = () => {
      const output = context.createGain()
      output.connect(context.destination)
      const cycle = { output, voices: [] as OscillatorNode[], timers: [] as number[] }
      this.cycle = cycle
      const start = context.currentTime + 0.025

      for (const [index, note] of playback.notes.entries()) {
        const onset = start + index * playback.beat
        const end = onset + playback.beat * 0.97
        const oscillator = context.createOscillator()
        const envelope = context.createGain()
        oscillator.setPeriodicWave(wave)
        oscillator.frequency.value = frequencyFor(note)
        oscillator.connect(envelope).connect(output)
        envelope.gain.setValueAtTime(0.0001, onset)
        envelope.gain.linearRampToValueAtTime(0.23, onset + 0.008)
        envelope.gain.exponentialRampToValueAtTime(0.055, onset + playback.beat * 0.28)
        envelope.gain.exponentialRampToValueAtTime(0.0001, end)
        oscillator.onended = () => {
          oscillator.disconnect()
          envelope.disconnect()
          if (revision !== this.revision || index !== playback.notes.length - 1) return
          for (const timer of cycle.timers) window.clearTimeout(timer)
          output.disconnect()
          this.cycle = undefined
          if (playback.repeat) schedule()
          else playback.finished()
        }
        cycle.voices.push(oscillator)
        cycle.timers.push(window.setTimeout(() => {
          if (revision === this.revision) playback.noteChanged(note, index)
        }, Math.max(0, (onset - context.currentTime) * 1000)))
        oscillator.start(onset)
        oscillator.stop(end)
      }
    }

    schedule()
  }

  stop() {
    this.revision++
    const cycle = this.cycle
    this.cycle = undefined
    if (!cycle || !this.context) return
    const now = this.context.currentTime
    for (const timer of cycle.timers) window.clearTimeout(timer)
    cycle.output.gain.setValueAtTime(0, now)
    cycle.output.disconnect()
    for (const voice of cycle.voices) voice.stop(now)
  }

  dispose() {
    this.stop()
    if (this.context) void this.context.close().catch(() => undefined)
    this.context = undefined
    this.wave = undefined
  }
}
