<script setup>
import SomLattice from './SomLattice.vue'
import { person } from '../data/profile'

const year = new Date().getFullYear()

// Only render links that have actually been filled in.
const channels = [
  { label: 'Email', value: person.email, href: `mailto:${person.email}` },
  { label: 'GitHub', value: 'AmonTonui', href: person.github },
  { label: 'Phone', value: person.phone, href: `tel:${person.phone.replace(/-/g, '')}` },
  person.linkedin && { label: 'LinkedIn', value: 'Connect', href: person.linkedin },
  person.resumeUrl && { label: 'Résumé', value: 'Download PDF', href: person.resumeUrl },
].filter(Boolean)
</script>

<template>
  <section id="contact" class="contact">
    <div class="contact__field" aria-hidden="true">
      <SomLattice :radius="22" :calm="0.7" />
      <div class="contact__veil" />
    </div>

    <div class="shell contact__in">
      <p class="eyebrow reveal">Contact</p>
      <h2 class="contact__h reveal">Let's build<br />something.</h2>
      <p class="lede reveal" style="margin-top:18px">
        {{ person.availability }} — based in {{ person.location }}, and happy to talk remote.
      </p>

      <ul class="channels">
        <li v-for="c in channels" :key="c.label" class="reveal">
          <a :href="c.href" target="_blank" rel="noopener" class="channel">
            <span class="channel__l">{{ c.label }}</span>
            <span class="channel__v">{{ c.value }}</span>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8"/>
            </svg>
          </a>
        </li>
      </ul>

      <footer class="foot">
        <span>© {{ year }} {{ person.name }}</span>
        <span>Built with Vue 3 &amp; Vite. The lattice is a Self-Organizing Map.</span>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.contact {
  position: relative;
  padding-block: clamp(84px, 12vw, 150px) 40px;
  overflow: hidden;
  background: var(--bg);
}
.contact__field { position: absolute; inset: 0; }
.contact__veil {
  position: absolute;
  inset: 0;
  background: radial-gradient(65% 70% at 24% 36%, var(--bg) 26%, transparent 80%);
}
.contact__in { position: relative; z-index: 1; }

.contact__h {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: clamp(2.5rem, 7.6vw, 4.9rem);
  line-height: 1;
  letter-spacing: -.04em;
}

.channels {
  list-style: none;
  padding: 0;
  margin-top: 48px;
  border-top: 1px solid var(--line);
  max-width: 660px;
}
.channel {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  padding: 18px 6px;
  border-bottom: 1px solid var(--line);
  color: var(--ink-2);
  transition: padding-left .25s ease, color .25s ease, border-color .25s ease;
}
.channel:hover {
  padding-left: 16px;
  color: var(--ink);
  border-bottom-color: var(--accent);
}
.channel__l {
  font-family: var(--font-mono);
  font-size: .68rem;
  letter-spacing: .13em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.channel__v { font-size: 1rem; }
.channel svg { opacity: .35; transition: opacity .25s ease, transform .25s ease; }
.channel:hover svg { opacity: 1; transform: translate(2px, -2px); color: var(--accent); }

.foot {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 64px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: .68rem;
  color: var(--ink-3);
}

@media (max-width: 560px) {
  .channel { grid-template-columns: 1fr auto; }
  .channel__l { grid-column: 1 / -1; }
}
</style>
