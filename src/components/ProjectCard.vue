<script setup>
defineProps({
  project: { type: Object, required: true },
  featured: { type: Boolean, default: false },
})
</script>

<template>
  <article class="card" :class="{ 'card--featured': featured }" :style="{ '--c': `var(--a${project.accent})` }">
    <div class="card__rail" aria-hidden="true" />

    <header class="card__head">
      <div class="card__meta">
        <span class="card__kind">{{ project.kind }}</span>
        <span class="card__year">{{ project.year }}</span>
      </div>
      <h3 class="card__name">{{ project.name }}</h3>
    </header>

    <p class="card__summary">{{ project.summary }}</p>

    <div class="card__mine">
      <span class="card__mine-label">What I built</span>
      <p>{{ project.contribution }}</p>
    </div>

    <ul v-if="featured && project.highlights.length" class="card__highlights">
      <li v-for="h in project.highlights" :key="h">{{ h }}</li>
    </ul>

    <div class="chip-row card__stack">
      <span v-for="s in project.stack" :key="s" class="chip">{{ s }}</span>
    </div>

    <footer class="card__foot">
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
      <div v-if="project.metric" class="card__metric">
        <strong>{{ project.metric.value }}</strong>
        <span>{{ project.metric.label }}</span>
      </div>
    </footer>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: clamp(22px, 3vw, 34px);
  overflow: hidden;
  transition: transform .35s cubic-bezier(.22,.61,.36,1), box-shadow .35s ease, border-color .35s ease;
}
.card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lift);
  border-color: color-mix(in oklab, var(--c) 40%, var(--line));
}
.card__rail {
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
  background: linear-gradient(180deg, var(--c), transparent 85%);
  opacity: .85;
}
/* A soft wash of the project's accent in the top corner. */
.card::after {
  content: '';
  position: absolute;
  top: -70px; right: -70px;
  width: 200px; height: 200px;
  border-radius: 50%;
  background: var(--c);
  opacity: .07;
  filter: blur(26px);
  pointer-events: none;
  transition: opacity .35s ease;
}
.card:hover::after { opacity: .14; }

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
  line-height: 1.1;
  font-size: clamp(1.35rem, 2.6vw, 1.95rem);
}
.card--featured .card__name { font-size: clamp(1.6rem, 3.4vw, 2.5rem); }

.card__summary { color: var(--ink-2); font-size: .95rem; }

.card__mine {
  border-left: 2px solid color-mix(in oklab, var(--c) 45%, transparent);
  padding: 2px 0 2px 16px;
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

.card__stack { margin-top: auto; }

.card__foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.card__links { display: flex; flex-wrap: wrap; gap: 8px; }
.plink {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: .82rem;
  font-weight: 500;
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

.card__metric { text-align: right; line-height: 1.15; }
.card__metric strong {
  display: block;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.5rem;
  color: var(--c);
}
.card__metric span {
  font-family: var(--font-mono);
  font-size: .64rem;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--ink-3);
}
</style>
