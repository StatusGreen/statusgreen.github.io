<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line">
    <div class="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-6 py-7 text-sm text-subtle md:px-8">
      <span class="flex items-center gap-2">
        <span class="h-2.5 w-2.5 rounded-full bg-signal" aria-hidden="true" />
        Status Green Solutions · Ontario, Canada
      </span>
      <span>&copy; {{ year }} Status Green Solutions. All rights reserved.</span>
    </div>
  </footer>
</template>
