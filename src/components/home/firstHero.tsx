import React from 'react';
import { ArrowRightIcon, ButtonLink, Container } from '../ui';

const facts = [
  { value: '35%', label: 'more oxygen than hardwood trees' },
  { value: '4×', label: 'as much carbon absorbed' },
  { value: '#1', label: 'fastest growing woody plant' },
];

export default function FirstHeroHome() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-green-50/80 via-white to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-green-200/40 blur-3xl"
      />
      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-green-800 shadow-sm ring-1 ring-green-200">
            <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
            Bamboo from Chiweshe, Zimbabwe
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Tap into <span className="text-green-700">endless possibilities</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            Bamboo is the fastest growing woody plant on earth. It&apos;s a renewable resource, it produces up to 35% more
            oxygen than hardwood trees and absorbs 4 TIMES as much carbon!
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-gray-600">
            Bamboo has natural anti-bacterial and anti-fungal properties. Do you know that its shoots are edible and
            delicious?
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#inspiration">
              Inform Me
              <ArrowRightIcon />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Find Out More
            </ButtonLink>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-gray-200 pt-8">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="text-sm leading-snug text-gray-500">{fact.label}</dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-green-700">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-green-900/20 ring-1 ring-black/5 sm:aspect-[5/4] lg:aspect-[4/5]">
            <img
              className="h-full w-full object-cover"
              src="https://www.mccue.com/hs-fs/hubfs/Bamboo.jpeg?width=1600&name=Bamboo.jpeg"
              alt="Tall green bamboo forest"
            />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-white/90 p-5 shadow-xl ring-1 ring-black/5 backdrop-blur sm:left-auto sm:max-w-xs">
            <p className="text-sm font-semibold text-gray-900">Renewable by nature</p>
            <p className="mt-1 text-sm text-gray-600">
              Bamboo regenerates every year, producing many shoots around it for decades.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
