<script setup lang="ts">
import { onMounted } from 'vue'
import { useSlotMachine, type SlotStep } from '../composables/useSlotMachine'

// Slot-machine headline: words stacked bottom-up so the strip slides down and
// each new word drops in from the top, ending on "Canada."
const SLOT_WORDS = [
  'Ontario.', 'Québec.', 'British Columbia.', 'Alberta.', 'Manitoba.', 'Nova Scotia.',
  'Saskatchewan.', 'New Brunswick.', 'P.E.I.', 'Newfoundland.', 'Ontario.', 'Québec.',
  'Alberta.', 'Manitoba.', 'Canada.',
]
const LINE = 1.12 // em, height of one slot row
const words = SLOT_WORDS.slice().reverse()

// Three slow ticks through the first provinces, then a long spin landing on "Canada."
const SEQUENCE: SlotStep[] = [
  { at: 2200, step: 1, mode: 'tick' },
  { at: 4400, step: 2, mode: 'tick' },
  { at: 6600, step: 3, mode: 'tick' },
  { at: 8800, step: 'last', mode: 'spin' },
]

const { stripStyle, play: replayHeadline } = useSlotMachine(SLOT_WORDS.length, SEQUENCE, LINE)
onMounted(replayHeadline)
defineExpose({ replayHeadline })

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
