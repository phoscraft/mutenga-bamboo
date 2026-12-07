import React from 'react';
import { CheckItem, Section, SectionHeading } from '../ui';

const benefits = [
  'CO2 Neutral',
  'Hard and Durable',
  'Healthy Choice',
  'Can last up to 30 years',
  'Natural Beauty',
  'Renewable',
];

export default function Benefits() {
  return (
    <Section className="bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-last lg:order-first">
          <div className="aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl shadow-green-900/10 ring-1 ring-black/5">
            <img
              className="h-full w-full object-cover"
              src="https://cdn.shopify.com/s/files/1/0062/8532/8445/files/BB_bamboo-plants_480x480.jpg?v=1620332090"
              alt="Bamboo plants"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-[2rem] bg-green-100"
          />
        </div>

        <div>
          <SectionHeading eyebrow="Why bamboo" title="Bamboo Benefits" align="left">
            Bamboos offers a natural, fast-growing alternative for flooring, decking, wall-covering, beams, boards and
            worktops, which meets the highest requirements.
          </SectionHeading>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <CheckItem key={benefit}>{benefit}</CheckItem>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
