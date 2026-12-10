<script setup lang="ts">
const audiences = ['Hospital administration', 'Finance directors', 'IT coordinators', 'Project leads']
</script>

<template>
  <section class="border-y border-line bg-surface">
    <div class="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-10 gap-y-4 px-6 py-7 md:px-8">
      <span class="text-sm font-semibold text-subtle">Working with</span>
      <span v-for="a in audiences" :key="a" class="font-display text-lg font-medium">{{ a }}</span>
    </div>
  </section>
</template>
