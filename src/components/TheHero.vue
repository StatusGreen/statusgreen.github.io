<script setup lang="ts">
import { onMounted } from 'vue'
import { useSlotMachine, type SlotStep } from '../composables/useSlotMachine'
import acvScreenshot from '../assets/acv-diagnostics.webp'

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

const REPLAY_EVERY = 2 * 60 * 1000 // ms

const { stripStyle, play: replayHeadline, loop } = useSlotMachine(SLOT_WORDS.length, SEQUENCE, LINE)
onMounted(() => loop(REPLAY_EVERY))
defineExpose({ replayHeadline })
</script>

<template>
  <section id="top" class="mx-auto grid max-w-[1200px] items-center gap-12 px-6 pt-16 pb-20 md:px-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:pt-24 md:pb-22">
    <div class="flex min-w-0 flex-col gap-7">
      <h1 class="type-display text-ink-strong">
        Your EMR was built for the U.S. We make it work for
        <span class="sr-only">Canada.</span>
        <span aria-hidden="true" class="block h-[1.12em] overflow-hidden text-primary">
          <span class="block will-change-transform" :style="stripStyle">
            <span v-for="(w, i) in words" :key="i" class="block h-[1.12em] leading-[1.12em] whitespace-nowrap">{{ w }}</span>
          </span>
        </span>
      </h1>
      <p class="m-0 max-w-[600px] text-lg leading-[1.55] text-body md:text-xl">
        We’re a Canadian development team that builds tools directly inside Oracle Health PowerChart — fixing
        the everyday gaps American-built software leaves for Canadian hospitals.
      </p>
      <div class="flex flex-wrap gap-3 pt-2">
        <a href="#solutions"
          class="inline-flex min-h-13 items-center rounded-md border border-line-strong px-6 py-4 font-semibold text-primary transition-colors hover:bg-primary-tint">
          See ready-made solutions
        </a>
      </div>
    </div>

    <!-- Screenshot tilted like a monitor seen from the left, fading into the page on its left edge. -->
    <div class="min-w-0 [perspective:1400px]">
      <img :src="acvScreenshot" width="1600" height="800"
        class="block aspect-[5/4] w-full rounded-xl border border-line bg-surface object-cover object-left-top shadow-card [mask-image:linear-gradient(to_right,transparent,black_40%)] md:[transform:rotateY(-18deg)_rotateX(4deg)] md:origin-left"
        alt="Advanced Coder View inside PowerChart, showing the Diagnostics tab: a sidebar of chart sections beside a table of a test patient's imaging orders." />
    </div>
  </section>
</template>
