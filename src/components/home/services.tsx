import Link from 'next/link';
import React from 'react';
import { ArrowRightIcon, IconTile, Section, SectionHeading } from '../ui';

function ServiceIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const services = [
  {
    title: 'Farming Bamboo',
    description:
      'One of the best ways to fully understand plants it is to grow it observe it. At Mutenga Bamboo we grow bamboo',
    href: '/contact',
    icon: (
      <ServiceIcon>
        <path d="M16.5 15a4.5 4.5 0 0 0 -4.5 4.5m4.5 -8.5a4.5 4.5 0 0 0 -4.5 4.5m4.5 -8.5a4.5 4.5 0 0 0 -4.5 4.5m-4 3.5c2.21 0 4 2.015 4 4.5m-4 -8.5c2.21 0 4 2.015 4 4.5m-4 -8.5c2.21 0 4 2.015 4 4.5m0 -7.5v6" />
      </ServiceIcon>
    ),
  },
  {
    title: 'Sourcing and Supply',
    description: 'Do you want some bamboo? We find it and supply it for you',
    href: '/contact',
    icon: (
      <ServiceIcon>
        <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </ServiceIcon>
    ),
  },
  {
    title: 'Production of Bamboo products',
    description:
      'We dont just speak about the commercialization of bamboo, we are walking the talk. Check out our shop',
    href: '/shop',
    icon: (
      <ServiceIcon>
        <path d="M4 21c1.147 -4.02 1.983 -8.027 2 -12h6c.017 3.973 .853 7.98 2 12" />
        <path d="M12.5 13h4.5c.025 2.612 .894 5.296 2 8" />
        <path d="M9 5a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1" />
        <line x1="3" y1="21" x2="22" y2="21" />
      </ServiceIcon>
    ),
  },
  {
    title: 'Consultancy, Management, and Advisory Services',
    description: 'We provide consultancy, management and advisory services that suits your business needs',
    href: '/contact',
    icon: (
      <ServiceIcon>
        <path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" />
        <path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3" />
        <line x1="9.7" y1="17" x2="14.3" y2="17" />
      </ServiceIcon>
    ),
  },
  {
    title: 'Research and Training',
    description:
      'We are always finding many ways in which the bamboo can benefit the society. We also provide training.',
    href: '/contact',
    icon: (
      <ServiceIcon>
        <path d="M14 3v4a1 1 0 0 0 1 1h4" />
        <path d="M12 21h-5a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v4.5" />
        <circle cx="16.5" cy="17.5" r="2.5" />
        <line x1="18.5" y1="19.5" x2="21" y2="22" />
      </ServiceIcon>
    ),
  },
];

export default function Services() {
  return (
    <Section className="bg-green-50/60">
      <SectionHeading eyebrow="What we do" title="Our Products and Services" />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="group flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/5"
          >
            <IconTile>{service.icon}</IconTile>
            <h3 className="mt-6 text-lg font-semibold text-gray-900">{service.title}</h3>
            <p className="mt-3 grow leading-relaxed text-gray-600">{service.description}</p>
            <Link
              href={service.href}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
            >
              Learn More
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        ))}
      </div>
    </Section>
  );
}
