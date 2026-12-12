<script setup>
import ProjectCard from './ProjectCard.vue'
import { projects } from '../data/profile'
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

      <div class="stack">
        <ProjectCard
          v-for="(p, i) in projects"
          :key="p.id"
          :project="p"
          :reverse="i % 2 === 1"
          class="reveal"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.stack {
  display: grid;
  gap: clamp(56px, 8vw, 104px);
  margin-top: 52px;
}
</style>
