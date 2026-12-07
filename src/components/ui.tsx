import Link from 'next/link'
import React from 'react'

/** Shared layout and UI building blocks, so every page uses the same spacing, type and buttons. */

export function Container({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
}

export function Section({
  id,
  className = '',
  children,
}: {
  id?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 lg:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-sm font-semibold uppercase tracking-[0.18em] text-green-700 ${className}`}>{children}</p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = 'center',
}: {
  eyebrow?: string
  title: React.ReactNode
  children?: React.ReactNode
  align?: 'center' | 'left'
}) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-gray-600">{children}</p>}
    </div>
  )
}

/** Green band at the top of inner pages. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string
  title: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="relative overflow-hidden border-b border-green-100 bg-gradient-to-b from-green-50 to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-green-200/40 blur-3xl"
      />
      <Container className="relative py-16 text-center sm:py-20">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">{title}</h1>
        {children && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">{children}</p>}
      </Container>
    </div>
  )
}

const buttonStyles = {
  primary:
    'bg-green-700 text-white shadow-sm shadow-green-900/10 hover:bg-green-800 focus-visible:outline-green-700',
  secondary:
    'bg-white text-green-800 ring-1 ring-inset ring-green-200 hover:bg-green-50 hover:ring-green-300 focus-visible:outline-green-700',
}

export function buttonClass(variant: keyof typeof buttonStyles = 'primary', className = '') {
  return `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${buttonStyles[variant]} ${className}`
}

export function ButtonLink({
  href,
  variant = 'primary',
  className = '',
  children,
  ...rest
}: {
  href: string
  variant?: keyof typeof buttonStyles
  className?: string
  children: React.ReactNode
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className'>) {
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {children}
    </Link>
  )
}

export function ArrowRightIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export function CheckIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

/** A short line with a green check badge in front. */
export function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
        <CheckIcon />
      </span>
      <span className="text-gray-700">{children}</span>
    </li>
  )
}

/** Rounded icon tile used by feature lists and service cards. */
export function IconTile({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700 ring-1 ring-inset ring-green-200/60 ${className}`}
    >
      {children}
    </div>
  )
}

/** Responsive 16:9 video embed with rounded corners. */
export function VideoEmbed({ src, title }: { src: string; title: string }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-gray-100 shadow-xl shadow-green-900/10 ring-1 ring-gray-200">
      <iframe
        className="h-full w-full"
        src={src}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  )
}
