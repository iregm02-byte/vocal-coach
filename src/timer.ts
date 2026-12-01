export type Timer = { remaining: number; deadline: number | null }
export const resetTimer = (seconds: number): Timer => ({ remaining: seconds * 1000, deadline: null })

export function tick(timer: Timer, now: number): Timer {
  if (timer.deadline === null) return timer
  const remaining = Math.max(0, timer.deadline - now)
  return { remaining, deadline: remaining > 0 ? timer.deadline : null }
}

export function startTimer(timer: Timer, now: number): Timer {
  if (timer.deadline !== null || timer.remaining === 0) return timer
  return { ...timer, deadline: now + timer.remaining }
}

export function pauseTimer(timer: Timer, now: number): Timer {
  return { remaining: tick(timer, now).remaining, deadline: null }
}
