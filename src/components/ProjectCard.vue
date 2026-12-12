<script setup>
import ProjectVisual from './ProjectVisual.vue'

defineProps({
  project: { type: Object, required: true },
  reverse: { type: Boolean, default: false },
})
</script>

<template>
  <article
    class="card"
    :class="{ 'card--rev': reverse }"
    :style="{ '--c': `var(--a${project.accent})` }"
  >
    <ProjectVisual :kind="project.id" class="card__vis" />

    <div class="card__body">
      <div class="card__meta">
        <span class="card__kind">{{ project.kind }}</span>
        <span class="card__year">{{ project.year }}</span>
      </div>

      <h3 class="card__name">{{ project.name }}</h3>
      <p class="card__summary">{{ project.summary }}</p>

      <div class="card__mine">
        <span class="card__mine-label">What I built</span>
        <p>{{ project.contribution }}</p>
      </div>

      <ul v-if="project.highlights.length" class="card__highlights">
        <li v-for="h in project.highlights" :key="h">{{ h }}</li>
      </ul>

      <div class="chip-row card__stack">
        <span v-for="s in project.stack" :key="s" class="chip">{{ s }}</span>
      </div>

      <div class="card__links">
        <a
          v-for="l in project.links"
          :key="l.href"
          :href="l.href"
          target="_blank"
          rel="noopener"
          class="plink"
          :class="{ 'plink--primary': l.primary }"
        >
          {{ l.label }}
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8"/>
          </svg>
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(22px, 4vw, 54px);
}
.card--rev .card__vis { order: 2; }

.card__vis {
  aspect-ratio: 16 / 10;
  /* Drops the diagram to the baseline of the title, past the meta line. */
  margin-top: 30px;
  transition: transform .4s cubic-bezier(.22,.61,.36,1), box-shadow .4s ease;
}
.card:hover .card__vis {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lift);
}

.card__body { min-width: 0; }

.card__meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: .7rem;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--ink-3);
  margin-bottom: 10px;
}
.card__kind { color: var(--c); }
.card__year::before { content: '·'; margin-right: 10px; color: var(--line-strong); }

.card__name {
  font-family: var(--font-display);
  font-weight: 800;
  letter-spacing: -.025em;
  line-height: 1.12;
  font-size: clamp(1.45rem, 3vw, 2.15rem);
}

.card__summary { color: var(--ink-2); font-size: .95rem; margin-top: 12px; }

.card__mine {
  border-left: 2px solid color-mix(in oklab, var(--c) 45%, transparent);
  padding: 2px 0 2px 16px;
  margin-top: 18px;
}
.card__mine-label {
  display: block;
  font-family: var(--font-mono);
  font-size: .66rem;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--c);
  margin-bottom: 5px;
}
.card__mine p { font-size: .925rem; color: var(--ink); }

.card__highlights {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 8px;
  margin-top: 18px;
}
.card__highlights li {
  position: relative;
  padding-left: 20px;
  font-size: .875rem;
  color: var(--ink-2);
}
.card__highlights li::before {
  content: '';
  position: absolute;
  left: 2px; top: .55em;
  width: 7px; height: 7px;
  border-radius: 2px;
  background: var(--c);
  opacity: .6;
  transform: rotate(45deg);
}

.card__stack { margin-top: 20px; }

.card__links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.plink {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: .82rem;
  font-weight: 600;
  padding: 7px 13px;
  border-radius: 8px;
  border: 1px solid var(--line);
  color: var(--ink-2);
  transition: color .2s ease, border-color .2s ease, background .2s ease, transform .2s ease;
}
.plink:hover { color: var(--ink); border-color: var(--line-strong); transform: translateY(-1px); }
.plink--primary {
  background: color-mix(in oklab, var(--c) 13%, transparent);
  border-color: color-mix(in oklab, var(--c) 34%, transparent);
  color: var(--c);
}
.plink--primary:hover { background: color-mix(in oklab, var(--c) 20%, transparent); color: var(--c); }

@media (max-width: 860px) {
  .card { grid-template-columns: 1fr; gap: 22px; }
  /* The diagram always leads on narrow screens, whatever the desktop order. */
  .card--rev .card__vis { order: 0; }
  .card__vis { margin-top: 0; }
}
</style>
