import React, { useState, useEffect } from 'react'
import { siteEndpoint } from '../global'
import AppLogo from './appLogo'
import axios from 'axios'
import Link from 'next/link'
import { Container } from './ui'

const pageLinks = [
  { link: '/', title: 'Home' },
  { link: '/shop', title: 'Shop' },
  { link: '/stories', title: 'Stories' },
  { link: '/about', title: 'About' },
  { link: '/contact', title: 'Contact' },
  { link: '/terms', title: 'Terms and Conditions' },
  { link: '/privacy', title: 'Privacy Policy' },
]

const shopLinks = [
  { link: '/shop', title: 'Charcoal' },
  { link: '/shop', title: 'Seedlings' },
  { link: '/shop', title: 'Paper' },
  { link: '/shop', title: 'Shoots' },
  { link: '/shop', title: 'Toothpicks' },
]

const socialLinks = [
  {
    label: 'Facebook',
    href: undefined,
    icon: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />,
    fill: true,
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/Bamboopreneur',
    icon: (
      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
    ),
    fill: true,
  },
  {
    label: 'Instagram',
    href: undefined,
    icon: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" />
      </>
    ),
    fill: false,
  },
  {
    label: 'LinkedIn',
    href: undefined,
    icon: (
      <>
        <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" stroke="none" />
      </>
    ),
    fill: true,
  },
]

function FooterColumn({ title, links }: { title: string; links: { link: string; title: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((item) => (
          <li key={item.title}>
            <Link href={item.link} className="text-green-100/70 transition-colors hover:text-white">
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const [email, setEmail] = useState('')

  useEffect(() => {
    axios.defaults.withCredentials = true
  })

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    axios.get(siteEndpoint + 'sanctum/csrf-cookie').then(() => {
      axios
        .post(siteEndpoint + 'api/subscribe', {
          email: email,
        })
        .then((res) => {
          const respData = res.data
          if (respData.status === 'success') {
            // openSnackbar(respData.message)
            // TODO: Snackbar here
          }
        })
    })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-green-950 text-green-100/70">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                <AppLogo />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">Mutenga Bamboo</span>
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed">
              We promote rural industrialization, We are environment conscious and Bamboo can save the planet
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <FooterColumn title="Links" links={pageLinks} />
            <FooterColumn title="Products" links={shopLinks} />
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Subscribe</h2>
            <p className="mt-5">Recieve offers, news and tips in your inbox</p>
            <form onSubmit={handleSubscribe} className="mt-5 flex flex-col gap-3 sm:flex-row">
              <label htmlFor="footer-email" className="sr-only">
                Email
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Your email here"
                value={email}
                onChange={(event) => setEmail(event.currentTarget.value)}
                className="min-w-0 flex-1 rounded-full border-0 bg-white/10 px-5 py-3 text-white ring-1 ring-inset ring-white/15 outline-none placeholder:text-green-100/50 focus:ring-2 focus:ring-green-400"
              />
              <button
                type="submit"
                className="rounded-full bg-green-500 px-6 py-3 text-sm font-semibold text-green-950 transition-colors hover:bg-green-400"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-sm">
            © {currentYear} Mutenga Bamboo —
            <a
              href="https://victorphos.dev/"
              rel="noopener noreferrer"
              className="ml-1 text-green-100 hover:text-white"
              target="_blank"
            >
              Phoscoder
            </a>
          </p>
          <div className="flex gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href ? '_blank' : undefined}
                rel={social.href ? 'noreferrer' : undefined}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full text-green-100/70 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg
                  fill={social.fill ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={social.fill ? 0 : 2}
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  )
}
