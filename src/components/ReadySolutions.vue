<script setup lang="ts">
const solutions = [
  {
    name: 'Advanced Coder View',
    description: 'A customizable mPage that gives health information management coders a consolidated view of the chart, inside PowerChart.',
    proof: 'Implemented at Niagara Health',
  },
  {
    name: 'Regimen Management',
    description: 'Lets clinicians update regimen attributes directly in PowerChart, something the standard Oracle solution doesn’t offer.',
    proof: 'Multiple implementations',
  },
]
</script>

<template>
  <section id="solutions" class="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 py-20 md:px-8 md:py-28">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <div class="flex max-w-[680px] flex-col gap-4">
        <p class="eyebrow text-primary">Ready-made solutions</p>
        <h2 class="font-display text-[clamp(2rem,4vw,2.625rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
          Proven tools, ready for your environment.
        </h2>
      </div>
      <p class="max-w-[400px] text-lg leading-[1.6] text-muted">
        Already built and in use. We configure and deploy them to fit your site.
      </p>
    </div>

    <div class="flex flex-wrap gap-5">
      <div v-for="s in solutions" :key="s.name"
        class="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5 rounded-xl bg-forest p-9 text-forest-ink">
        <span class="inline-flex items-center gap-2 self-start rounded-full bg-forest-raised px-2.5 py-1.5 text-label font-semibold text-neon-pale">
          <span class="h-2 w-2 rounded-full bg-neon" />Available now
        </span>
        <h3 class="font-display text-[28px] leading-[1.15] font-semibold">{{ s.name }}</h3>
        <p class="leading-[1.6] text-forest-muted">{{ s.description }}</p>
        <p class="mt-auto pt-2 text-sm font-semibold text-neon-soft">{{ s.proof }}</p>
      </div>
      <div class="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5 rounded-xl border border-dashed border-line-dashed p-9">
        <h3 class="font-display text-[28px] leading-[1.15] font-semibold">And more</h3>
        <p class="leading-[1.6] text-muted">
          Patient Centred Appointments and PowerChart Search are also ready to deploy. Ask us what fits your problem.
        </p>
        <a href="mailto:info@statusgreensolutions.ca?subject=Solutions%20catalogue"
          class="mt-auto font-semibold text-primary underline hover:text-primary-hover">Ask about the catalogue →</a>
      </div>
    </div>
  </section>
</template>
