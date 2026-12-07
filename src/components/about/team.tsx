import React from 'react';
import { Section, SectionHeading } from '../ui';

const team = [
  { name: 'Rowen Meda', role: 'CEO and Founder', photo: '/images/team/1.jpeg' },
  { name: 'Farai Musendo', role: 'Co Founder', photo: '/images/team/5.jpeg' },
  { name: 'Lianda Meda', role: 'Director', photo: '/images/team/4.jpeg' },
  { name: 'Denilson Mutasa', role: 'Production Engineering Mananger', photo: '/images/team/placeholder.png' },
  { name: 'Gamuchirai Taruwona', role: 'Enviromentalist', photo: '/images/team/3.jpeg' },
];

export default function OurTeam() {
  return (
    <Section>
      <SectionHeading eyebrow="Our people" title="Our Team">
        Meet the team behind Mutenga Bamboo
      </SectionHeading>
      <ul className="mx-auto mt-14 flex max-w-5xl flex-wrap justify-center gap-6">
        {team.map((member) => (
          <li
            key={member.name}
            className="flex w-full flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-gray-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/5 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
          >
            <img
              alt={member.name}
              className="h-24 w-24 rounded-full bg-gray-100 object-cover ring-4 ring-green-100"
              src={member.photo}
            />
            <h3 className="mt-5 text-lg font-semibold text-gray-900">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-green-700">{member.role}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
