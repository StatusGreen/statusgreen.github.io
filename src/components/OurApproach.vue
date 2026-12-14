<script setup lang="ts">
const steps = [
  { title: 'Find the friction', description: 'We work with you to understand where generic builds get in the way.' },
  { title: 'EMR Integrated', description: 'Tools embedded in PowerChart, not bolted on beside it.' },
  { title: 'Long-Term Sustainability', description: 'We work with your teams so solutions scale and last.' },
]
</script>

<template>
  <section id="approach" class="bg-forest text-forest-ink">
    <div class="mx-auto flex max-w-[1200px] flex-col gap-14 px-6 py-20 md:px-8 md:py-28">
      <div class="flex max-w-[720px] flex-col gap-4">
        <p class="eyebrow text-neon-soft">How we work</p>
        <h2 class="type-heading text-white">
          Your Workflow First. Built to Your Needs.
        </h2>
        <p class="text-lg leading-[1.6] text-forest-muted">
          Every engagement is defined around solving a problem affecting your team.
        </p>
      </div>

      <ol class="flex flex-wrap gap-8">
        <li v-for="(s, i) in steps" :key="s.title"
          class="flex min-w-0 flex-[1_1_240px] flex-col gap-2.5 border-t-2 border-neon pt-5">
          <span class="text-[15px] font-semibold tracking-[0.02em] text-neon-soft">Step {{ i + 1 }}</span>
          <h3 class="type-title text-white">{{ s.title }}</h3>
          <p class="leading-[1.6] text-forest-muted">{{ s.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
