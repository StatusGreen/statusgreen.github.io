<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// Slot-machine headline: words stacked bottom-up so the strip slides down and
// each new word drops in from the top, ending on "Canada."
const SLOT_WORDS = [
  'Ontario.', 'Québec.', 'British Columbia.', 'Alberta.', 'Manitoba.', 'Nova Scotia.',
  'Saskatchewan.', 'New Brunswick.', 'P.E.I.', 'Newfoundland.', 'Ontario.', 'Québec.',
  'Alberta.', 'Manitoba.', 'Canada.',
]
const LINE = 1.12 // em, height of one slot row
const last = SLOT_WORDS.length - 1
const words = SLOT_WORDS.slice().reverse()

const step = ref(0)
const mode = ref<'none' | 'tick' | 'spin'>('none')
const timers: number[] = []

const stripStyle = computed(() => ({
  transform: `translateY(-${((last - step.value) * LINE).toFixed(2)}em)`,
  transition:
    mode.value === 'tick' ? 'transform 0.6s cubic-bezier(0.34, 1.45, 0.64, 1)'
    : mode.value === 'spin' ? 'transform 2.2s cubic-bezier(0.12, 0.7, 0.18, 1.04)'
    : 'none',
}))

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    step.value = last
    return
  }
  const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms))
  at(2200, () => { step.value = 1; mode.value = 'tick' })
  at(4400, () => { step.value = 2; mode.value = 'tick' })
  at(6600, () => { step.value = 3; mode.value = 'tick' })
  at(8800, () => { step.value = last; mode.value = 'spin' })
})
onBeforeUnmount(() => timers.forEach(clearTimeout))

const products = [
  { name: 'Advanced Coder View', status: 'Ready to deploy', kind: 'ok' },
  { name: 'Regimen Management', status: 'Ready to deploy', kind: 'ok' },
  { name: 'Your workflow problem', status: 'Built to order', kind: 'info' },
] as const
</script>

<template>
  <section id="top" class="mx-auto flex max-w-[1200px] flex-wrap items-center gap-16 px-6 pt-16 pb-20 md:px-8 md:pt-24 md:pb-22">
    <div class="flex min-w-0 flex-[999_1_520px] flex-col gap-7">
      <p class="eyebrow text-primary">Canadian EMR development · Oracle Health (Cerner)</p>
      <h1 class="font-display text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.025em] text-ink-strong">
        Your EMR was built for the U.S. We make it work for
        <span class="sr-only">Canada.</span>
        <span aria-hidden="true" class="block h-[1.12em] overflow-hidden text-primary">
          <span class="block will-change-transform" :style="stripStyle">
            <span v-for="(w, i) in words" :key="i" class="block h-[1.12em] leading-[1.12em] whitespace-nowrap">{{ w }}</span>
          </span>
        </span>
      </h1>
      <p class="m-0 max-w-[600px] text-lg leading-[1.55] text-body md:text-xl">
        We’re a Canadian development team that builds tools directly inside Oracle Cerner PowerChart — fixing
        the everyday gaps American-built software leaves for Canadian hospitals.
      </p>
      <div class="flex flex-wrap gap-3 pt-2">
        <a href="mailto:info@statusgreensolutions.ca"
          class="inline-flex min-h-13 items-center rounded-md bg-primary px-6 py-4 font-semibold text-white transition-colors hover:bg-primary-hover">
          Tell us about your problem
        </a>
        <a href="#solutions"
          class="inline-flex min-h-13 items-center rounded-md border border-line-strong px-6 py-4 font-semibold text-primary transition-colors hover:bg-primary-tint">
          See ready-made solutions
        </a>
      </div>
    </div>

    <div class="flex min-w-0 flex-[1_1_360px] flex-col gap-1 rounded-xl border border-line bg-surface p-7 shadow-[0_12px_32px_rgba(15,40,32,0.06)]">
      <p class="mb-3 text-[13px] font-semibold tracking-[0.06em] text-subtle uppercase">Embedded in PowerChart</p>
      <div v-for="p in products" :key="p.name"
        class="flex items-center justify-between gap-3 border-t border-line-soft py-3.5">
        <span class="font-semibold">{{ p.name }}</span>
        <span class="inline-flex shrink-0 items-center gap-2 rounded-full px-2.5 py-1.5 text-[13px] font-semibold"
          :class="p.kind === 'ok' ? 'bg-ok-bg text-ok-ink' : 'bg-info-bg text-info-ink'">
          <span class="h-2 w-2 rounded-full" :class="p.kind === 'ok' ? 'bg-signal' : 'bg-info'" />
          {{ p.status }}
        </span>
      </div>
      <p class="mt-3 text-sm leading-normal text-subtle">
        No bolt-ons or external workarounds — every tool lives inside the clinician’s existing workflow.
      </p>
    </div>
  </section>
</template>
