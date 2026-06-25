<script setup lang="ts">
import {
  ArrowUpRight,
  Download,
  Github,
  Mail,
  MapPin,
  Phone,
  Printer,
  Sparkles,
} from 'lucide-vue-next'
import { computed } from 'vue'
import { profile, projects, skillGroups, stats } from './data/resume'

const featuredProjects = computed(() => projects.filter((project) => project.featured))

const printResume = () => {
  window.print()
}
</script>

<template>
  <div class="resume-shell">
    <header class="site-header">
      <a class="brand" href="#top" aria-label="返回顶部">
        <span class="brand-mark">FE</span>
        <span>{{ profile.name }}</span>
      </a>
      <nav class="nav-links" aria-label="页面导航">
        <a href="#skills">能力</a>
        <a href="#featured">精选项目</a>
        <a href="#projects">项目经历</a>
        <a href="#contact">联系</a>
      </nav>
    </header>

    <main id="top">
      <section class="hero-section" aria-labelledby="hero-title">
        <div class="hero-backdrop" aria-hidden="true"></div>
        <div class="hero-content">
          <div class="eyebrow">
            <Sparkles :size="18" aria-hidden="true" />
            <span>Vue / Nuxt / TypeScript / AI Business Systems</span>
          </div>
          <h1 id="hero-title">{{ profile.name }}</h1>
          <p class="hero-role">{{ profile.role }}</p>
          <p class="hero-summary">{{ profile.summary }}</p>
          <div class="hero-actions" aria-label="联系方式与操作">
            <a class="primary-action" :href="profile.contacts[0].href">
              <Mail :size="18" aria-hidden="true" />
              联系我
            </a>
            <button class="secondary-action" type="button" @click="printResume">
              <Printer :size="18" aria-hidden="true" />
              打印 / 保存 PDF
            </button>
          </div>
        </div>
        <aside class="hero-panel" aria-label="简历速览">
          <div v-for="item in stats" :key="item.label" class="stat-item">
            <strong>{{ item.value }}</strong>
            <span>{{ item.label }}</span>
          </div>
        </aside>
      </section>

      <section class="intro-band" aria-labelledby="intro-title">
        <div class="section-heading">
          <span>Profile</span>
          <h2 id="intro-title">把复杂业务系统做成可持续迭代的前端工程</h2>
        </div>
        <div class="intro-grid">
          <p v-for="item in profile.highlights" :key="item">{{ item }}</p>
        </div>
      </section>

      <section id="skills" class="section-block" aria-labelledby="skills-title">
        <div class="section-heading">
          <span>Capabilities</span>
          <h2 id="skills-title">核心技术能力</h2>
        </div>
        <div class="skill-grid">
          <article v-for="group in skillGroups" :key="group.title" class="skill-card">
            <h3>{{ group.title }}</h3>
            <p>{{ group.summary }}</p>
            <div class="tag-list">
              <span v-for="item in group.items" :key="item">{{ item }}</span>
            </div>
          </article>
        </div>
      </section>

      <section id="featured" class="featured-section" aria-labelledby="featured-title">
        <div class="section-heading inverted">
          <span>Selected Work</span>
          <h2 id="featured-title">精选项目</h2>
        </div>
        <div class="featured-grid">
          <article v-for="project in featuredProjects" :key="project.id" class="featured-card">
            <div class="project-topline">
              <span>{{ project.type }}</span>
              <ArrowUpRight :size="18" aria-hidden="true" />
            </div>
            <h3>{{ project.name }}</h3>
            <p>{{ project.challenge }}</p>
            <div class="tag-list strong">
              <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
            </div>
          </article>
        </div>
      </section>

      <section id="projects" class="section-block projects-section" aria-labelledby="projects-title">
        <div class="section-heading">
          <span>Experience</span>
          <h2 id="projects-title">完整项目经历</h2>
        </div>
        <div class="timeline">
          <article v-for="(project, index) in projects" :key="project.id" class="project-card">
            <div class="timeline-index">{{ String(index + 1).padStart(2, '0') }}</div>
            <div class="project-content">
              <div class="project-heading">
                <div>
                  <p>{{ project.type }}</p>
                  <h3>{{ project.name }}</h3>
                </div>
                <div class="tag-list compact">
                  <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
                </div>
              </div>
              <div class="stack-line">
                <span v-for="tech in project.stack" :key="tech">{{ tech }}</span>
              </div>
              <div class="project-body">
                <div class="challenge-block">
                  <h4>项目难点</h4>
                  <p>{{ project.challenge }}</p>
                </div>
                <div class="highlight-block">
                  <h4>技术亮点</h4>
                  <ul>
                    <li v-for="item in project.highlights" :key="item">{{ item }}</li>
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="contact" class="contact-section" aria-labelledby="contact-title">
        <div class="contact-copy">
          <span>Contact</span>
          <h2 id="contact-title">可以直接替换这里的姓名与联系方式后上线</h2>
          <p>
            目前基础信息使用占位符，项目经历已经按文档整理完成。后续只需要修改
            <code>src/data/resume.ts</code>，页面会自动更新。
          </p>
        </div>
        <div class="contact-actions">
          <a :href="profile.contacts[0].href">
            <Mail :size="18" aria-hidden="true" />
            {{ profile.contacts[0].value }}
          </a>
          <a :href="profile.contacts[1].href">
            <Phone :size="18" aria-hidden="true" />
            {{ profile.contacts[1].value }}
          </a>
          <a :href="profile.contacts[2].href" target="_blank" rel="noreferrer">
            <Github :size="18" aria-hidden="true" />
            {{ profile.contacts[2].value }}
          </a>
          <span>
            <MapPin :size="18" aria-hidden="true" />
            {{ profile.city }}
          </span>
          <button type="button" @click="printResume">
            <Download :size="18" aria-hidden="true" />
            保存 PDF
          </button>
        </div>
      </section>
    </main>
  </div>
</template>
