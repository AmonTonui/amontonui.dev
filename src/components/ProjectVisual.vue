<script setup>
import { computed } from 'vue'

// A bespoke diagram per project, drawn from what the system actually does.
// No stock photography: the point of this section is that it is verifiable.
defineProps({ kind: { type: String, required: true } })

// Deterministic PRNG so the artwork never shifts between renders.
function rng(seed) {
  let s = seed
  return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296
}

function hex(cx, cy, r) {
  const p = []
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 30)
    p.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`)
  }
  return p.join(' ')
}

// --- SOM thesis: a U*-matrix. Valleys are clusters, ridges are boundaries. --
const lattice = computed(() => {
  const r = 13.5, cols = 11, rows = 6, cells = []
  const rand = rng(7)
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = 26 + col * r * 1.72 + (row % 2 ? r * 0.86 : 0)
      const y = 34 + row * r * 1.5
      const basin = Math.min(
        Math.hypot(x - 90, y - 72) / 92,
        Math.hypot(x - 245, y - 118) / 100,
      )
      cells.push({ p: hex(x, y, r - 1.8), o: Math.min(0.92, 0.08 + basin * 0.95 + rand() * 0.14) })
    }
  }
  return cells
})

// --- Recommender: two signal clouds converging on one ranked list -----------
const clouds = computed(() => {
  const rand = rng(23)
  const make = (cx, cy, n) =>
    Array.from({ length: n }, () => {
      const a = rand() * Math.PI * 2
      const d = Math.sqrt(rand()) * 34
      return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d * 0.8, r: 1.6 + rand() * 2.2 }
    })
  return { a: make(66, 66, 26), b: make(66, 140, 26) }
})
const bars = [62, 48, 38, 29, 21]
</script>

<template>
  <div class="vis" aria-hidden="true">
    <!-- Pizza Co.: an ordinary order grid, one of which opens a 911 channel -->
    <svg v-if="kind === 'pizza-co'" viewBox="0 0 320 200" class="svg">
      <g class="muted">
        <rect v-for="i in 9" :key="i"
              :x="22 + ((i - 1) % 3) * 34" :y="46 + Math.floor((i - 1) / 3) * 34"
              width="26" height="26" rx="6" />
      </g>
      <rect x="56" y="80" width="26" height="26" rx="6" class="fill-c" />
      <circle cx="69" cy="93" r="20" class="ring" />
      <circle cx="69" cy="93" r="30" class="ring ring--faint" />
      <path d="M92 93h46c10 0 10 -34 20 -34h34" class="flow" />
      <path d="M92 93h46c10 0 10 34 20 34h34" class="flow flow--2" />
      <g class="node">
        <rect x="196" y="44" width="92" height="30" rx="8" />
        <rect x="196" y="112" width="92" height="30" rx="8" />
      </g>
      <text x="242" y="63" class="lbl">DISPATCH</text>
      <text x="242" y="131" class="lbl">RESPONDER</text>
      <circle cx="208" cy="59" r="3" class="dot-c" />
      <circle cx="208" cy="127" r="3" class="dot-c" />
    </svg>

    <!-- Thesis: the trained map itself -->
    <svg v-else-if="kind === 'som-thesis'" viewBox="0 0 320 200" class="svg">
      <polygon v-for="(c, i) in lattice" :key="i" :points="c.p" class="cell" :style="{ opacity: c.o }" />
    </svg>

    <!-- Recommender: collaborative + content signals fused into one ranking -->
    <svg v-else-if="kind === 'movie-rec'" viewBox="0 0 320 200" class="svg">
      <circle v-for="(d, i) in clouds.a" :key="`a${i}`" :cx="d.x" :cy="d.y" :r="d.r" class="dot-c" style="opacity:.55" />
      <circle v-for="(d, i) in clouds.b" :key="`b${i}`" :cx="d.x" :cy="d.y" :r="d.r" class="dot-ink" style="opacity:.3" />
      <path d="M112 66c34 0 28 34 52 34M112 140c34 0 28 -34 52 -34" class="flow" />
      <circle cx="172" cy="100" r="9" class="ring" />
      <circle cx="172" cy="100" r="3.5" class="dot-c" />
      <g>
        <rect v-for="(w, i) in bars" :key="i"
              x="196" :y="58 + i * 17" :width="w" height="9" rx="4.5"
              class="fill-c" :style="{ opacity: 0.85 - i * 0.13 }" />
      </g>
    </svg>

    <!-- Relational schema: entities and the relations between them -->
    <svg v-else viewBox="0 0 320 200" class="svg">
      <g class="node">
        <rect x="24" y="36" width="92" height="52" rx="8" />
        <rect x="204" y="36" width="92" height="52" rx="8" />
        <rect x="114" y="122" width="92" height="52" rx="8" />
      </g>
      <g class="fill-c">
        <rect x="24" y="36" width="92" height="13" rx="8" />
        <rect x="204" y="36" width="92" height="13" rx="8" />
        <rect x="114" y="122" width="92" height="13" rx="8" />
      </g>
      <g class="muted">
        <rect x="33" y="58" width="56" height="4" rx="2" />
        <rect x="33" y="68" width="38" height="4" rx="2" />
        <rect x="213" y="58" width="56" height="4" rx="2" />
        <rect x="213" y="68" width="44" height="4" rx="2" />
        <rect x="123" y="144" width="56" height="4" rx="2" />
        <rect x="123" y="154" width="34" height="4" rx="2" />
      </g>
      <path d="M116 62h88" class="flow" />
      <path d="M70 88v34h44" class="flow flow--2" />
      <path d="M250 88v34h-44" class="flow flow--2" />
    </svg>
  </div>
</template>

<style scoped>
.vis {
  position: relative;
  border-radius: var(--radius-lg);
  background:
    radial-gradient(120% 100% at 80% 0%, color-mix(in oklab, var(--c) 13%, transparent), transparent 70%),
    var(--bg-sunk);
  border: 1px solid var(--line);
  overflow: hidden;
}
.svg { display: block; width: 100%; height: 100%; }

.muted rect { fill: var(--ink-3); opacity: .22; }
.node rect { fill: none; stroke: var(--line-strong); stroke-width: 1.4; }
.fill-c { fill: var(--c); }
.cell { fill: var(--c); }
.dot-c { fill: var(--c); }
.dot-ink { fill: var(--ink-3); }

.ring {
  fill: none;
  stroke: var(--c);
  stroke-width: 1.4;
  opacity: .5;
}
.ring--faint { opacity: .22; }

.flow {
  fill: none;
  stroke: var(--c);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-dasharray: 4 5;
  opacity: .7;
}
.flow--2 { opacity: .4; }

.lbl {
  font-family: var(--font-mono);
  font-size: 8.5px;
  letter-spacing: .14em;
  fill: var(--ink-2);
  text-anchor: middle;
}

/* The dashes drift along the routes, slowly, and stop if asked to. */
@media (prefers-reduced-motion: no-preference) {
  .flow { animation: drift 2.6s linear infinite; }
}
@keyframes drift { to { stroke-dashoffset: -18; } }
</style>
