import React from 'react';
import { Section, SectionHeading } from '../ui';

const testimonials = [
  {
    quote:
      'The installation was absolutely painless and was like watching “a symphony”, just the most amazing teamwork and I never ever imagined you could achieve all that in just two days. We are thrilled with our new deck and have had so many compliments to date.',
    name: 'Glynis Mayer',
  },
  {
    quote:
      'This has been a hassle-free exercise. I appreciate the outstanding workmanship, attention to detail and the spotless and neat condition your team left my place in. The floors are looking beautiful and I can’t wait to have the rest of the apartment done.',
    name: 'Brighton Shamu',
  },
];

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

export default function Testimonials() {
  return (
    <Section className="bg-green-50/60">
      <SectionHeading eyebrow="What clients say" title="Testimonials" />
      <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.name}
            className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200/70"
          >
            <svg className="h-8 w-8 text-green-300" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
            </svg>
            <blockquote className="mt-6 grow text-lg leading-relaxed text-gray-700">
              <p>{testimonial.quote}</p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-gray-100 pt-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-700 text-sm font-semibold text-white">
                {initials(testimonial.name)}
              </span>
              <span className="font-semibold text-gray-900">{testimonial.name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
