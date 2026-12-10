<script setup lang="ts">
const audiences = [
  'Canadian hospitals and health systems',
  'Regional health authorities',
  'Clinical programs using Oracle Cerner PowerChart',
  'Teams seeking meaningful EMR optimization',
]
</script>

<template>
  <section id="who" class="mx-auto flex max-w-[1200px] flex-wrap gap-x-20 gap-y-12 px-6 py-20 md:px-8 md:py-28">
    <div class="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
      <p class="eyebrow text-primary">Who we serve</p>
      <h2 class="font-display text-[clamp(2rem,4vw,2.625rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
        Canadian organizations running Oracle Cerner.
      </h2>
    </div>
    <ul class="flex min-w-0 flex-[1_1_480px] flex-col border-b border-line">
      <li v-for="a in audiences" :key="a" class="border-t border-line py-5.5 text-xl font-medium">{{ a }}</li>
    </ul>
  </section>
</template>
