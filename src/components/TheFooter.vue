<script setup lang="ts">
import logo from '../assets/sg-logo-gray.svg'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-forest-raised bg-forest text-forest-muted">
    <div class="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-7 text-sm md:px-8">
      <span class="flex items-center gap-3">
        <img :src="logo" alt="Status Green Solutions" class="h-12 w-auto md:h-14" width="86" height="40" />
        <span aria-hidden="true">·</span>
        Ontario, Canada
      </span>
      <span class="flex flex-col gap-1 md:items-end">
        <span>&copy; {{ year }} Status Green Solutions. All rights reserved.</span>
        <span class="text-xs">This site was built with assistance from AI.</span>
      </span>
    </div>
  </footer>
</template>
