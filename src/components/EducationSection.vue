<script setup>
import { education } from '../data/profile'
</script>

<template>
  <section id="education" class="section section--sunk">
    <div class="shell">
      <p class="eyebrow reveal">Education</p>
      <h2 class="h2 reveal">Where the foundations came from.</h2>

      <ol class="track">
        <li v-for="(e, i) in education" :key="i" class="node reveal">
          <div class="node__marker" aria-hidden="true">
            <span class="node__dot" />
          </div>
          <div class="node__body">
            <p class="node__period">{{ e.period }} · {{ e.location }}</p>
            <h3 class="node__degree">{{ e.degree }}</h3>
            <p class="node__school">{{ e.school }}</p>
            <p class="node__detail">{{ e.detail }}</p>
            <div class="chip-row node__courses">
              <span v-for="c in e.courses" :key="c" class="chip">{{ c }}</span>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.track { list-style: none; padding: 0; margin-top: 44px; display: grid; gap: 0; }
.node {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 20px;
  padding-bottom: 44px;
}
.node:last-child { padding-bottom: 0; }

.node__marker { position: relative; display: flex; justify-content: center; padding-top: 7px; }
.node__dot {
  width: 11px; height: 11px;
  border-radius: 3px;
  background: var(--accent);
  transform: rotate(45deg);
  flex: none;
  z-index: 1;
  box-shadow: 0 0 0 5px color-mix(in oklab, var(--accent) 14%, transparent);
}
/* The connecting spine, drawn from each marker down to the next. */
.node:not(:last-child) .node__marker::after {
  content: '';
  position: absolute;
  top: 24px; bottom: -44px;
  width: 1px;
  background: linear-gradient(180deg, var(--line-strong), var(--line));
}

.node__period {
  font-family: var(--font-mono);
  font-size: .72rem;
  letter-spacing: .07em;
  text-transform: uppercase;
  color: var(--ink-3);
  margin-bottom: 8px;
}
.node__degree {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.25rem, 2.6vw, 1.7rem);
  letter-spacing: -.015em;
  line-height: 1.15;
}
.node__school { color: var(--accent); font-size: .95rem; margin-top: 4px; }
.node__detail { color: var(--ink-2); font-size: .925rem; margin-top: 12px; max-width: 62ch; }
.node__courses { margin-top: 14px; }
</style>
