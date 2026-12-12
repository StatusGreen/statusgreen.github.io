<script setup lang="ts">
// Icon paths are from Lucide (ISC licence), 24×24 stroke icons.
const ICONS = {
  dashboard: [
    'M4 3h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z',
    'M15 3h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z',
    'M15 12h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z',
    'M4 16h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z',
  ],
  report: [
    'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z',
    'M14 2v4a2 2 0 0 0 2 2h4',
    'M10 9H8', 'M16 13H8', 'M16 17H8',
  ],
  workflow: [
    'M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z',
    'M15 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2Z',
    'M7 11v4a2 2 0 0 0 2 2h4',
  ],
  message: ['M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'],
}

const services = [
  {
    name: 'mPage development',
    icon: ICONS.dashboard,
    description: 'Custom PowerChart views built with modern web tools, giving clinicians a clear way to see and update the patient data underneath.',
  },
  {
    name: 'CCL report writing',
    icon: ICONS.report,
    description: 'Custom CCL reports that get the data your teams need out of Oracle Health and into a format they can use.',
  },
  {
    name: 'Discern Rules',
    icon: ICONS.workflow,
    description: 'Custom rules that automate logic-based decisions at the right point in your existing workflows.',
  },
]
</script>

<template>
  <section id="services" class="border-y border-line bg-surface">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-14 px-6 py-20 md:px-8 md:py-28">
      <div class="flex flex-wrap gap-x-20 gap-y-8">
        <div class="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
          <p class="eyebrow text-primary">What we do</p>
          <h2 class="font-display text-[clamp(2rem,4vw,2.625rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
            Developers for hire, fluent in PowerChart.
          </h2>
        </div>
        <div class="flex min-w-0 flex-[1_1_480px] flex-col gap-5 text-lg leading-[1.65] text-body">
          <p>
            Most of today’s EMR ecosystem is designed for the American market. Canadian organizations are left
            adapting tools that don’t reflect local regulations, funding and billing models, care pathways or
            clinical practice.
          </p>
          <p>
            We close that gap from inside PowerChart. We build mPages, CCL reports and Discern Rules that fit the
            workflow clinicians already know, so your system supports care delivery here instead of working around it.
          </p>
        </div>
      </div>

      <div class="flex flex-wrap gap-5">
        <div v-for="s in services" :key="s.name"
          class="flex min-w-0 flex-[1_1_240px] flex-col gap-2.5 rounded-lg border border-line p-7">
          <span class="mb-2 flex h-11 w-11 items-center justify-center rounded-md bg-primary-tint text-primary">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path v-for="d in s.icon" :key="d" :d="d" />
            </svg>
          </span>
          <h3 class="text-xl font-semibold">{{ s.name }}</h3>
          <p class="leading-[1.6] text-muted">{{ s.description }}</p>
        </div>
        <div class="flex min-w-0 flex-[1_1_240px] flex-col gap-2.5 rounded-lg bg-mint p-7">
          <span class="mb-2 flex h-11 w-11 items-center justify-center rounded-md bg-surface text-primary">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path v-for="d in ICONS.message" :key="d" :d="d" />
            </svg>
          </span>
          <h3 class="text-xl font-semibold">Something else?</h3>
          <p class="leading-[1.6] text-body">
            If it lives in your EMR and slows your team down, we can build it. Each one is shaped around your
            workflow, and built to stay easy to maintain long after go-live.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
