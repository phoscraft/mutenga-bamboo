import React from 'react';
import { Section, SectionHeading } from '../ui';

const gallery = [
  { src: '/images/inspiration/solana.webp', className: 'col-span-2 row-span-2' },
  { src: '/images/inspiration/house2.webp', className: '' },
  { src: '/images/inspiration/house1.webp', className: '' },
  { src: '/images/inspiration/house.webp', className: '' },
  { src: '/images/inspiration/furniture1.webp', className: '' },
  { src: '/images/inspiration/jakarta.webp', className: 'col-span-2 lg:col-span-4' },
];

export default function Inspiration() {
  return (
    <Section id="inspiration" className="bg-white">
      <SectionHeading eyebrow="Built with bamboo" title="Inspiration">
        Besides making toothpicks, bamboo can be used to build medium and large structures, thanks to its hardness and
        durability. The other great thing about bamboo is that it perfectly blends with nature, so dont be alarmed when
        you find yourself becoming more kind, happy and creative.
      </SectionHeading>

      <div className="mt-14 grid auto-rows-[10rem] grid-cols-2 gap-4 sm:auto-rows-[14rem] lg:grid-cols-4">
        {gallery.map((image) => (
          <div key={image.src} className={`group overflow-hidden rounded-2xl bg-gray-100 ${image.className}`}>
            <img
              alt="Bamboo architecture and furniture"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              src={image.src}
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
