<script setup>
import SomLattice from './SomLattice.vue'
import { person, stats } from '../data/profile'
</script>

<template>
  <section id="top" class="hero">
    <div class="hero__field">
      <SomLattice :radius="19" />
      <div class="hero__veil" aria-hidden="true" />
    </div>

    <div class="shell hero__in">
      <p class="hero__status">
        <span class="pulse" aria-hidden="true" />
        {{ person.availability }}
      </p>

      <h1 class="hero__name">{{ person.name }}</h1>
      <p class="hero__title"><span class="hero__rule" aria-hidden="true" /><span>{{ person.title }}</span></p>
      <p class="hero__tagline">{{ person.tagline }}</p>

      <div class="hero__cta">
        <a href="#work" class="btn btn--solid">See the work</a>
        <a v-if="person.resumeUrl" :href="person.resumeUrl" target="_blank" rel="noopener" class="btn btn--ghost">
          Résumé
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14"/>
          </svg>
        </a>
        <a :href="person.github" target="_blank" rel="noopener" class="btn btn--ghost">
          GitHub
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8"/>
          </svg>
        </a>
      </div>

      <dl class="hero__stats">
        <div v-for="s in stats" :key="s.label" class="stat">
          <dt class="stat__v">{{ s.value }}</dt>
          <dd class="stat__l">
            {{ s.label }}
            <span v-if="s.detail" class="stat__d">{{ s.detail }}</span>
          </dd>
        </div>
      </dl>
    </div>

    <p class="hero__note">
      The lattice above is a live Self-Organizing Map — the model behind my thesis. Move your cursor to find its best matching unit.
    </p>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-block: 120px 56px;
  overflow: hidden;
}
.hero__field { position: absolute; inset: 0; }
.hero__veil {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(70% 55% at 18% 42%, var(--bg) 24%, transparent 78%),
    linear-gradient(180deg, transparent 55%, var(--bg) 97%);
}
.hero__in { position: relative; z-index: 1; }

.hero__status {
  display: inline-flex;
  align-items: flex-start;
  gap: 9px;
  font-family: var(--font-mono);
  font-size: .72rem;
  text-align: left;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--ink-2);
  border: 1px solid var(--line);
  background: color-mix(in oklab, var(--surface) 70%, transparent);
  backdrop-filter: blur(6px);
  padding: 6px 13px;
  border-radius: 999px;
  margin-bottom: 26px;
}
.pulse {
  flex: none;
  align-self: flex-start;
  margin-top: .42em;
  width: 7px; height: 7px;
  border-radius: 50%;
  background: var(--a1);
  box-shadow: 0 0 0 0 color-mix(in oklab, var(--a1) 70%, transparent);
  animation: pulse 2.4s ease-out infinite;
}
@keyframes pulse {
  70%  { box-shadow: 0 0 0 9px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
}

.hero__name {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: clamp(3rem, 10vw, 6.6rem);
  line-height: .95;
  letter-spacing: -.045em;
  margin-bottom: 14px;
}
.hero__title {
  font-size: clamp(1.05rem, 2.4vw, 1.4rem);
  color: var(--ink);
  margin-bottom: 20px;
}
.hero__title { display: flex; align-items: baseline; gap: 12px; }
.hero__rule {
  flex: none;
  width: 26px;
  height: 1.5px;
  background: var(--accent);
  transform: translateY(-5px);
}
.hero__tagline {
  color: var(--ink-2);
  max-width: 52ch;
  font-size: 1.0625rem;
  margin-bottom: 34px;
}

.hero__cta { display: flex; flex-wrap: wrap; gap: 11px; margin-bottom: 56px; }
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 10px;
  font-size: .9rem;
  font-weight: 500;
  border: 1px solid transparent;
  transition: transform .2s ease, box-shadow .2s ease, background .2s ease, border-color .2s ease;
}
.btn--solid {
  background: var(--ink);
  color: var(--bg);
  box-shadow: var(--shadow);
}
.btn--solid:hover { transform: translateY(-2px); box-shadow: var(--shadow-lift); }
.btn--ghost {
  border-color: var(--line-strong);
  color: var(--ink);
  background: color-mix(in oklab, var(--surface) 60%, transparent);
  backdrop-filter: blur(6px);
}
.btn--ghost:hover { transform: translateY(-2px); border-color: var(--ink-3); }

.hero__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  max-width: 760px;
}
.stat {
  background: color-mix(in oklab, var(--surface) 86%, transparent);
  backdrop-filter: blur(8px);
  padding: 18px 18px 16px;
}
.stat__v {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 2rem;
  line-height: 1;
  color: var(--accent);
  margin-bottom: 6px;
}
.stat__l { font-size: .8rem; color: var(--ink-2); line-height: 1.4; }
.stat__d { display: block; color: var(--ink-3); font-size: .72rem; margin-top: 2px; }

.hero__note {
  position: relative;
  z-index: 1;
  margin-top: 44px;
  font-family: var(--font-mono);
  font-size: .7rem;
  color: var(--ink-3);
  text-align: center;
  padding-inline: var(--gutter);
  line-height: 1.6;
}

@media (max-width: 560px) {
  .hero__note { display: none; }
}
</style>
