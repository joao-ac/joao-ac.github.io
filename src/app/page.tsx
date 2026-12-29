'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import {
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Copy,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Award,
  Globe,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Phone,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { Footer } from '@/components/Footer';
import { useTranslation } from '@/hooks/useTranslation';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { theme, setTheme } = useTheme();
  const { t } = useTranslation();

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('joao.ac1406@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = 'mailto:joao.ac1406@gmail.com';
    }
  };

  const navItems = [
    { href: '#experience', label: t('navigation.experience') },
    { href: '#projects', label: t('navigation.projects') },
    { href: '#stack', label: t('navigation.stack') },
    { href: '#credentials', label: t('navigation.credentials') },
    { href: '#contact', label: t('navigation.contact') },
  ];

  const metrics = [
    {
      value: t('metrics.deliveryValue'),
      label: t('metrics.deliveryLabel'),
      sub: t('metrics.deliverySub'),
    },
    {
      value: t('metrics.experienceValue'),
      label: t('metrics.experienceLabel'),
      sub: t('metrics.experienceSub'),
    },
    {
      value: t('metrics.englishValue'),
      label: t('metrics.englishLabel'),
      sub: t('metrics.englishSub'),
    },
  ];

  const experiences = [
    {
      role: t('experience.cluster.role'),
      company: t('experience.cluster.company'),
      location: t('experience.cluster.location'),
      period: t('experience.cluster.period'),
      highlight: t('experience.cluster.highlight'),
      current: true,
      bullets: [
        t('experience.cluster.b1'),
        t('experience.cluster.b2'),
        t('experience.cluster.b3'),
      ],
      tags: ['React', 'TypeScript', 'Qlik Sense', 'Claude Code', 'MCP', 'REST APIs'],
    },
    {
      role: t('experience.grpcomEng.role'),
      company: t('experience.grpcomEng.company'),
      location: t('experience.grpcomEng.location'),
      period: t('experience.grpcomEng.period'),
      highlight: t('experience.grpcomEng.highlight'),
      current: false,
      bullets: [
        t('experience.grpcomEng.b1'),
        t('experience.grpcomEng.b2'),
        t('experience.grpcomEng.b3'),
      ],
      tags: ['Python', 'JavaScript', 'MySQL', 'C++ / Arduino', 'Automation'],
    },
    {
      role: t('experience.grpcomOps.role'),
      company: t('experience.grpcomOps.company'),
      location: t('experience.grpcomOps.location'),
      period: t('experience.grpcomOps.period'),
      highlight: t('experience.grpcomOps.highlight'),
      current: false,
      bullets: [t('experience.grpcomOps.b1'), t('experience.grpcomOps.b2')],
      tags: ['Bash', 'Linux', 'Live Broadcast Systems', 'Incident Response'],
    },
  ];

  const projects = [
    {
      featured: true,
      category: t('projects.analytics.category'),
      title: t('projects.analytics.title'),
      description: t('projects.analytics.description'),
      tags: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'ECharts', 'Radix UI', 'Vite 7'],
      liveUrl: 'https://frontend-cluster-teste-joaoac.vercel.app',
      githubUrl: 'https://github.com/joao-ac/frontend-cluster-teste-joaoac',
    },
    {
      featured: false,
      category: t('projects.nlwAi.category'),
      title: t('projects.nlwAi.title'),
      description: t('projects.nlwAi.description'),
      tags: ['React', 'Node.js', 'Express', '@xenova/transformers', 'Vite'],
      githubUrl: 'https://github.com/joao-ac/NLW-ai',
    },
    {
      featured: false,
      category: t('projects.spark.category'),
      title: t('projects.spark.title'),
      description: t('projects.spark.description'),
      tags: ['Python', 'Apache Spark', 'Hadoop HDFS', 'Docker Compose'],
      githubUrl: 'https://github.com/joao-ac/trabalho-spark',
    },
    {
      featured: false,
      category: t('projects.sghss.category'),
      title: t('projects.sghss.title'),
      description: t('projects.sghss.description'),
      tags: ['Java 21', 'Spring Boot 3', 'Spring Security', 'JWT', 'OpenAPI'],
      githubUrl: 'https://github.com/joao-ac/sghss-backend',
    },
    {
      featured: false,
      category: t('projects.crypto.category'),
      title: t('projects.crypto.title'),
      description: t('projects.crypto.description'),
      tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'JPA', 'Swagger'],
      githubUrl: 'https://github.com/joao-ac/Crypto-Wallet-Manager-API',
    },
  ];

  const stackDomains = [
    {
      icon: Bot,
      title: t('stack.aiTitle'),
      desc: t('stack.aiDesc'),
      items: [
        'Claude Code',
        'Model Context Protocol (MCP)',
        'Custom Skills',
        'Agentic Workflows',
        'LLM Integrations',
        'Python Automation',
      ],
    },
    {
      icon: Layers,
      title: t('stack.frontendTitle'),
      desc: t('stack.frontendDesc'),
      items: [
        'React',
        'TypeScript',
        'Next.js',
        'Tailwind CSS',
        'Qlik Sense',
        'ECharts',
        'Figma',
      ],
    },
    {
      icon: Database,
      title: t('stack.backendTitle'),
      desc: t('stack.backendDesc'),
      items: [
        'Python',
        'Node.js',
        'REST APIs',
        'SQL (MySQL / PostgreSQL)',
        'Looker & LookML',
        'Java / Spring Boot',
      ],
    },
    {
      icon: Terminal,
      title: t('stack.toolingTitle'),
      desc: t('stack.toolingDesc'),
      items: ['Docker', 'Git & GitHub', 'Bash / Shell', 'C++ (Arduino)', 'Agile Delivery'],
    },
  ];

  const certifications = [
    { name: 'Artificial Intelligence Fundamentals', issuer: 'Cisco', date: 'Oct 2024' },
    { name: 'Introduction to Data Science', issuer: 'Cisco', date: 'Oct 2024' },
    { name: 'Looker & LookML', issuer: 'Udemy', date: 'Jan 2025' },
    { name: 'Santander Back-End with Java', issuer: 'DIO', date: 'Aug 2025' },
  ];

  const languages = [
    { name: t('credentials.ptName'), level: t('credentials.ptLevel'), pct: 100 },
    { name: t('credentials.enName'), level: t('credentials.enLevel'), pct: 95 },
    { name: t('credentials.esName'), level: t('credentials.esLevel'), pct: 25 },
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <a
            href="#"
            className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-foreground"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/15 text-primary">
              <Code2 className="h-4 w-4" />
            </span>
            <span>joao.ac</span>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-secondary/50 text-foreground transition-colors hover:bg-secondary"
            >
              {mounted && theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-secondary/50 text-foreground md:hidden"
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="border-t border-border bg-background px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-border/60">
        <div className="bg-grid-subtle pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

        <section className="relative mx-auto max-w-5xl px-5 pb-16 pt-16 sm:pb-20 sm:pt-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {t('hero.status')}
          </div>

          <div className="mt-6 max-w-3xl">
            <p className="font-mono text-sm font-medium text-primary">
              João Antonio Correia — {t('hero.role')}
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
              {t('hero.headline')}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t('hero.description')}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              {t('hero.ctaContact')}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#projects"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              {t('hero.ctaProjects')}
            </a>
            <a
              href="https://github.com/joao-ac"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/joao-ac1406/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>

          {/* Key Proof Metrics */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border/80 bg-card/80 p-5 backdrop-blur-sm"
              >
                <div className="font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {m.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-foreground">{m.label}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{m.sub}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <main className="mx-auto max-w-5xl space-y-24 px-5 py-20">
        {/* Experience Section */}
        <section id="experience">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              {t('experience.eyebrow')}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
              {t('experience.title')}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              {t('experience.subtitle')}
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {experiences.map((exp, idx) => (
              <article
                key={idx}
                className="group relative rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                      <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
                        {exp.highlight}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{exp.company}</span> ·{' '}
                      {exp.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground sm:text-right">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary/70" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 font-mono text-xs text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              {t('projects.eyebrow')}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
              {t('projects.title')}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              {t('projects.subtitle')}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((project, idx) => (
              <article
                key={idx}
                className={`flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md ${
                  project.featured
                    ? 'md:col-span-2 bg-gradient-to-br from-card via-card to-primary/[0.04]'
                    : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-muted-foreground">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                        <Sparkles className="h-3 w-3" />
                        {t('projects.featuredBadge')}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 font-mono text-xs text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/60 pt-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background transition-opacity hover:opacity-90"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {t('projects.liveDemo')}
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/40 px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    <Github className="h-3.5 w-3.5" />
                    {t('projects.sourceCode')}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Stack Section */}
        <section id="stack">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              {t('stack.eyebrow')}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
              {t('stack.title')}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              {t('stack.subtitle')}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {stackDomains.map((domain, idx) => {
              const Icon = domain.icon;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-base font-semibold text-foreground">{domain.title}</h3>
                  </div>
                  <p className="mt-2.5 text-sm text-muted-foreground">{domain.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {domain.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 font-mono text-xs text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Education, Certifications & Languages */}
        <section id="credentials">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              {t('credentials.eyebrow')}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
              {t('credentials.title')}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Education & Languages */}
            <div className="space-y-5">
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <h3 className="text-base font-semibold text-foreground">
                    {t('credentials.educationTitle')}
                  </h3>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {t('credentials.uninterDegree')}
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {t('credentials.uninterSchool')}
                    </div>
                    <div className="mt-1 font-mono text-xs text-primary">
                      {t('credentials.uninterPeriod')}
                    </div>
                  </div>

                  <div className="border-t border-border/60 pt-4">
                    <div className="text-sm font-semibold text-foreground">
                      {t('credentials.ceepDegree')}
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {t('credentials.ceepSchool')}
                    </div>
                    <div className="mt-1 font-mono text-xs text-muted-foreground">
                      {t('credentials.ceepPeriod')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-primary" />
                  <h3 className="text-base font-semibold text-foreground">
                    {t('credentials.languagesTitle')}
                  </h3>
                </div>

                <div className="mt-4 space-y-4">
                  {languages.map((lang) => (
                    <div key={lang.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-foreground">{lang.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {lang.level}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${lang.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-primary" />
                <h3 className="text-base font-semibold text-foreground">
                  {t('credentials.certsTitle')}
                </h3>
              </div>

              <div className="mt-5 divide-y divide-border/60">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <div className="text-sm font-medium text-foreground">{cert.name}</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">{cert.issuer}</div>
                    </div>
                    <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                {t('contact.eyebrow')}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                {t('contact.title')}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t('contact.description')}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-semibold text-background transition-opacity hover:opacity-90"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4" />
                      {t('contact.copied')}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      joao.ac1406@gmail.com
                    </>
                  )}
                </button>

                <a
                  href="mailto:joao.ac1406@gmail.com"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </a>

                <a
                  href="https://www.linkedin.com/in/joao-ac1406/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>

                <a
                  href="https://github.com/joao-ac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>

                <a
                  href="https://wa.me/5545999851704"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  <Phone className="h-4 w-4" />
                  {t('contact.whatsapp')}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
