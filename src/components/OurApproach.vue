<script setup lang="ts">
const steps = [
  { title: 'Understand the workflow', description: 'We start with how care is really delivered on your floors.' },
  { title: 'Find the friction', description: 'We pinpoint where generic or U.S.-focused builds get in the way.' },
  { title: 'Build it in', description: 'Targeted tools embedded in PowerChart, not bolted on beside it.' },
  { title: 'Hand over, sustainably', description: 'We work with your stakeholders so the solution scales and lasts.' },
]
</script>

<template>
  <section id="approach" class="bg-forest text-forest-ink">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-14 px-6 py-20 md:px-8 md:py-28">
      <div class="flex max-w-[720px] flex-col gap-4">
        <p class="eyebrow text-neon-soft">How we work</p>
        <h2 class="font-display text-[clamp(2rem,4vw,2.625rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-white">
          Clinician-first. System-aware. Scoped as a project.
        </h2>
        <p class="text-lg leading-[1.6] text-forest-muted">
          Every engagement is defined around one problem and one outcome — no open-ended retainers.
        </p>
      </div>

      <ol class="flex flex-wrap gap-8">
        <li v-for="(s, i) in steps" :key="s.title"
          class="flex min-w-0 flex-[1_1_240px] flex-col gap-2.5 border-t-2 border-neon pt-5">
          <span class="font-display text-[15px] font-semibold text-neon-soft">Step {{ i + 1 }}</span>
          <h3 class="text-xl font-semibold text-white">{{ s.title }}</h3>
          <p class="leading-[1.6] text-forest-muted">{{ s.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
