'use client'

import type { ReactNode } from 'react'

interface TechItem {
  name: string
  icon: ReactNode
}

const techItems: TechItem[] = [
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7.5 11.5h5M10 11.5v6M14.5 14.5c0-1 .8-1.5 2-1.5s1.8.5 1.8 1.3c0 1.4-3.8.9-3.8 2.5 0 .8.8 1.3 2 1.3s2-.5 2-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M8.5 16V8.5l7.5 9.5M15.5 8.5v4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
      </svg>
    ),
  },
  {
    name: 'shadcn/ui',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M19 5L5 19M19 12l-7 7" />
      </svg>
    ),
  },
  {
    name: 'Supabase',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 3L4.5 14h7.5l-1 7L19.5 10H12l1-7z" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" />
        <path d="M5 6.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5M5 11.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" />
        <path d="M9.5 14.5V9.5l5 5v-5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Cloudflare',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6.5 17.5h11a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.2 9.2 4 4 0 0 0 6.5 17.5z" />
      </svg>
    ),
  },
  {
    name: 'Docker',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 13h16.5c-.5 3.5-3.5 6-8.5 6-4.5 0-8-2.5-8-6z" />
        <path d="M6 10h2.5v3H6zM9.5 10H12v3H9.5zM13 10h2.5v3H13zM9.5 7H12v3H9.5z" />
      </svg>
    ),
  },
  {
    name: 'Vercel',
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
        <path d="M12 4L21 19.5H3L12 4z" />
      </svg>
    ),
  },
]

function TechBadge({ item }: { item: TechItem }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 rounded-full border border-[var(--hairline)] bg-[var(--parchment)] px-4 py-2 text-[var(--ink-muted-80)]">
      <span className="text-[var(--ink)]">{item.icon}</span>
      <span className="text-[14px] font-semibold whitespace-nowrap">
        {item.name}
      </span>
    </div>
  )
}

/** Infinite horizontal marquee of tech stack logos; pauses on hover and respects reduced motion. */
export default function TechCarousel() {
  return (
    <div
      className="mt-16 overflow-hidden border-t border-[var(--hairline)] pt-10"
      aria-label="Technologies used"
    >
      <div className="animate-tech-marquee flex w-max gap-3.5">
        {techItems.map((item) => (
          <TechBadge key={`a-${item.name}`} item={item} />
        ))}
        {techItems.map((item) => (
          <TechBadge key={`b-${item.name}`} item={item} />
        ))}
      </div>
    </div>
  )
}
