import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useDisclosure } from '@mantine/hooks';

import AppLogo from './appLogo';
import { ArrowRightIcon, Container, buttonClass } from './ui';

const linksList = [
  { link: '/', label: 'Home' },
  { link: '/shop', label: 'Shop' },
  { link: '/stories', label: 'Stories' },
  { link: '/about', label: 'About' },
  { link: '/contact', label: 'Contact' },
  { link: '/celebrations', label: 'World Bamboo Day' },
];

function isActive(pathname: string, link: string) {
  return link === '/' ? pathname === '/' : pathname === link || pathname.startsWith(`${link}/`);
}

const Header = () => {
  const { pathname } = useRouter();
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/70">
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link href="/" className="flex items-center gap-3" onClick={close}>
          <AppLogo />
          <span className="whitespace-nowrap text-lg font-bold tracking-tight text-green-800">Mutenga Bamboo</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {linksList.map((item) => {
            const active = isActive(pathname, item.link);
            return (
              <Link
                key={item.label}
                href={item.link}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active ? 'bg-green-100 text-green-800' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Link href="/contact" className={buttonClass('primary', 'px-5 py-2.5')}>
              Get In Touch
              <ArrowRightIcon />
            </Link>
          </span>

          <button
            type="button"
            onClick={toggle}
            aria-expanded={opened}
            aria-controls="mobile-menu"
            aria-label={opened ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-gray-700 hover:bg-gray-100 lg:hidden"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" aria-hidden="true">
              {opened ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {opened && (
        <div id="mobile-menu" className="border-t border-gray-200/70 bg-white lg:hidden">
          <Container className="py-4">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {linksList.map((item) => {
                const active = isActive(pathname, item.link);
                return (
                  <Link
                    key={item.label}
                    href={item.link}
                    onClick={close}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-xl px-4 py-3 text-base font-medium ${
                      active ? 'bg-green-100 text-green-800' : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <Link href="/contact" onClick={close} className={buttonClass('primary', 'mt-4 w-full sm:hidden')}>
              Get In Touch
              <ArrowRightIcon />
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
};

export default Header;
