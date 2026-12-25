<template>
  <div class="min-h-screen bg-[#f7f5f2] text-[#171413] transition-colors duration-300 dark:bg-[#0b0b0c] dark:text-[#f5f1ed]">
    <header
      class="fixed inset-x-0 top-0 z-50 border-b border-black/5 transition-all duration-300 dark:border-white/10"
      :class="scrolled ? 'bg-[#f7f5f2]/90 shadow-sm backdrop-blur-xl dark:bg-[#0b0b0c]/85' : 'bg-[#f7f5f2]/75 backdrop-blur-md dark:bg-[#0b0b0c]/60'"
    >
      <nav class="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Main navigation">
        <button class="group flex items-center gap-3" aria-label="Back to home" @click="scrollTo('#home')">
          <span class="grid h-9 w-9 place-items-center rounded-lg bg-[#c54432] text-xs font-bold tracking-wide text-white">DK</span>
          <span class="hidden text-left text-sm font-semibold tracking-wide sm:block">{{ portfolioData.name }}</span>
        </button>
        <div class="hidden items-center gap-7 md:flex">
          <button
            v-for="item in portfolioData.navItems"
            :key="item.name"
            class="text-xs font-medium text-stone-600 transition-colors hover:text-[#c54432] dark:text-stone-300 dark:hover:text-[#f17a65]"
            @click="scrollTo(item.href)"
          >
            {{ item.name }}
          </button>
        </div>
        <div class="flex items-center gap-3">
          <button
            class="grid h-9 w-9 place-items-center rounded-full border border-stone-300 text-stone-700 transition hover:border-[#c54432] hover:text-[#c54432] dark:border-white/15 dark:text-stone-200 dark:hover:border-[#f17a65] dark:hover:text-[#f17a65]"
            :aria-label="darkMode ? 'Switch to light theme' : 'Switch to dark theme'"
            @click="toggleTheme"
          >
            <Icon :name="darkMode ? 'lucide:sun' : 'lucide:moon'" class="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            class="rounded-full bg-[#c54432] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#a83426]"
            @click="scrollTo('#contact')"
          >
            Let’s talk <span aria-hidden="true">↗</span>
          </button>
        </div>
      </nav>
    </header>

    <main>
      <section id="home" class="relative isolate overflow-hidden scroll-mt-24 px-5 pb-20 pt-32 sm:px-8 sm:pt-40">
        <div class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_32%,rgba(197,68,50,0.17),transparent_38%)] dark:bg-[radial-gradient(ellipse_at_75%_32%,rgba(197,68,50,0.2),transparent_40%)]" />
        <div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div class="order-2 max-w-2xl lg:order-1">
            <div class="mb-7 inline-flex items-center gap-2 rounded-full border border-[#c54432]/25 bg-[#c54432]/5 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#aa392a] dark:text-[#f18a77]">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {{ portfolioData.availability }}
            </div>
            <p class="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-stone-500 dark:text-stone-400">Websites · Booking systems · Dashboards</p>
            <h1 class="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl md:text-7xl xl:text-[5.5rem]">
              Building
              <span class="text-[#c54432] dark:text-[#ed735e]">smarter</span><br>
              systems for<br class="hidden sm:block"> a connected world.
            </h1>
            <p class="mt-7 max-w-xl text-base leading-7 text-stone-600 dark:text-stone-300 sm:text-lg sm:leading-8">
              {{ portfolioData.intro }}
            </p>
            <div class="mt-9 flex flex-wrap gap-3">
              <button class="rounded-full bg-[#c54432] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#a83426]" @click="scrollTo('#projects')">
                Explore my work <span aria-hidden="true" class="ml-1">↘</span>
              </button>
              <button class="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold transition hover:border-[#c54432] hover:text-[#c54432] dark:border-white/20 dark:hover:border-[#f17a65] dark:hover:text-[#f17a65]" @click="scrollTo('#services')">
                See services <span aria-hidden="true" class="ml-1">↘</span>
              </button>
            </div>
            <div class="mt-5">
              <p class="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">Ask AI about my portfolio</p>
              <div class="flex flex-wrap gap-2">
                <a
                  v-for="assistant in aiAssistants"
                  :key="assistant.name"
                  :href="assistant.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/60 px-3.5 py-2 text-xs font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-[#c54432] dark:border-white/15 dark:bg-white/5 dark:text-stone-200 dark:hover:border-[#f17a65]"
                >
                  <SvgIcons :name="assistant.icon" :size="18" :color="assistant.iconColor" />
                  {{ assistant.name }}
                </a>
              </div>
            </div>
            <div class="mt-12 flex items-center gap-5">
              <a
                v-for="link in portfolioData.socialLinks"
                :key="link.label"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="text-stone-500 transition hover:text-[#c54432] dark:text-stone-400 dark:hover:text-[#f17a65]"
                :aria-label="link.label"
              >
                <Icon :name="link.icon" class="h-5 w-5" aria-hidden="true" />
              </a>
              <span class="h-px w-12 bg-stone-300 dark:bg-white/20" />
              <span class="text-xs text-stone-500 dark:text-stone-400">Based in {{ portfolioData.location }}</span>
            </div>
          </div>

          <div class="relative order-1 mx-auto w-full max-w-[500px] lg:order-2">
            <div class="absolute -right-4 -top-4 h-28 w-28 rounded-tr-[2rem] border-r border-t border-[#c54432]/60 sm:-right-6 sm:-top-6" />
            <div class="absolute -bottom-4 -left-4 h-28 w-28 rounded-bl-[2rem] border-b border-l border-[#c54432]/60 sm:-bottom-6 sm:-left-6" />
            <div class="relative aspect-[0.92] overflow-hidden rounded-[1.5rem] bg-[#321a17]">
              <img src="/Dhruv-Profile-Picture.jpg" :alt="portfolioData.profileAlt" class="h-full w-full object-cover object-center">
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/5" />
              <div class="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
                <div>
                  <p class="text-[10px] uppercase tracking-[0.24em] text-white/65">The person behind the code</p>
                  <p class="mt-1 text-2xl font-medium text-white sm:text-3xl">{{ portfolioData.name }}</p>
                </div>
                <span class="mb-1 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] uppercase tracking-widest text-white/85 backdrop-blur-sm">01 / 04</span>
              </div>
            </div>
            <div class="absolute -bottom-7 right-5 hidden rounded-xl border border-white/10 bg-[#151313] px-4 py-3 text-white shadow-xl sm:block">
              <p class="text-[9px] uppercase tracking-[0.2em] text-white/50">Currently exploring</p>
              <p class="mt-1 text-xs font-medium">AI automation & cloud systems</p>
            </div>
          </div>
        </div>
        <div class="mx-auto mt-20 flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-stone-300/80 pt-6 dark:border-white/10">
          <span class="text-[10px] uppercase tracking-[0.24em] text-stone-500 dark:text-stone-500">Tools I build with</span>
          <span v-for="tool in portfolioData.featuredTools" :key="tool" class="text-xs font-medium tracking-wide text-stone-500 dark:text-stone-400">{{ tool }}</span>
        </div>
      </section>

      <section id="about" class="scroll-mt-24 border-y border-stone-200 bg-[#f0ede8] px-5 py-20 dark:border-white/5 dark:bg-[#111112] sm:px-8 sm:py-28">
        <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p class="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#c54432] dark:text-[#ed735e]">A little about me</p>
            <h2 class="max-w-md text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">Curiosity is my favorite framework.</h2>
          </div>
          <div>
            <p v-for="paragraph in portfolioData.about" :key="paragraph" class="mb-5 text-base leading-8 text-stone-600 last:mb-0 dark:text-stone-300">{{ paragraph }}</p>
            <div class="mt-10 grid grid-cols-2 gap-6 border-t border-stone-300 pt-7 dark:border-white/15 sm:grid-cols-3">
              <div v-for="stat in portfolioData.stats" :key="stat.label">
                <p class="text-3xl font-semibold tracking-tight text-[#c54432] dark:text-[#ed735e]">{{ stat.value }}</p>
                <p class="mt-1 text-[10px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">{{ stat.label }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" class="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <div class="mx-auto max-w-7xl">
          <div class="mb-12">
            <p class="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#c54432] dark:text-[#ed735e]">How I can help</p>
            <h2 class="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">What I build for businesses</h2>
          </div>
          <div class="grid gap-5 md:grid-cols-2">
            <article v-for="service in portfolioData.services" :key="service.title" class="rounded-2xl border border-stone-200 bg-white p-6 dark:border-white/10 dark:bg-[#121213] sm:p-8">
              <Icon :name="`lucide:${service.icon}`" class="mb-5 h-7 w-7 text-[#c54432] dark:text-[#ed735e]" aria-hidden="true" />
              <h3 class="mb-3 text-2xl font-semibold tracking-tight">{{ service.title }}</h3>
              <p class="mb-6 text-sm leading-6 text-stone-600 dark:text-stone-300">{{ service.description }}</p>
              <ul class="space-y-2">
                <li v-for="feature in service.features" :key="feature" class="flex gap-3 text-sm text-stone-600 dark:text-stone-300">
                  <span class="text-[#c54432] dark:text-[#ed735e]" aria-hidden="true">↗</span>{{ feature }}
                </li>
              </ul>
            </article>
          </div>
          <h3 class="mb-6 mt-16 text-2xl font-semibold tracking-tight">How we’ll work together</h3>
          <ol class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <li v-for="item in portfolioData.process" :key="item.step" class="border-t border-stone-300 pt-5 dark:border-white/15">
              <p class="text-xs font-semibold text-[#c54432] dark:text-[#ed735e]">{{ item.step }}</p>
              <h4 class="mt-2 font-semibold">{{ item.title }}</h4>
              <p class="mt-2 text-sm leading-6 text-stone-600 dark:text-stone-300">{{ item.description }}</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="projects" class="scroll-mt-24 bg-[#f0ede8] px-5 py-20 dark:bg-[#111112] sm:px-8 sm:py-28">
        <div class="mx-auto max-w-7xl">
          <div class="mb-12 flex items-end justify-between gap-5 sm:mb-16">
            <div>
              <p class="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#c54432] dark:text-[#ed735e]">Selected work</p>
              <h2 class="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">Things I’ve built</h2>
            </div>
            <span class="hidden text-xs text-stone-500 sm:block">{{ portfolioData.projects.length }} PROJECTS</span>
          </div>
          <div class="grid gap-5 md:grid-cols-2">
            <article
              v-for="(project, index) in portfolioData.projects"
              :key="project.title"
              class="group flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-[#faf9f7] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c54432]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#171718] dark:hover:border-[#ed735e]/40 sm:p-8"
            >
              <div class="flex items-start justify-between">
                <span class="text-[10px] uppercase tracking-[0.2em] text-stone-500">0{{ index + 1 }} / PROJECT</span>
                <a
                  v-if="project.github"
                  :href="project.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="grid h-10 w-10 place-items-center rounded-full border border-stone-300 text-lg transition hover:border-[#c54432] hover:bg-[#c54432] hover:text-white dark:border-white/15"
                  :aria-label="`View ${project.title} on GitHub`"
                >↗</a>
              </div>
              <div>
                <p v-if="project.status" class="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#c54432] dark:text-[#ed735e]">{{ project.status === 'In Progress' ? 'In development' : project.status }}</p>
                <h3 class="mb-3 text-2xl font-semibold tracking-tight">{{ project.title }}</h3>
                <p class="mb-6 max-w-xl text-sm leading-6 text-stone-600 dark:text-stone-300">{{ project.description }}</p>
                <div class="flex flex-wrap gap-2">
                  <span v-for="tech in project.technologies" :key="tech" class="rounded-full border border-stone-300 px-3 py-1 text-[10px] tracking-wide text-stone-600 dark:border-white/15 dark:text-stone-300">{{ tech }}</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="experience" class="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <div class="mx-auto max-w-7xl">
          <div class="mb-12 flex flex-col justify-between gap-5 sm:mb-16 sm:flex-row sm:items-end">
            <div>
              <p class="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#c54432] dark:text-[#ed735e]">The journey so far</p>
              <h2 class="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">Experience & impact</h2>
            </div>
            <p class="max-w-sm text-sm leading-6 text-stone-500 dark:text-stone-400">Turning complex requirements into dependable software, one thoughtful iteration at a time.</p>
          </div>
          <article class="grid gap-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-[0_12px_60px_rgba(29,20,16,0.04)] dark:border-white/10 dark:bg-[#121213] dark:shadow-none md:grid-cols-[0.7fr_1.3fr] md:p-10">
            <div class="border-b border-stone-200 pb-7 dark:border-white/10 md:border-b-0 md:border-r md:pb-0 md:pr-8">
              <p class="mb-3 text-xs uppercase tracking-[0.16em] text-[#c54432] dark:text-[#ed735e]">{{ portfolioData.experience.period }}</p>
              <h3 class="text-2xl font-semibold">{{ portfolioData.experience.role }}</h3>
              <p class="mt-2 text-sm text-stone-600 dark:text-stone-300">{{ portfolioData.experience.company }}</p>
              <p class="mt-1 text-xs text-stone-500">{{ portfolioData.experience.location }}</p>
            </div>
            <div>
              <p class="mb-5 text-[10px] uppercase tracking-[0.24em] text-stone-500">Selected contributions</p>
              <ul class="space-y-4">
                <li v-for="item in portfolioData.experience.highlights" :key="item" class="flex gap-3 text-sm leading-6 text-stone-600 dark:text-stone-300">
                  <span class="mt-0.5 text-[#c54432] dark:text-[#ed735e]" aria-hidden="true">↗</span>{{ item }}
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section id="tech-stack" class="scroll-mt-24 border-y border-stone-200 bg-[#f0ede8] px-5 py-20 dark:border-white/5 dark:bg-[#111112] sm:px-8 sm:py-28">
        <div class="mx-auto max-w-7xl">
          <div class="mb-12">
            <p class="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#c54432] dark:text-[#ed735e]">My toolkit</p>
            <h2 class="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">Technology, thoughtfully used.</h2>
          </div>
          <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            <div v-for="tech in portfolioData.technologies" :key="tech.name" class="flex items-center gap-3 rounded-xl border border-stone-200 bg-[#faf9f7] px-4 py-4 dark:border-white/10 dark:bg-[#171718] sm:px-5">
              <Icon :name="tech.icon" class="h-5 w-5 shrink-0" :style="{ color: tech.color }" aria-hidden="true" />
              <span class="text-sm font-medium">{{ tech.name }}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="certifications" class="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <div class="mx-auto max-w-7xl">
          <div class="mb-12">
            <p class="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#c54432] dark:text-[#ed735e]">Proof of practice</p>
            <h2 class="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">Certifications</h2>
          </div>
          <div class="grid gap-4 md:grid-cols-3">
            <article v-for="cert in portfolioData.certifications" :key="cert.title" class="flex flex-col rounded-2xl border border-stone-200 p-6 transition hover:border-[#c54432]/40 dark:border-white/10 dark:hover:border-[#ed735e]/40">
              <div class="mb-6 flex h-16 items-center">
                <img :src="cert.logo" :alt="`${cert.issuer} logo`" class="max-h-14 max-w-36 object-contain object-left">
              </div>
              <h3 class="font-semibold leading-6">{{ cert.title }}</h3>
              <p class="mt-2 text-xs text-stone-500 dark:text-stone-400">{{ cert.issuer }} · {{ cert.date }}</p>
              <a :href="cert.link" target="_blank" rel="noopener noreferrer" class="mt-6 text-xs font-semibold text-[#c54432] hover:underline dark:text-[#ed735e]">View credential <span aria-hidden="true">↗</span></a>
            </article>
          </div>
        </div>
      </section>

      <section id="contact" class="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p class="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#c54432] dark:text-[#ed735e]">Have something in mind?</p>
            <h2 class="max-w-xl text-5xl font-medium leading-[1.04] tracking-[-0.05em] sm:text-6xl">Let’s make useful things happen.</h2>
            <p class="mt-6 max-w-md text-base leading-7 text-stone-600 dark:text-stone-300">Have an idea, a challenge, or just want to talk technology? My inbox is open.</p>
            <a :href="portfolioData.emailLink" class="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#c54432] dark:text-[#ed735e]">
              {{ portfolioData.email }} <span aria-hidden="true">↗</span>
            </a>
            <div class="mt-9 flex gap-5">
              <a v-for="link in portfolioData.socialLinks" :key="`contact-${link.label}`" :href="link.href" target="_blank" rel="noopener noreferrer" class="text-stone-500 transition hover:text-[#c54432] dark:text-stone-400 dark:hover:text-[#ed735e]" :aria-label="link.label">
                <Icon :name="link.icon" class="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
          <form class="rounded-2xl border border-stone-200 bg-white p-6 dark:border-white/10 dark:bg-[#121213] sm:p-8" @submit.prevent="handleSubmit">
            <p class="mb-7 text-[10px] uppercase tracking-[0.24em] text-stone-500">Send me a note</p>
            <div class="space-y-5">
              <div>
                <label for="name" class="mb-2 block text-xs font-medium text-stone-600 dark:text-stone-300">Your name</label>
                <input id="name" v-model="formData.name" name="name" required autocomplete="name" class="w-full rounded-lg border border-stone-300 bg-transparent px-4 py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-[#c54432] focus:ring-2 focus:ring-[#c54432]/10 dark:border-white/15 dark:focus:border-[#ed735e]">
              </div>
              <div>
                <label for="email" class="mb-2 block text-xs font-medium text-stone-600 dark:text-stone-300">Email address</label>
                <input id="email" v-model="formData.email" name="email" type="email" required autocomplete="email" class="w-full rounded-lg border border-stone-300 bg-transparent px-4 py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-[#c54432] focus:ring-2 focus:ring-[#c54432]/10 dark:border-white/15 dark:focus:border-[#ed735e]">
              </div>
              <div>
                <label for="message" class="mb-2 block text-xs font-medium text-stone-600 dark:text-stone-300">What’s on your mind?</label>
                <textarea id="message" v-model="formData.message" name="message" required rows="4" class="w-full resize-none rounded-lg border border-stone-300 bg-transparent px-4 py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-[#c54432] focus:ring-2 focus:ring-[#c54432]/10 dark:border-white/15 dark:focus:border-[#ed735e]" />
              </div>
              <p v-if="formStatus" role="status" aria-live="polite" class="text-sm text-stone-600 dark:text-stone-300">{{ formStatus }}</p>
              <button type="submit" :disabled="isSubmitting" class="flex w-full items-center justify-center gap-2 rounded-lg bg-[#c54432] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a83426] disabled:cursor-not-allowed disabled:opacity-60">
                {{ isSubmitting ? 'Sending…' : 'Send message' }} <span v-if="!isSubmitting" aria-hidden="true">↗</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>

    <footer class="border-t border-stone-200 px-5 py-7 dark:border-white/10 sm:px-8">
      <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-stone-500 sm:flex-row dark:text-stone-400">
        <p>© {{ currentYear }} {{ portfolioData.name }}. Built with intention.</p>
        <button class="transition hover:text-[#c54432] dark:hover:text-[#ed735e]" @click="scrollTo('#home')">Back to top ↑</button>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { portfolioData } from './utils/helper'
import SvgIcons from './components/SvgIcons/SvgIcons.vue'

const darkMode = ref(true)
const scrolled = ref(false)
const currentYear = new Date().getFullYear()
const formData = reactive({ name: '', email: '', message: '' })
const isSubmitting = ref(false)
const formStatus = ref('')

const prompt = `I want to learn about Dhruv Kanwar and his portfolio. Use these official resources as your primary reference: https://dhruvkkanwar.vercel.app/llms.txt | https://dhruvkkanwar.vercel.app | https://dhruvkkanwar.vercel.app/#about | https://dhruvkkanwar.vercel.app/#projects | https://dhruvkkanwar.vercel.app/#experience and answer my questions about Dhruv Kanwar, his experience, skills, services, projects, certifications, and how to contact him.`
const encodedPrompt = encodeURIComponent(prompt)

const aiAssistants = [
  {
    name: 'ChatGPT',
    icon: 'ChatGPT',
    url: `https://chatgpt.com/?prompt=${encodedPrompt}`,
    iconColor: '#10A37F'
  },
  {
    name: 'Claude',
    icon: 'Claude',
    url: `https://claude.ai/new?q=${encodedPrompt}`,
    iconColor: '#D97757'
  },
  {
    name: 'Perplexity',
    icon: 'Perplexity',
    url: `https://www.perplexity.ai/search?q=${encodedPrompt}`,
    iconColor: '#1FB8CD'
  }
] as const

function toggleTheme() {
  darkMode.value = !darkMode.value
  localStorage.setItem('darkMode', JSON.stringify(darkMode.value))
  document.documentElement.classList.toggle('dark', darkMode.value)
}

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

async function handleSubmit() {
  if (isSubmitting.value) return

  isSubmitting.value = true
  formStatus.value = ''

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: { ...formData }
    })
    formStatus.value = "Thanks for your message! I'll get back to you soon."
    formData.name = ''
    formData.email = ''
    formData.message = ''
  } catch {
    formStatus.value = 'Your message could not be sent. Please try again later.'
  } finally {
    isSubmitting.value = false
  }
}

let handleScroll: (() => void) | undefined

onMounted(() => {
  const saved = localStorage.getItem('darkMode')
  darkMode.value = saved ? JSON.parse(saved) : true
  document.documentElement.classList.toggle('dark', darkMode.value)

  handleScroll = () => { scrolled.value = window.scrollY > 24 }
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onBeforeUnmount(() => {
  if (handleScroll) {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>
