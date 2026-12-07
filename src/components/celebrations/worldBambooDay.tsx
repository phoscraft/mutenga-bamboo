import React from 'react'
import { IconTile, PageHeader, Section, SectionHeading, VideoEmbed } from '../ui'

function OutlineIcon({ d }: { d: string }) {
  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d={d} />
    </svg>
  )
}

const facts = [
  {
    title: 'Bamboo is resilient & adaptable',
    text: 'With immense biodiversity, Bamboo species can restore land. Their unique characteristics of quick growth, extensive root systems, and pioneer spirit can reduce erosion, stabilize slopes, absorb heavy metals, create shade, harbor wildlife, recycle carbon dioxide, and clean the air.',
    icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
  },
  {
    title: 'Bamboos are Natural',
    text: 'Bamboos are natural flora in temperate, tropical and subtropical parts of the globe, native on every continent except Europe and Antarctica, and the latest estimates are that there may be some 50 million hectares of bamboo around the world. That’s nearly 124 million acres.',
    icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z',
  },
  {
    title: 'Bamboo can save the planet',
    text: 'It is environmentally friendly as it produces 35% more oxygen than many trees and is a good carbon sink as its sequestration properties are excellent. Bamboo species range to over 1500 and bamboo has over 19 000 uses and Mutenga Bamboo will explore ways to add value to this magic plant.',
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
]

export default function WorldBambooDay() {
  return (
    <>
      <PageHeader eyebrow="Celebrations" title="World Bamboo Day">
        World Bamboo Day is a day of celebration to increase the awareness of bamboo globally.
      </PageHeader>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <ul className="space-y-10">
            {facts.map((fact) => (
              <li key={fact.title} className="flex gap-5">
                <IconTile>
                  <OutlineIcon d={fact.icon} />
                </IconTile>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{fact.title}</h3>
                  <p className="mt-2 leading-relaxed text-gray-600">{fact.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 gap-4">
            <img
              className="col-span-2 h-64 w-full rounded-2xl object-cover shadow-lg shadow-green-900/10"
              src="https://images.pexels.com/photos/3060703/pexels-photo-3060703.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Bamboo grove"
            />
            <img
              className="h-52 w-full rounded-2xl object-cover shadow-lg shadow-green-900/10"
              src="https://images.pexels.com/photos/405034/pexels-photo-405034.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Bamboo stalks"
            />
            <img
              className="h-52 w-full rounded-2xl object-cover shadow-lg shadow-green-900/10"
              src="https://images.pexels.com/photos/248812/pexels-photo-248812.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Bamboo leaves"
            />
          </div>
        </div>
      </Section>

      <Section className="bg-green-50/60">
        <SectionHeading eyebrow="#PlantBamboo" title="#PlantBamboo and Save the Planet">
          To the planet, we say #PlantBamboo. It is time to plant bamboo, and not simply use it.
        </SectionHeading>
        <div className="mx-auto mt-14 max-w-4xl">
          <VideoEmbed src="https://www.youtube-nocookie.com/embed/ptb3IusCy38?controls=0" title="#PlantBamboo" />
        </div>
      </Section>
    </>
  )
}
