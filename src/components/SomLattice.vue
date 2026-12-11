<script setup>
/**
 * A hexagonal Self-Organizing Map lattice, rendered to canvas.
 *
 * This is not decoration for its own sake: it mirrors Amon's thesis. Each cell
 * is a neuron holding a scalar weight. A slow drifting field keeps the map
 * "training"; the pointer acts as an input vector, the nearest neuron becomes
 * the Best Matching Unit, and a Gaussian neighbourhood function pulls its
 * neighbours toward it — exactly the SOM update rule, just made visible.
 */
import { onMounted, onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  // Cell radius in CSS pixels. Larger = fewer, bolder neurons.
  radius: { type: Number, default: 17 },
  // Baseline opacity of an unlit lattice.
  calm: { type: Number, default: 1 },
})

const canvas = ref(null)
let ctx, raf, cells = [], w = 0, h = 0, dpr = 1
let pointer = { x: -9999, y: -9999, active: false }
let reduced = false
let ro

/** Rebuild the lattice for the current canvas size. */
function layout() {
  const el = canvas.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  w = rect.width
  h = rect.height
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  el.width = Math.round(w * dpr)
  el.height = Math.round(h * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const r = props.radius
  const dx = r * 1.78          // horizontal pitch
  const dy = r * 1.54          // vertical pitch (hex rows interleave)
  const cols = Math.ceil(w / dx) + 2
  const rows = Math.ceil(h / dy) + 2

  cells = []
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * dx + (j % 2 ? dx / 2 : 0) - dx / 2
      const y = j * dy - dy / 2
      cells.push({
        x, y,
        // Each neuron carries a phase so the drifting field is smooth, not noisy.
        phase: (x * 0.013 + y * 0.019),
        energy: 0,
      })
    }
  }
}

function hexPath(x, y, r) {
  ctx.beginPath()
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 180) * (60 * k - 30)
    const px = x + r * Math.cos(a)
    const py = y + r * Math.sin(a)
    k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
  }
  ctx.closePath()
}

function read(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

function frame(t) {
  const time = t * 0.00016
  const r = props.radius
  const base = read('--cell') || '#ddd'
  const lit = read('--cell-lit') || '#2f6fed'
  const maxAlpha = parseFloat(read('--cell-alpha')) || 0.6

  ctx.clearRect(0, 0, w, h)

  // Gaussian neighbourhood radius, in pixels.
  const sigma = r * 5.2
  const twoSigmaSq = 2 * sigma * sigma

  for (const c of cells) {
    // The drifting U-matrix field: low values are valleys, high are ridges.
    const field = reduced
      ? 0.5
      : (Math.sin(c.phase + time) + Math.sin(c.phase * 1.7 - time * 1.3)) * 0.25 + 0.5

    // Best-matching-unit influence from the pointer.
    let bmu = 0
    if (pointer.active) {
      const ddx = c.x - pointer.x
      const ddy = c.y - pointer.y
      const d2 = ddx * ddx + ddy * ddy
      if (d2 < twoSigmaSq * 3) bmu = Math.exp(-d2 / twoSigmaSq)
    }

    // Neurons ease toward their target energy rather than snapping to it.
    const target = Math.min(1, field * 0.42 + bmu * 1.15)
    c.energy += (target - c.energy) * 0.1

    const e = c.energy
    const rr = r * (0.34 + e * 0.5)

    ctx.globalAlpha = (0.2 + e * 0.8) * maxAlpha * props.calm
    hexPath(c.x, c.y, rr)

    if (e > 0.45) {
      ctx.fillStyle = lit
      ctx.fill()
    } else {
      ctx.strokeStyle = e > 0.22 ? lit : base
      ctx.lineWidth = 1
      ctx.stroke()
    }
  }
  ctx.globalAlpha = 1
  raf = requestAnimationFrame(frame)
}

function onMove(e) {
  const rect = canvas.value.getBoundingClientRect()
  const p = e.touches ? e.touches[0] : e
  pointer.x = p.clientX - rect.left
  pointer.y = p.clientY - rect.top
  pointer.active = true
}
function onLeave() { pointer.active = false }

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ctx = canvas.value.getContext('2d')
  layout()
  raf = requestAnimationFrame(frame)

  ro = new ResizeObserver(layout)
  ro.observe(canvas.value)
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerleave', onLeave)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  ro?.disconnect()
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerleave', onLeave)
})
</script>

<template>
  <canvas ref="canvas" class="lattice" aria-hidden="true" />
</template>

<style scoped>
.lattice {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
