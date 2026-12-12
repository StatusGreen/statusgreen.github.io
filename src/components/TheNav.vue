<script setup lang="ts">
import logo from '../assets/sg-logo.svg'
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
    <div class="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-4 md:px-8">
      <a href="#top" class="flex items-center no-underline">
        <img :src="logo" alt="Status Green Solutions" class="h-13 w-auto md:h-16" width="138" height="64" />
      </a>

      <a href="#contact"
        class="inline-flex min-h-11 items-center rounded-sm bg-primary px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-primary-hover">
        Email us
      </a>
    </div>
  </header>
</template>
