<script setup>
import SomLattice from './SomLattice.vue'
import { about, person } from '../data/profile'
</script>

<template>
  <section id="about" class="section section--sunk about">
    <div class="shell about__in">
      <div class="about__text">
        <p class="eyebrow reveal">About</p>
        <h2 class="h2 reveal">Evidence first,<br />then build it properly.</h2>
        <p v-for="(p, i) in about" :key="i" class="about__p reveal">{{ p }}</p>

        <a :href="`mailto:${person.email}`" class="about__link reveal">
          {{ person.email }}
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 12h15M13 6l6 6-6 6"/>
          </svg>
        </a>
      </div>

      <figure class="about__map reveal">
        <div class="about__canvas"><SomLattice :radius="13" :calm="0.9" /></div>
        <figcaption>
          <strong>U*-Matrix</strong>
          Valleys mark homogeneous clusters; ridges mark the boundaries between them.
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.about__in {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: clamp(32px, 6vw, 72px);
  align-items: start;
}
.about__p { color: var(--ink-2); max-width: 58ch; margin-top: 20px; font-size: 1rem; }
.about__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 30px;
  font-family: var(--font-mono);
  font-size: .85rem;
  color: var(--accent);
  border-bottom: 1px solid color-mix(in oklab, var(--accent) 35%, transparent);
  padding-bottom: 3px;
  transition: gap .2s ease;
}
.about__link:hover { gap: 13px; }

.about__map {
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--surface);
  position: sticky;
  top: 92px;
}
.about__canvas {
  position: relative;
  aspect-ratio: 1 / 1;
  background: var(--surface-2);
}
.about__map figcaption {
  padding: 16px 18px;
  border-top: 1px solid var(--line);
  font-size: .8rem;
  color: var(--ink-3);
  line-height: 1.5;
}
.about__map figcaption strong {
  display: block;
  font-family: var(--font-mono);
  font-size: .68rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--ink-2);
  margin-bottom: 4px;
  font-weight: 500;
}

@media (max-width: 860px) {
  .about__in { grid-template-columns: 1fr; }
  .about__map { position: static; max-width: 420px; }
}
</style>
