<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import logo from '../assets/sg-logo.svg'

const mobileOpen = ref(false)

function closeOnEscape(e: KeyboardEvent) {
  if (e.key === 'Escape') mobileOpen.value = false
}
onMounted(() => window.addEventListener('keydown', closeOnEscape))
onBeforeUnmount(() => window.removeEventListener('keydown', closeOnEscape))

const links = [
  { href: '#services', label: 'Services' },
  { href: '#solutions', label: 'Solutions' },
  { href: '#approach', label: 'Approach' },
]
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
    <div class="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-5 md:px-8">
      <a href="#top" class="flex items-center no-underline">
        <img :src="logo" alt="Status Green Solutions" class="h-11 w-auto" width="95" height="44" />
      </a>

      <nav class="hidden items-center gap-7 text-[15px] font-medium md:flex" aria-label="Primary">
        <a v-for="link in links" :key="link.href" :href="link.href"
          class="text-body transition-colors hover:text-primary">
          {{ link.label }}
        </a>
        <a href="mailto:info@statusgreensolutions.ca"
          class="inline-flex min-h-11 items-center rounded-sm bg-primary px-5 py-3 text-white transition-colors hover:bg-primary-hover">
          Email us
        </a>
      </nav>

      <button
        type="button"
        class="flex h-11 w-11 items-center justify-center rounded-sm md:hidden"
        :aria-expanded="mobileOpen"
        aria-controls="mobile-nav"
        aria-label="Toggle navigation menu"
        @click="mobileOpen = !mobileOpen">
        <svg v-if="!mobileOpen" class="h-6 w-6 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="h-6 w-6 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <div v-if="mobileOpen" id="mobile-nav" class="border-t border-line bg-paper px-6 py-4 md:hidden">
      <nav class="flex flex-col gap-1 text-base font-medium" aria-label="Primary">
        <a v-for="link in links" :key="link.href" :href="link.href"
          class="py-2.5 text-body hover:text-primary" @click="mobileOpen = false">
          {{ link.label }}
        </a>
        <a href="mailto:info@statusgreensolutions.ca"
          class="mt-2 inline-flex min-h-11 items-center justify-center rounded-sm bg-primary px-5 py-3 text-white">
          Email us
        </a>
      </nav>
    </div>
  </header>
</template>
