<script setup>
import { skills } from '../data/profile'
</script>

<template>
  <section id="skills" class="section section--sunk">
    <div class="shell">
      <p class="eyebrow reveal">Toolkit</p>
      <h2 class="h2 reveal">What I reach for.</h2>
      <p class="lede reveal" style="margin-top:16px">
        Grouped by the kind of problem it solves. Everything listed has shipped in a project on this page.
      </p>

      <div class="cols">
        <div v-for="g in skills" :key="g.group" class="col reveal">
          <h3 class="col__h">{{ g.group }}</h3>
          <ul class="col__list">
            <li v-for="s in g.items" :key="s">{{ s }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cols {
  margin-top: 44px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.col { background: var(--bg-sunk); padding: 24px 22px; }
.col__h {
  font-family: var(--font-mono);
  font-size: .68rem;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--ink-3);
  font-weight: 500;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}
.col__list { list-style: none; padding: 0; display: grid; gap: 9px; }
.col__list li {
  font-size: .9rem;
  color: var(--ink-2);
  display: flex;
  align-items: center;
  gap: 9px;
  transition: color .2s ease;
}
.col__list li::before {
  content: '';
  width: 5px; height: 5px;
  border-radius: 1px;
  background: var(--accent);
  opacity: .5;
  transform: rotate(45deg);
  flex: none;
  transition: opacity .2s ease, transform .2s ease;
}
.col__list li:hover { color: var(--ink); }
.col__list li:hover::before { opacity: 1; transform: rotate(45deg) scale(1.35); }
</style>
