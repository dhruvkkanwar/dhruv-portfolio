<template>
  <div class="min-h-screen">
    <header
      class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      :class="scrolled ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-lg' : 'bg-transparent'"
    >
      <nav class="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between">
          <button class="text-xl font-bold text-blue-600 dark:text-blue-400" @click="scrollTo('#home')">DK</button>
          <div class="hidden items-center space-x-8 md:flex">
            <button
              v-for="item in navItems"
              :key="item.name"
              class="font-medium text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
              @click="scrollTo(item.href)"
            >
              {{ item.name }}
            </button>
          </div>
          <button
            class="rounded-full bg-gray-200 p-2 text-gray-800 transition-colors hover:scale-105 dark:bg-gray-700 dark:text-gray-200"
            :aria-label="darkMode ? 'Switch to light theme' : 'Switch to dark theme'"
            @click="toggleTheme"
          >
            {{ darkMode ? '☀' : '☾' }}
          </button>
        </div>
      </nav>
    </header>

    <main>
      <section id="home" class="relative flex min-h-screen flex-col items-center justify-center px-4 pb-12 pt-24 sm:px-6 lg:px-8">
        <div class="container mx-auto flex flex-1 flex-col justify-center">
          <div class="flex flex-col items-center gap-8 md:flex-row md:gap-12">
            <div class="flex-shrink-0">
              <img
                src="/Dhruv-Profile-Picture.jpg"
                alt="Dhruv Kanwar"
                class="h-64 w-64 rounded-full object-cover shadow-2xl ring-4 ring-blue-500/20 md:h-80 md:w-80 dark:ring-blue-400/20"
              >
            </div>
            <div class="flex-1 text-center md:text-left">
              <h1 class="mb-4 text-5xl font-bold text-gray-900 md:text-7xl dark:text-white">Dhruv Kanwar</h1>
              <h2 class="mb-6 text-2xl font-medium text-blue-600 md:text-3xl dark:text-blue-400">Python Developer | Cloud Enthusiast</h2>
              <p class="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600 md:mx-0 md:text-xl dark:text-gray-300">
                I'm Dhruv Kanwar, a software engineer obsessed with the intersection of AI, automation, and cloud computing. I love building systems that think, learn, and adapt, blending the art of Python with the science of scalable cloud architecture. From developing robust APIs to designing intelligent workflows, I aim to engineer products that redefine how technology interacts with the world.
              </p>
            </div>
          </div>
        </div>
        <div class="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-400 dark:text-gray-500" aria-hidden="true">↓</div>
      </section>

      <section id="about" class="section-padding bg-gray-50 dark:bg-gray-800/50">
        <div class="container mx-auto">
          <h2 class="reveal mb-12 text-center text-4xl font-bold text-gray-900 dark:text-white">About Me</h2>
          <div class="flex flex-col items-center gap-8 md:flex-row md:gap-12">
            <div class="flex-shrink-0">
              <img src="/Dhruv-Profile-Picture.jpg" alt="Dhruv Kanwar" class="h-64 w-64 rounded-full object-cover shadow-xl ring-4 ring-blue-500/20 dark:ring-blue-400/20">
            </div>
            <div class="reveal flex-1 space-y-4 leading-relaxed text-gray-700 dark:text-gray-300">
              <p class="text-lg">I'm a passionate Python developer with a strong focus on building intelligent and scalable software solutions. My expertise lies in developing AI-powered applications, automating complex workflows, and creating robust backend systems using modern Python frameworks.</p>
              <p class="text-lg">I specialize in web automation, API development, and data engineering. I'm particularly interested in leveraging technologies like FastAPI, Playwright, and BeautifulSoup to solve real-world problems and enhance operational efficiency.</p>
              <p class="text-lg">When I'm not coding, I enjoy exploring cloud technologies, contributing to open-source projects, and staying updated with the latest trends in software development and AI.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" class="section-padding">
        <div class="container mx-auto">
          <h2 class="reveal mb-12 text-center text-4xl font-bold text-gray-900 dark:text-white">Experience</h2>
          <div class="reveal mx-auto max-w-4xl rounded-xl bg-white p-8 shadow-lg md:p-10 dark:bg-gray-800">
            <div class="mb-6">
              <h3 class="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Software Developer</h3>
              <h4 class="mb-4 text-xl font-semibold text-blue-600 dark:text-blue-400">TechMarbles Web Solutions Pvt. Ltd.</h4>
              <div class="mb-6 flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400">
                <span>August 2024 – November 2025</span>
                <span>Mohali, India</span>
              </div>
            </div>
            <h5 class="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Key Contributions &amp; Achievements:</h5>
            <ul class="space-y-3">
              <li v-for="item in experience" :key="item" class="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                <span class="mt-1 text-blue-600 dark:text-blue-400">▹</span><span class="leading-relaxed">{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="projects" class="section-padding bg-gray-50 dark:bg-gray-800/50">
        <div class="container mx-auto">
          <h2 class="reveal mb-12 text-center text-4xl font-bold text-gray-900 dark:text-white">Projects</h2>
          <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            <article v-for="project in projects" :key="project.title" class="reveal rounded-xl bg-white p-6 shadow-lg transition-shadow hover:-translate-y-1 hover:shadow-xl dark:bg-gray-800">
              <h3 class="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{{ project.title }}</h3>
              <p class="mb-4 leading-relaxed text-gray-600 dark:text-gray-300">{{ project.description }}</p>
              <div class="mb-4 flex flex-wrap gap-2">
                <span v-for="tech in project.technologies" :key="tech" class="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">{{ tech }}</span>
              </div>
              <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer" class="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400" aria-label="GitHub">GitHub ↗</a>
            </article>
          </div>
        </div>
      </section>

      <section id="certifications" class="section-padding bg-gray-50 dark:bg-gray-800/50">
        <div class="container mx-auto">
          <h2 class="reveal mb-12 text-center text-4xl font-bold text-gray-900 dark:text-white">Certifications</h2>
          <div class="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            <article v-for="cert in certifications" :key="cert.title" class="reveal rounded-xl border border-gray-200 bg-white p-6 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800">
              <div class="mb-4 flex justify-center"><img :src="cert.logo" :alt="`${cert.issuer} logo`" class="h-20 w-36 object-contain"></div>
              <h3 class="mb-2 text-lg font-semibold text-gray-900 dark:text-white">{{ cert.title }}</h3>
              <p class="mb-1 text-sm text-gray-600 dark:text-gray-400">{{ cert.issuer }}</p>
              <p class="mb-4 text-xs text-gray-500">Issued: {{ cert.date }}</p>
              <a :href="cert.link" target="_blank" rel="noopener noreferrer" class="inline-block text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">View Certificate →</a>
            </article>
          </div>
        </div>
      </section>

      <section id="tech-stack" class="section-padding">
        <div class="container mx-auto">
          <h2 class="reveal mb-12 text-center text-4xl font-bold text-gray-900 dark:text-white">Tech Stack</h2>
          <div class="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            <div v-for="tech in technologies" :key="tech.name" class="reveal flex min-h-32 flex-col items-center justify-center gap-3 rounded-xl bg-white p-6 shadow-lg transition-shadow hover:-translate-y-1 hover:shadow-xl dark:bg-gray-800">
              <Icon :name="tech.icon" class="h-12 w-12" :style="{ color: tech.color }" aria-hidden="true" />
              <span class="text-center font-medium text-gray-900 dark:text-white">{{ tech.name }}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" class="section-padding bg-gray-50 dark:bg-gray-800/50">
        <div class="container mx-auto max-w-4xl">
          <h2 class="reveal mb-4 text-center text-4xl font-bold text-gray-900 dark:text-white">Get in Touch</h2>
          <p class="reveal mb-12 text-center text-gray-600 dark:text-gray-400">Have a project in mind or want to collaborate? Let's connect!</p>
          <div class="grid gap-8 md:grid-cols-2">
            <div class="reveal space-y-6">
              <div>
                <h3 class="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">Let's Connect</h3>
                <p class="mb-6 text-gray-600 dark:text-gray-400">Feel free to reach out through email or connect with me on social media.</p>
              </div>
              <div class="flex space-x-4">
                <a v-for="link in socialLinks" :key="link.label" :href="link.href" target="_blank" rel="noopener noreferrer" class="text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400" :aria-label="link.label"><Icon :name="link.icon" class="h-8 w-8" aria-hidden="true" /></a>
              </div>
            </div>
            <form class="reveal space-y-4 rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800" @submit.prevent="handleSubmit">
              <div>
                <label for="name" class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                <input id="name" v-model="formData.name" name="name" required class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
              </div>
              <div>
                <label for="email" class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                <input id="email" v-model="formData.email" name="email" type="email" required class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
              </div>
              <div>
                <label for="message" class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                <textarea id="message" v-model="formData.message" name="message" required rows="5" class="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"></textarea>
              </div>
              <button type="submit" class="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-800">
      <div class="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div class="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          <p class="text-gray-600 dark:text-gray-400">© {{ currentYear }} Dhruv Kanwar. All rights reserved.</p>
          <div class="flex items-center space-x-6">
            <a v-for="link in socialLinks" :key="`footer-${link.label}`" :href="link.href" target="_blank" rel="noopener noreferrer" class="text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400" :aria-label="link.label"><Icon :name="link.icon" class="h-6 w-6" aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'

const darkMode = ref(true)
const scrolled = ref(false)
const currentYear = new Date().getFullYear()

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Tech Stack', href: '#tech-stack' },
  { name: 'Contact', href: '#contact' }
]

const experience = [
  'Developed and optimized AI-powered solutions, leveraging Python-based frameworks to automate business workflows and enhance operational efficiency.',
  'Built intelligent web automation systems using Playwright and BeautifulSoup, integrating scraping and browser automation to streamline large-scale data collection and analysis.',
  'Designed and implemented RESTful APIs with FastAPI, ensuring secure, high-performance communication between backend services and frontend applications.',
  'Led security enhancement initiatives, including the implementation of OAuth 2.0, access-level validations, and credential-based error handling to strengthen application integrity.',
  'Created custom web crawlers for healthcare platforms to safely extract patient demographic and medical data — significantly improving data acquisition speed and accuracy.',
  'Collaborated with cross-functional teams to deploy production-grade applications, focusing on scalability, security, and maintainable architecture.',
  'Utilized GitHub for source control, CI/CD workflows, and collaborative version management across multiple development environments.'
]

const projects = [
  { title: 'Flipkart-Scraping', description: 'Developed a Python-based Flipkart scraping tool to extract product information such as name, price, ratings, and reviews using BeautifulSoup and Requests, enabling structured data analysis for e-commerce insights.', technologies: ['Python', 'BeautifulSoup', 'Requests', 'Web Scraping'], github: 'https://github.com', demo: null },
  { title: 'Intellichat', description: 'Developed a local AI-powered Document Q&A app using Streamlit and SQLite to parse and query PDFs without external APIs.', technologies: ['Python', 'Streamlit', 'SQLite', 'AI', 'NLP'], github: 'https://github.com', demo: null },
  { title: 'WeatherNow', description: 'Real-time weather dashboard built with Flask - Get current weather conditions for any city with a modern, responsive UI.', technologies: ['Python', 'Flask', 'REST API', 'Frontend'], github: 'https://github.com', demo: null },
  { title: 'PCOS', description: 'Implemented a predictive ML pipeline for PCOS diagnosis with scikit-learn — includes data preprocessing, feature engineering, and model performance analysis.', technologies: ['Python', 'scikit-learn', 'Machine Learning', 'Data Science'], github: 'https://github.com', demo: null }
]

const certifications = [
  { title: 'Google Analytics Certification', issuer: 'Google', date: '2025', link: 'https://drive.google.com/file/d/19PNniV5rcjkEZsPzZQRBdix10eRMLI37/view', logo: '/google-analytics-logo.svg' },
  { title: 'Cloud Networking with AWS VPC', issuer: 'Amazon Web Services (AWS)', date: '2025', link: 'https://drive.google.com/file/d/1GHwuTk_RS60IQ--NCtgsHfJtE8Z9tVep/view', logo: '/vpc-logo.svg' },
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services (AWS)', date: '2025', link: 'https://drive.google.com/file/d/1kDGaIVARbne_OAAKs_ZXiOUNbl4t2BVC/view', logo: '/aws-certified-logo.svg' }
]

const technologies = [
  { name: 'Python', icon: 'simple-icons:python', color: '#3776AB' },
  { name: 'FastAPI', icon: 'simple-icons:fastapi', color: '#009688' },
  { name: 'Playwright', icon: 'simple-icons:playwright', color: '#2EAD33' },
  { name: 'BeautifulSoup', icon: 'simple-icons:python', color: '#3776AB' },
  { name: 'REST APIs', icon: 'simple-icons:openapiinitiative', color: '#6BA539' },
  { name: 'OAuth 2.0', icon: 'simple-icons:openid', color: '#F78C40' },
  { name: 'Web Automation', icon: 'simple-icons:selenium', color: '#43B02A' },
  { name: 'GitHub', icon: 'simple-icons:github', color: '#181717' },
  { name: 'CI/CD', icon: 'simple-icons:git', color: '#F05032' },
  { name: 'Data Security', icon: 'simple-icons:awssecretsmanager', color: '#DD344C' },
  { name: 'Flask', icon: 'simple-icons:flask', color: '#000000' },
  { name: 'scikit-learn', icon: 'simple-icons:scikitlearn', color: '#F7931E' }
]

const emailAddress = 'dhruvkkanwar2@gmail.com'
const emailSubject = encodeURIComponent('Portfolio Inquiry')
const emailBody = encodeURIComponent('Hi Dhruv,\n\nI would like to connect with you regarding...')
const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=${emailSubject}&body=${emailBody}`

const socialLinks = [
  { href: 'https://github.com', label: 'GitHub', icon: 'simple-icons:github' },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: 'simple-icons:linkedin' },
  { href: gmailLink, label: 'Email', icon: 'simple-icons:gmail' },
  { href: 'https://twitter.com', label: 'Twitter', icon: 'simple-icons:twitter' }
]

const formData = reactive({ name: '', email: '', message: '' })

function toggleTheme() {
  darkMode.value = !darkMode.value
  localStorage.setItem('darkMode', JSON.stringify(darkMode.value))
  document.documentElement.classList.toggle('dark', darkMode.value)
}

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

function handleSubmit() {
  console.log('Form submitted:', { ...formData })
  window.alert("Thank you for your message! I'll get back to you soon.")
  formData.name = ''
  formData.email = ''
  formData.message = ''
}

let observer: IntersectionObserver | undefined
let handleScroll: (() => void) | undefined

onMounted(() => {
  const saved = localStorage.getItem('darkMode')
  darkMode.value = saved ? JSON.parse(saved) : true
  document.documentElement.classList.toggle('dark', darkMode.value)

  handleScroll = () => { scrolled.value = window.scrollY > 50 }
  window.addEventListener('scroll', handleScroll)

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer?.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12 })
  document.querySelectorAll('.reveal').forEach((element) => observer?.observe(element))

})

onBeforeUnmount(() => {
  if (handleScroll) {
    window.removeEventListener('scroll', handleScroll)
  }
  observer?.disconnect()
})
</script>
