<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import SiteNav from './components/SiteNav.vue'
import HeroSection from './components/HeroSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import AboutSection from './components/AboutSection.vue'
import EducationSection from './components/EducationSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'

let obs

onMounted(() => {
  // Reveal elements once as they enter the viewport, then stop watching them.
  obs = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-in')
        obs.unobserve(e.target)
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  )

  // Stagger siblings slightly so a group animates in sequence, not as a block.
  document.querySelectorAll('.reveal').forEach((el) => {
    const i = [...el.parentElement.children].indexOf(el)
    el.style.transitionDelay = `${Math.min(i, 5) * 65}ms`
    obs.observe(el)
  })
})

onBeforeUnmount(() => obs?.disconnect())
</script>

<template>
  <SiteNav />
  <main>
    <HeroSection />
    <ExperienceSection />
    <ProjectsSection />
    <AboutSection />
    <EducationSection />
    <SkillsSection />
    <ContactSection />
  </main>
</template>
