<script setup lang="ts">
const services = [
  { name: 'PowerChart workflow design', description: 'Custom workflows and optimization built around how your teams actually work.' },
  { name: 'Documentation & decision support', description: 'Clinical documentation and decision-support tools that reduce cognitive load.' },
  { name: 'Canadian regulatory & reporting', description: 'Adaptations for Ontario and Canadian reporting requirements that U.S. builds miss.' },
  { name: 'Configuration & extension', description: 'Getting more out of the Cerner functionality you already own.' },
  { name: 'Usability optimization', description: 'Clinician-centred design that cuts clicks and administrative burden.' },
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
          We design, build and implement EMR enhancements that sit inside existing Cerner workflows — minimizing
          disruption and maximizing adoption.
        </p>
      </div>

      <div class="flex flex-wrap gap-5">
        <div v-for="(s, i) in services" :key="s.name"
          class="flex min-w-0 flex-[1_1_340px] flex-col gap-2.5 rounded-lg border border-line p-7">
          <span class="font-display text-[15px] font-semibold text-primary">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="text-xl font-semibold">{{ s.name }}</h3>
          <p class="leading-[1.6] text-muted">{{ s.description }}</p>
        </div>
        <div class="flex min-w-0 flex-[1_1_340px] flex-col gap-2.5 rounded-lg bg-mint p-7">
          <h3 class="text-xl font-semibold">Something else?</h3>
          <p class="leading-[1.6] text-body">If it lives in your EMR and slows your team down, describe it to us.</p>
          <a href="mailto:info@statusgreensolutions.ca"
            class="pt-1 font-semibold text-primary underline hover:text-primary-hover">info@statusgreensolutions.ca</a>
        </div>
      </div>
    </div>
  </section>
</template>
