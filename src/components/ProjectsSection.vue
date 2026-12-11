<script setup>
import { computed } from 'vue'
import ProjectCard from './ProjectCard.vue'
import { projects } from '../data/profile'

const featured = computed(() => projects.filter((p) => p.featured))
const rest = computed(() => projects.filter((p) => !p.featured))
</script>

<template>
  <section id="work" class="section">
    <div class="shell">
      <p class="eyebrow reveal">Selected work</p>
      <h2 class="h2 reveal">Things I built, and the part that was&nbsp;mine.</h2>
      <p class="lede reveal" style="margin-top:16px">
        Every project below links straight to the source, and where the work was collaborative,
        to my own commit history. Nothing here is a tutorial build.
      </p>

      <div class="grid grid--featured">
        <ProjectCard
          v-for="p in featured"
          :key="p.id"
          :project="p"
          featured
          class="reveal"
        />
      </div>

      <p class="eyebrow reveal" style="margin-top:72px">Also shipped</p>
      <div class="grid grid--rest">
        <ProjectCard v-for="p in rest" :key="p.id" :project="p" class="reveal" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; gap: 20px; }
.grid--featured { margin-top: 44px; }
.grid--rest {
  margin-top: 28px;
  grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
}
</style>
