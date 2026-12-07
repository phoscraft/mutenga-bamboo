import React from 'react';
import { Section, SectionHeading, VideoEmbed } from '../ui';

export default function SiteVisit() {
  return (
    <Section className="bg-green-50/60">
      <SectionHeading eyebrow="See it for yourself" title="Site Visit">
        Checkout our Mutenga Bamboo site
      </SectionHeading>
      <div className="mx-auto mt-14 max-w-5xl">
        <VideoEmbed src="https://www.youtube.com/embed/Vdlbi_Se_ps" title="Mutenga Bamboo site visit" />
      </div>
    </Section>
  );
}
