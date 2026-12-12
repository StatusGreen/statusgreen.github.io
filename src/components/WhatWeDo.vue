<script setup lang="ts">
const services = [
  {
    name: 'mPage development',
    description: 'Custom PowerChart views built with modern web tools, giving clinicians a clear way to see and update the patient data underneath.',
  },
  {
    name: 'CCL report writing',
    description: 'Custom CCL reports that get the data your teams need out of Oracle Health and into a format they can use.',
  },
  {
    name: 'Discern Rules',
    description: 'Custom rules that automate logic-based decisions at the right point in your existing workflows.',
  },
]
</script>

<template>
  <section id="services" class="border-y border-line bg-surface">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 py-20 md:px-8 md:py-26">
      <div class="flex max-w-[720px] flex-col gap-4">
        <p class="eyebrow text-primary">What we do</p>
        <h2 class="font-display text-[clamp(2rem,4vw,2.625rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
          Developers for hire, fluent in PowerChart.
        </h2>
        <p class="text-lg leading-[1.6] text-body">
          We build mPages, CCL reports and Discern Rules that work inside PowerChart, so clinicians get what they
          need without leaving the workflow they already know.
        </p>
      </div>

      <div class="flex flex-wrap gap-5">
        <div v-for="(s, i) in services" :key="s.name"
          class="flex min-w-0 flex-[1_1_240px] flex-col gap-2.5 rounded-lg border border-line p-7">
          <span class="font-display text-[15px] font-semibold text-primary">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="text-xl font-semibold">{{ s.name }}</h3>
          <p class="leading-[1.6] text-muted">{{ s.description }}</p>
        </div>
        <div class="flex min-w-0 flex-[1_1_240px] flex-col gap-2.5 rounded-lg bg-mint p-7">
          <h3 class="text-xl font-semibold">Something else?</h3>
          <p class="leading-[1.6] text-body">If it lives in your EMR and slows your team down, describe it to us.</p>
          <a href="mailto:info@statusgreensolutions.ca"
            class="pt-1 font-semibold text-primary underline hover:text-primary-hover">info@<wbr>statusgreensolutions.ca</a>
        </div>
      </div>
    </div>
  </section>
</template>
