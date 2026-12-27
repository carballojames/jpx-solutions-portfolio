'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Link2,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { portfolioData } from '@/src/data/portfolio'
import TechCarousel from './tech-carousel'
import WelcomeSplash from './welcome-splash'

const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const

const topClients = [
  {
    id: 'giant-design-dashboard',
    name: 'Davao Safety & Giant Design',
    photo: '/images/clients/giant-design.jpg',
    span: 'col-span-7',
  },
  {
    id: 'jpx-payroll-system',
    name: 'JPXPayroll System',
    photo: '/images/clients/jpx-payroll.jpg',
    span: 'col-span-5',
  },
  {
    id: 'winners-golf-dashboard',
    name: 'Winners Golf Range',
    photo: '/images/clients/winners-golf.jpg',
    span: 'col-span-5',
  },
  {
    id: 'toyozu-mountain-resort',
    name: 'Toyozu Mountain Resort',
    photo: '/images/clients/toyozu-resort.jpg',
    span: 'col-span-7',
  },
] as const

export default function PortfolioBook() {
  const [active, setActive] = useState<string>('about')
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [formStatus, setFormStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle')
  const [formMessage, setFormMessage] = useState('')

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.2, 0.5] }
    )

    nav.forEach(({ id }) => {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const handleContactSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()
    setFormStatus('submitting')
    setFormMessage('')

    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append(
      'access_key',
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
        '606a1594-e516-4ece-86a6-b4e01c38eb54'
    )
    formData.append('subject', 'New Project Inquiry from JPX Solutions Portfolio')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setFormStatus('success')
        setFormMessage('Thank you! Your message has been sent successfully.')
        form.reset()
      } else {
        setFormStatus('error')
        setFormMessage(
          data.message || 'Something went wrong. Please try again.'
        )
      }
    } catch {
      setFormStatus('error')
      setFormMessage('Unable to send message right now. Please email directly.')
    }
  }

  return (
    <main className="min-h-dvh bg-[var(--canvas)] text-[var(--ink)]">
      <WelcomeSplash />
      {/* Global frosted sub-nav */}
      <header className="sticky top-0 z-40 border-b border-[var(--hairline)] bg-[var(--canvas)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1068px] items-center justify-between px-6">
          <a
            href="#about"
            className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-blue)]"
            aria-label="JPX Solutions home"
          >
            <Image
              src="/Bold Geometric Logo for JPX Solution-2/no background/jpx-solutions-light.png"
              alt="JPX Solutions"
              width={180}
              height={36}
              priority
              className="h-9 w-auto object-contain dark:hidden"
            />
            <Image
              src="/Bold Geometric Logo for JPX Solution-2/no background/image.png"
              alt="JPX Solutions"
              width={180}
              height={36}
              priority
              className="hidden h-9 w-auto object-contain dark:block"
            />
          </a>

          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Primary navigation"
          >
            {nav.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                className={`cursor-pointer text-[14px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-blue)] ${
                  active === id
                    ? 'font-semibold text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-[var(--ink)] transition-transform duration-150 hover:bg-[var(--parchment)] active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--focus-blue)]"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-[var(--ink)] transition-transform duration-150 hover:bg-[var(--parchment)] active:scale-95 md:hidden focus-visible:outline-2 focus-visible:outline-[var(--focus-blue)]"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            className="border-t border-[var(--hairline)] bg-[var(--canvas)] px-6 py-4 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-3">
              {nav.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => go(id)}
                  className={`cursor-pointer py-1 text-left text-[15px] ${
                    active === id
                      ? 'font-semibold text-[var(--ink)]'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Tile 1: Simplified Side-by-Side Hero & Tech Carousel */}
      <section
        id="about"
        className="scroll-mt-[72px] bg-[var(--canvas)] px-6 py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1068px]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h1 className="text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-[var(--ink)] sm:text-[44px] md:text-[52px]">
                Building digital tools that make work feel simpler.
              </h1>

              <p className="mt-5 max-w-[540px] text-pretty text-[17px] leading-[1.47] text-[var(--ink-muted)] md:text-[20px] md:leading-[1.4]">
                JPX Solutions is a software engineering team building modern web
                applications, business systems, and digital products focused on
                usability, performance, and maintainability.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0066cc] px-[22px] py-[11px] text-[17px] font-normal text-white transition-transform duration-150 hover:bg-[#0071e3] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
                >
                  View selected work
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0066cc] px-[22px] py-[11px] text-[17px] font-normal text-[#0066cc] transition-transform duration-150 hover:bg-[#0066cc]/5 active:scale-95 dark:border-[#2997ff] dark:text-[#2997ff] dark:hover:bg-[#2997ff]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
                >
                  Start a project
                </a>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 text-[14px] text-[var(--ink-muted)]">
                <MapPin size={14} className="text-[var(--action-blue)]" />
                <span>{portfolioData.profile.location}</span>
                <span aria-hidden="true">·</span>
                <span>{portfolioData.profile.availability}</span>
              </div>
            </div>

            {/* Side-by-side Top Clients uneven 4-tile photo grid */}
            <div className="rounded-[18px] border border-[var(--hairline)] bg-[var(--parchment)] p-5 shadow-[3px_5px_30px_rgba(0,0,0,0.22)]">
              <div className="mb-4 flex items-center justify-between border-b border-[var(--hairline)] pb-3">
                <span className="text-[14px] font-semibold text-[var(--ink)]">
                  Top Clients
                </span>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 rounded-full bg-[#0066cc] px-3 py-1 text-[12px] font-normal text-white transition-transform duration-150 hover:bg-[#0071e3] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
                >
                  More
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <div className="grid grid-cols-12 gap-3">
                {topClients.slice(0, 4).map((client) => (
                  <a
                    key={client.id}
                    href="#projects"
                    className={`group relative h-[132px] overflow-hidden rounded-[12px] border border-[var(--hairline)] bg-[var(--card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-blue)] sm:h-[148px] ${client.span}`}
                  >
                    <Image
                      src={client.photo}
                      alt={client.name}
                      fill
                      sizes="(max-width: 1024px) 50vw, 260px"
                      className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-x-2 bottom-2 truncate rounded-[8px] bg-black/65 px-2.5 py-1 text-[12px] font-semibold text-white backdrop-blur-sm">
                      {client.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Tech logo carousel */}
          <TechCarousel />
        </div>
      </section>

      {/* Tile 2: Selected Work (Dark Surface Tile #272729) */}
      <section
        id="projects"
        className="scroll-mt-[72px] bg-[#272729] px-6 py-20 text-white"
      >
        <div className="mx-auto max-w-[1068px]">
          <div className="mx-auto max-w-[680px] text-center">
            <h2 className="text-balance text-[34px] font-semibold leading-[1.1] tracking-[-0.015em] text-white md:text-[40px]">
              Projects with a purpose.
            </h2>
            <p className="mt-3 text-pretty text-[17px] leading-[1.47] text-[#cccccc]">
              Systems, tools, and digital products built to solve real
              operational problems.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            {portfolioData.projects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-[18px] border border-white/10 bg-[#2a2a2c] p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-[12px] text-[#cccccc]">
                    <span className="tabular-nums text-[#2997ff]">
                      {project.number}
                    </span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h3 className="mt-3 text-balance text-[21px] font-semibold leading-[1.2] text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[14px] text-[#2997ff]">
                    {project.category}
                  </p>
                  <p className="mt-3 text-pretty text-[15px] leading-[1.47] text-[#cccccc]">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tile 3: Services (Parchment #f5f5f7 in light, #161617 in dark) */}
      <section
        id="services"
        className="scroll-mt-[72px] bg-[var(--parchment)] px-6 py-20"
      >
        <div className="mx-auto max-w-[1068px]">
          <div className="mx-auto max-w-[680px] text-center">
            <h2 className="text-balance text-[34px] font-semibold leading-[1.1] tracking-[-0.015em] text-[var(--ink)] md:text-[40px]">
              Built around your needs.
            </h2>
            <p className="mt-3 text-pretty text-[17px] leading-[1.47] text-[var(--ink-muted)]">
              Development services for individuals, businesses, and growing
              teams.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            {portfolioData.services.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-[18px] border border-[var(--hairline)] bg-[var(--card)] p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-balance text-[21px] font-semibold leading-[1.2] text-[var(--ink)]">
                      {service.name}
                    </h3>
                    <span className="shrink-0 tabular-nums text-[14px] font-semibold text-[var(--action-blue)]">
                      {service.timeline}
                    </span>
                  </div>
                  <p className="mt-2 text-pretty text-[15px] leading-[1.47] text-[var(--ink-muted)]">
                    {service.description}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-1.5 text-[14px] text-[var(--ink-muted-80)] sm:grid-cols-2">
                    {service.features.slice(0, 6).map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <span
                          className="size-1.5 shrink-0 rounded-full bg-[var(--action-blue)]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tile 4: Contact (Light Canvas / Dark Void) */}
      <section
        id="contact"
        className="scroll-mt-[72px] bg-[var(--canvas)] px-6 py-20"
      >
        <div className="mx-auto grid max-w-[980px] grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-balance text-[34px] font-semibold leading-[1.1] tracking-[-0.015em] text-[var(--ink)] md:text-[40px]">
              Let&apos;s build something.
            </h2>
            <p className="mt-4 text-pretty text-[17px] leading-[1.47] text-[var(--ink-muted)]">
              {portfolioData.contact.message}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="inline-flex items-center gap-2.5 text-[17px] text-[var(--action-blue)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-blue)]"
              >
                <Mail size={17} />
                {portfolioData.contact.email}
              </a>
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-[17px] text-[var(--action-blue)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-blue)]"
              >
                <Link2 size={17} />
                GitHub
              </a>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-[17px] text-[var(--action-blue)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-blue)]"
              >
                <Link2 size={17} />
                LinkedIn
              </a>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />
            <input
              type="hidden"
              name="from_name"
              value="JPX Solutions Portfolio"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[var(--ink)]">
                <span>
                  Name <span className="text-red-500">*</span>
                </span>
                <input
                  name="name"
                  required
                  className="h-11 rounded-[11px] border border-[var(--hairline)] bg-[var(--canvas)] px-3.5 text-[17px] font-normal text-[var(--ink)] outline-none focus:border-[var(--focus-blue)] focus:ring-2 focus:ring-[var(--focus-blue)]/20"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[var(--ink)]">
                <span>
                  Email <span className="text-red-500">*</span>
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  className="h-11 rounded-[11px] border border-[var(--hairline)] bg-[var(--canvas)] px-3.5 text-[17px] font-normal text-[var(--ink)] outline-none focus:border-[var(--focus-blue)] focus:ring-2 focus:ring-[var(--focus-blue)]/20"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[var(--ink)]">
              <span>Project type</span>
              <select
                name="service"
                defaultValue=""
                className="h-11 rounded-[11px] border border-[var(--hairline)] bg-[var(--canvas)] px-3.5 text-[17px] font-normal text-[var(--ink)] outline-none focus:border-[var(--focus-blue)] focus:ring-2 focus:ring-[var(--focus-blue)]/20"
              >
                <option value="" disabled>
                  Select a service
                </option>
                {portfolioData.services.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-[14px] font-semibold text-[var(--ink)]">
              <span>Message</span>
              <textarea
                name="message"
                required
                rows={4}
                className="rounded-[11px] border border-[var(--hairline)] bg-[var(--canvas)] p-3.5 text-[17px] font-normal text-[var(--ink)] outline-none focus:border-[var(--focus-blue)] focus:ring-2 focus:ring-[var(--focus-blue)]/20"
              />
            </label>

            <div className="mt-2 flex flex-col items-start gap-3">
              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0066cc] px-[22px] py-[11px] text-[17px] font-normal text-white transition-transform duration-150 hover:bg-[#0071e3] active:scale-95 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
              >
                {formStatus === 'submitting' ? (
                  <>
                    Sending... <Loader2 size={16} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Start a project <ArrowUpRight size={16} />
                  </>
                )}
              </button>

              {formStatus === 'success' && (
                <div className="flex items-center gap-2 rounded-[11px] border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[14px] text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>{formMessage}</span>
                </div>
              )}

              {formStatus === 'error' && (
                <div className="flex items-center gap-2 rounded-[11px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[14px] text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{formMessage}</span>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Modern Large Brand Footer (Parchment #f5f5f7 in light, #161617 in dark) */}
      <footer className="overflow-hidden border-t border-[var(--hairline)] bg-[var(--parchment)] pt-16">
        <div className="mx-auto max-w-[1068px] px-6">
          <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="text-[14px] font-semibold text-[var(--ink)]">
                JP<span className="text-[var(--action-blue)]">X</span> Solutions.
              </p>
              <p className="mt-2 max-w-[300px] text-pretty text-[14px] leading-[1.5] text-[var(--ink-muted)]">
                Software engineering team building web applications, business
                dashboards, and digital systems.
              </p>
              <p className="mt-3 text-[12px] text-[var(--ink-muted)]">
                {portfolioData.profile.location}
              </p>
            </div>

            <div>
              <p className="text-[14px] font-semibold text-[var(--ink)]">
                Navigation
              </p>
              <ul className="mt-3 flex flex-col gap-2 text-[14px] text-[var(--ink-muted)]">
                {nav.map(({ id, label }) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => go(id)}
                      className="cursor-pointer transition-colors duration-150 hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-blue)]"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[14px] font-semibold text-[var(--ink)]">
                Connect
              </p>
              <ul className="mt-3 flex flex-col gap-2 text-[14px] text-[var(--ink-muted)]">
                <li>
                  <a
                    href={`mailto:${portfolioData.contact.email}`}
                    className="transition-colors duration-150 hover:text-[var(--action-blue)]"
                  >
                    {portfolioData.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={portfolioData.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors duration-150 hover:text-[var(--action-blue)]"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={portfolioData.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors duration-150 hover:text-[var(--action-blue)]"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--hairline)] py-6 sm:flex-row">
            <span className="text-[12px] text-[var(--ink-muted)]">
              © 2026 JPX Solutions. All rights reserved.
            </span>

            <button
              type="button"
              onClick={() => go('about')}
              className="cursor-pointer text-[12px] text-[var(--action-blue)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-blue)]"
            >
              Back to top
            </button>
          </div>
        </div>
      </footer>
    </main>
  )
}
