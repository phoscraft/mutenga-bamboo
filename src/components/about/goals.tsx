import React from 'react'
import { CheckIcon, Section, SectionHeading } from '../ui'

const goals = [
  'No Poverty',
  'Zero Hunger',
  'Good Health and Well-being',
  'Gender Equality',
  'Clean Water and Sanitation',
  'Renewable',
  'Affordable and Clean Energy',
  'Decent Work and Economic Growth',
  'Reduced Inequality',
  'Sustainable Cities and Communities',
  'Responsible Consumption and Production',
  'Climate Action',
  'Life below Water',
  'Life on Land',
  'Peace and Justice Strong Institutions',
  'Partnerships to Achieve the Goal',
]

export default function Goals() {
  return (
    <Section className="bg-green-50/60">
      <SectionHeading eyebrow="Global Goals" title="Goals">
        Bamboo farming and production will play a pivotal role as a catalyst in achieving the Global Goals or the 17
        Sustainable Development Goals (SDGs) to transform our world namely:
      </SectionHeading>
      <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {goals.map((goal) => (
          <li
            key={goal}
            className="flex items-center gap-3 rounded-xl bg-white px-4 py-3.5 text-sm font-medium text-gray-800 shadow-sm ring-1 ring-gray-200/70"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
              <CheckIcon />
            </span>
            {goal}
          </li>
        ))}
      </ul>
    </Section>
  )
}
