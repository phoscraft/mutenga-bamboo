import React from 'react'
import { IconTile, PageHeader, Section } from '../ui'

function OutlineIcon({ d }: { d: string }) {
  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d={d} />
    </svg>
  )
}

const points = [
  {
    title: 'We promote rural industrialization',
    text: 'Mutenga Bamboo is a Zimbabwean private limited company based at Nzvimbo Growth Point in Chiweshe involved in bamboo and its products. The company is strategically located in rural Zimbabwe for the promotion of rural industrialisation.',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  },
  {
    title: 'We are environment conscious',
    text: 'We are an environment conscious company as such we chose Bamboo for it is the best plant to mitigate the effects of climate change. It is a sustainable plant that grows in a short space of time. It regenerates every year producing many shoots around it for decades.',
    icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z',
  },
  {
    title: 'Bamboo can save the planet',
    text: 'It is environmentally friendly as it produces 35% more oxygen than many trees and is a good carbon sink as its sequestration properties are excellent. Bamboo species range to over 1500 and bamboo has over 19 000 uses and Mutenga Bamboo will explore ways to add value to this magic plant.',
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
]

export default function AboutMutengaBamboo() {
  return (
    <>
      <PageHeader eyebrow="Who we are" title="About Us">
        We promote rural industrialization, We are environment conscious and Bamboo can save the planet
      </PageHeader>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <ul className="space-y-10">
            {points.map((point) => (
              <li key={point.title} className="flex gap-5">
                <IconTile>
                  <OutlineIcon d={point.icon} />
                </IconTile>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{point.title}</h3>
                  <p className="mt-2 leading-relaxed text-gray-600">{point.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 gap-4">
            <img
              className="col-span-2 h-64 w-full rounded-2xl object-cover shadow-lg shadow-green-900/10"
              src="https://images.pexels.com/photos/221012/pexels-photo-221012.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Industrial landscape at sunset"
            />
            <img
              className="h-52 w-full rounded-2xl object-cover shadow-lg shadow-green-900/10"
              src="https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
              alt="Forest canopy seen from below"
            />
            <img
              className="h-52 w-full rounded-2xl object-cover shadow-lg shadow-green-900/10"
              src="https://images.pexels.com/photos/87651/earth-blue-planet-globe-planet-87651.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Planet Earth from space"
            />
          </div>
        </div>
      </Section>
    </>
  )
}
