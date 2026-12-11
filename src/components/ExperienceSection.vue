<script setup>
import { ref } from 'vue'
import { experience } from '../data/profile'

// The current role is expanded on load; the rest open on click.
const open = ref(new Set([0]))

function toggle(i) {
  const next = new Set(open.value)
  next.has(i) ? next.delete(i) : next.add(i)
  open.value = next
}
</script>

<template>
  <section id="experience" class="section section--sunk">
    <div class="shell">
      <p class="eyebrow reveal">Experience</p>
      <h2 class="h2 reveal">Shipped for real&nbsp;teams.</h2>
      <p class="lede reveal" style="margin-top:16px">
        Three roles across full-stack engineering, applied AI and business intelligence —
        in Canada and Kenya.
      </p>

      <div class="roles">
        <article
          v-for="(e, i) in experience"
          :key="e.company"
          class="role reveal"
          :class="{ 'is-open': open.has(i) }"
          :style="{ '--c': `var(--a${e.accent})` }"
        >
          <button class="role__head" @click="toggle(i)" :aria-expanded="open.has(i)">
            <span class="role__spine" aria-hidden="true" />

            <span class="role__title">
              <span class="role__r">{{ e.role }}</span>
              <span class="role__c">{{ e.company }}</span>
              <span class="role__ctx">{{ e.context }}</span>
            </span>

            <span class="role__right">
              <span class="role__type">{{ e.type }}</span>
              <span class="role__period">{{ e.period }}</span>
            </span>

            <span class="role__chev" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </span>
          </button>

          <div class="role__panel">
            <div class="role__inner">
              <p class="role__summary">{{ e.summary }}</p>
              <ul class="role__points">
                <li v-for="p in e.points" :key="p">{{ p }}</li>
              </ul>
              <div class="chip-row role__stack">
                <span v-for="s in e.stack" :key="s" class="chip">{{ s }}</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.roles {
  margin-top: 44px;
  border-top: 1px solid var(--line);
}
.role { border-bottom: 1px solid var(--line); }

.role__head {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 28px;
  align-items: center;
  gap: 18px;
  width: 100%;
  text-align: left;
  padding: 24px 6px 24px 22px;
  transition: padding-left .3s ease;
}
.role__spine {
  position: absolute;
  left: 0; top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 0;
  border-radius: 3px;
  background: var(--c);
  transition: height .35s cubic-bezier(.22,.61,.36,1);
}
.role.is-open .role__spine,
.role__head:hover .role__spine { height: 58%; }

.role__title { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.role__r {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.25rem, 2.6vw, 1.7rem);
  line-height: 1.15;
  letter-spacing: -.015em;
}
.role__c { color: var(--c); font-size: .95rem; }
.role__ctx { color: var(--ink-3); font-size: .82rem; }

.role__right { text-align: right; display: flex; flex-direction: column; gap: 5px; }
.role__type {
  font-family: var(--font-mono);
  font-size: .62rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--c);
  border: 1px solid color-mix(in oklab, var(--c) 32%, transparent);
  background: color-mix(in oklab, var(--c) 10%, transparent);
  border-radius: 999px;
  padding: 3px 9px;
  align-self: flex-end;
}
.role__period {
  font-family: var(--font-mono);
  font-size: .74rem;
  color: var(--ink-3);
  white-space: nowrap;
}

.role__chev {
  display: grid;
  place-items: center;
  width: 28px; height: 28px;
  border-radius: 8px;
  color: var(--ink-3);
  border: 1px solid var(--line);
  transition: transform .35s cubic-bezier(.22,.61,.36,1), color .2s ease, border-color .2s ease;
}
.role.is-open .role__chev { transform: rotate(180deg); color: var(--c); border-color: color-mix(in oklab, var(--c) 40%, transparent); }

/* Collapse via grid-template-rows so the panel animates to its natural height. */
.role__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .45s cubic-bezier(.22,.61,.36,1);
}
.role.is-open .role__panel { grid-template-rows: 1fr; }
.role__inner { overflow: hidden; }
.role.is-open .role__inner { padding: 0 6px 30px 22px; }

.role__summary { color: var(--ink); font-size: .95rem; max-width: 70ch; }
.role__points { list-style: none; padding: 0; margin-top: 16px; display: grid; gap: 10px; }
.role__points li {
  position: relative;
  padding-left: 20px;
  font-size: .9rem;
  color: var(--ink-2);
  max-width: 76ch;
}
.role__points li::before {
  content: '';
  position: absolute;
  left: 2px; top: .58em;
  width: 7px; height: 7px;
  border-radius: 2px;
  background: var(--c);
  opacity: .6;
  transform: rotate(45deg);
}
.role__stack { margin-top: 20px; }

@media (max-width: 680px) {
  .role__head { grid-template-columns: minmax(0, 1fr) 28px; row-gap: 12px; }
  .role__right { grid-column: 1; text-align: left; flex-direction: row; align-items: center; gap: 10px; }
  .role__type { align-self: center; }
}
</style>
