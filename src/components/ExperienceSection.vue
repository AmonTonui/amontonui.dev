<script setup>
import { experience } from '../data/profile'
</script>

<template>
  <section id="experience" class="section section--sunk">
    <div class="shell">
      <p class="eyebrow reveal">Experience</p>
      <h2 class="h2 reveal">Where I&rsquo;ve worked.</h2>
      <p class="lede reveal" style="margin-top:16px">
        Three roles across full-stack engineering, applied AI and business intelligence,
        in Canada and Kenya. Dates are end dates.
      </p>

      <ol class="roles">
        <li
          v-for="e in experience"
          :key="e.company"
          class="role reveal"
          :style="{ '--c': `var(--a${e.accent})` }"
        >
          <span class="role__spine" aria-hidden="true" />

          <div class="role__head">
            <div class="role__title">
              <h3 class="role__r">{{ e.role }}</h3>
              <p class="role__c">{{ e.company }} <span class="role__ctx">· {{ e.context }}</span></p>
            </div>
            <div class="role__right">
              <span class="role__type">{{ e.type }}</span>
              <span class="role__period">{{ e.period }}</span>
            </div>
          </div>

          <p class="role__summary">{{ e.summary }}</p>

          <div class="chip-row role__stack">
            <span v-for="s in e.stack" :key="s" class="chip">{{ s }}</span>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.roles {
  margin-top: 44px;
  list-style: none;
  border-top: 1px solid var(--line);
}
.role {
  position: relative;
  padding: 26px 6px 26px 22px;
  border-bottom: 1px solid var(--line);
}
.role__spine {
  position: absolute;
  left: 0; top: 26px; bottom: 26px;
  width: 3px;
  border-radius: 3px;
  background: var(--c);
  opacity: .5;
}

.role__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 22px;
}
.role__title { min-width: 0; }
.role__r {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.2rem, 2.4vw, 1.55rem);
  line-height: 1.2;
  letter-spacing: -.015em;
}
.role__c { color: var(--c); font-size: .95rem; margin-top: 3px; }
.role__ctx { color: var(--ink-3); }

.role__right {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex: none;
}
.role__type,
.role__period {
  font-family: var(--font-mono);
  font-size: .72rem;
  letter-spacing: .04em;
  text-transform: uppercase;
  color: var(--ink-3);
  white-space: nowrap;
}
.role__period { color: var(--ink-2); }

.role__summary { color: var(--ink-2); margin-top: 12px; max-width: 62ch; }
.role__stack { margin-top: 14px; }

@media (max-width: 620px) {
  .role__right { width: 100%; }
}
</style>
