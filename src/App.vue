<script setup lang="ts">
import TheNav from './components/TheNav.vue'
import TheHero from './components/TheHero.vue'
import AudienceStrip from './components/AudienceStrip.vue'
import CanadianGap from './components/CanadianGap.vue'
import WhatWeDo from './components/WhatWeDo.vue'
import ReadySolutions from './components/ReadySolutions.vue'
import OurApproach from './components/OurApproach.vue'
import WhoWeServe from './components/WhoWeServe.vue'
import ContactCta from './components/ContactCta.vue'
import TheFooter from './components/TheFooter.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-paper text-ink">
    <TheNav />
    <main class="flex-1">
      <TheHero />
      <AudienceStrip />
      <CanadianGap />
      <WhatWeDo />
      <ReadySolutions />
      <OurApproach />
      <WhoWeServe />
      <ContactCta />
    </main>
    <TheFooter />
  </div>
</template>
