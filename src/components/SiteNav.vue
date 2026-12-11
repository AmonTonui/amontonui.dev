<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { person } from '../data/profile'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

const scrolled = ref(false)
const active = ref('')
const theme = ref('system')
let obs

function applyTheme(next) {
  theme.value = next
  const root = document.documentElement
  if (next === 'system') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', next)
  try { localStorage.setItem('theme', next) } catch {}
}

function cycleTheme() {
  const order = ['system', 'light', 'dark']
  applyTheme(order[(order.indexOf(theme.value) + 1) % order.length])
}

function onScroll() { scrolled.value = window.scrollY > 24 }

onMounted(() => {
  let saved = 'system'
  try { saved = localStorage.getItem('theme') || 'system' } catch {}
  applyTheme(saved)

  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  // Highlight the section currently filling the viewport.
  obs = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) active.value = e.target.id
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  links.forEach((l) => {
    const el = document.getElementById(l.id)
    if (el) obs.observe(el)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  obs?.disconnect()
})
</script>

<template>
  <header class="nav" :class="{ 'is-scrolled': scrolled }">
    <div class="nav__in shell">
      <a href="#top" class="mark" aria-label="Back to top">
        <span class="mark__glyph" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
            <path d="M12 2.6 20.1 7v10L12 21.4 3.9 17V7Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
            <circle cx="12" cy="12" r="2.6" fill="currentColor"/>
          </svg>
        </span>
        <span class="mark__name">{{ person.name }}</span>
      </a>

      <nav class="nav__links" aria-label="Sections">
        <a
          v-for="l in links"
          :key="l.id"
          :href="`#${l.id}`"
          class="nav__link"
          :class="{ 'is-active': active === l.id }"
        >{{ l.label }}</a>
      </nav>

      <button class="theme" @click="cycleTheme" :aria-label="`Theme: ${theme}. Click to change.`" :title="`Theme: ${theme}`">
        <svg v-if="theme === 'light'" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6">
          <circle cx="12" cy="12" r="4.2"/>
          <path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7" stroke-linecap="round"/>
        </svg>
        <svg v-else-if="theme === 'dark'" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M20 14.2A8.2 8.2 0 1 1 9.8 4a6.6 6.6 0 0 0 10.2 10.2Z" stroke-linejoin="round"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6">
          <rect x="2.6" y="4.4" width="18.8" height="12.6" rx="2" />
          <path d="M8.4 20.4h7.2" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  transition: background .3s ease, border-color .3s ease, backdrop-filter .3s ease;
  border-bottom: 1px solid transparent;
}
.nav.is-scrolled {
  background: color-mix(in oklab, var(--bg) 82%, transparent);
  backdrop-filter: blur(14px) saturate(1.3);
  border-bottom-color: var(--line);
}
.nav__in {
  display: flex;
  align-items: center;
  gap: 18px;
  height: 64px;
}
.mark { display: flex; align-items: center; gap: 9px; margin-right: auto; }
.mark__glyph { color: var(--accent); display: flex; }
.mark__name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.12rem;
  letter-spacing: -.01em;
}
.nav__links { display: flex; gap: 4px; }
.nav__link {
  position: relative;
  font-size: .875rem;
  color: var(--ink-3);
  padding: 7px 11px;
  border-radius: 8px;
  transition: color .2s ease, background .2s ease;
}
.nav__link:hover { color: var(--ink); background: var(--surface-2); }
.nav__link.is-active { color: var(--ink); }
.nav__link.is-active::after {
  content: '';
  position: absolute;
  left: 11px; right: 11px; bottom: 2px;
  height: 1.5px;
  background: var(--accent);
  border-radius: 2px;
}
.theme {
  display: grid;
  place-items: center;
  width: 34px; height: 34px;
  border-radius: 9px;
  border: 1px solid var(--line);
  color: var(--ink-2);
  background: var(--surface);
  transition: color .2s ease, border-color .2s ease, transform .2s ease;
}
.theme:hover { color: var(--ink); border-color: var(--line-strong); transform: translateY(-1px); }

@media (max-width: 760px) {
  .nav__links { display: none; }
}
</style>
