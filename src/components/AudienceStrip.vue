<script setup lang="ts">
import niagara from '../assets/hospitals/niagara-health.svg'
import wrhn from '../assets/hospitals/WRHN.png'
import wrh from '../assets/hospitals/WRH.jpg'
import transform from '../assets/hospitals/transform.png'
import mgh from '../assets/hospitals/michael-garron.svg'

const partners = [
  { src: niagara, name: 'Niagara Health', class: 'h-10' },
  { src: wrhn, name: 'Waterloo Regional Health Network', class: 'h-14' },
  { src: wrh, name: 'Windsor Regional Hospital', class: 'h-16' },
  { src: transform, name: 'TransForm Shared Service Organization', class: 'h-10' },
  { src: mgh, name: 'Michael Garron Hospital', class: 'h-14' },
]
</script>

<template>
  <section class="border-y border-line bg-surface">
    <div class="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-12 gap-y-6 px-6 py-8 md:px-8">
      <span class="text-sm font-semibold text-subtle">Trusted by</span>
      <ul class="flex flex-wrap items-center gap-x-12 gap-y-6" role="list">
        <li v-for="p in partners" :key="p.name">
          <img :src="p.src" :alt="p.name" :class="[p.class, 'w-auto']" loading="lazy" />
        </li>
      </ul>
    </div>
  </section>
</template>
