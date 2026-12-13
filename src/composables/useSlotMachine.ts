import { computed, onScopeDispose, ref } from 'vue'

// Drives a vertical "slot machine" word strip: a stack of rows translated so
// one row shows at a time. Call `play()` to (re)run the sequence from the top,
// or `loop(ms)` to play now and replay every `ms` milliseconds.

export type SlotMode = 'none' | 'tick' | 'spin'

/** One beat of the animation: after `at` ms, move to row `step` using `mode`'s easing. */
export interface SlotStep {
  at: number
  step: number | 'last'
  mode: SlotMode
}

const TRANSITIONS: Record<SlotMode, string> = {
  none: 'none',
  tick: 'transform 0.6s cubic-bezier(0.34, 1.45, 0.64, 1)',
  spin: 'transform 2.2s cubic-bezier(0.12, 0.7, 0.18, 1.04)',
}

export function useSlotMachine(count: number, sequence: SlotStep[], lineEm = 1.12) {
  const last = count - 1
  const step = ref(0)
  const mode = ref<SlotMode>('none')
  let timers: number[] = []
  let repeat: number | undefined

  const stripStyle = computed(() => ({
    transform: `translateY(-${((last - step.value) * lineEm).toFixed(2)}em)`,
    transition: TRANSITIONS[mode.value],
  }))

  /** Cancel any pending beats, leaving the strip where it is. */
  function stop() {
    timers.forEach(clearTimeout)
    timers = []
  }

  /** Snap to a row instantly, with no transition. */
  function jumpTo(i: number) {
    mode.value = 'none'
    step.value = i
  }

  /** Restart the sequence from the first row. Safe to call mid-animation. */
  function play() {
    stop()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return jumpTo(last)
    jumpTo(0)
    // The reset above must paint before the first beat; if a sequence ever
    // starts at `at: 0`, schedule it inside a double requestAnimationFrame.
    for (const s of sequence) {
      timers.push(window.setTimeout(() => {
        step.value = s.step === 'last' ? last : s.step
        mode.value = s.mode
      }, s.at))
    }
  }

  /** Play now, then replay every `intervalMs`, skipping beats while the tab is hidden. */
  function loop(intervalMs: number) {
    clearInterval(repeat)
    play()
    repeat = window.setInterval(() => {
      if (!document.hidden) play()
    }, intervalMs)
  }

  onScopeDispose(() => {
    stop()
    clearInterval(repeat)
  })
  return { stripStyle, play, loop, stop }
}
