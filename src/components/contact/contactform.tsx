import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { siteEndpoint } from 'src/global';
import { IconTile, PageHeader, Section } from '../ui';

const inputClass =
  'mt-2 block w-full rounded-xl border-0 bg-white px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-green-600'

const labelClass = 'block text-sm font-medium text-gray-800'

function ContactIcon({ d }: { d: string }) {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  )
}

const contactDetails = [
  {
    label: 'Address',
    value: '34 Nzvimbo Village, Mazowe, Zimbabwe',
    icon: 'M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z',
  },
  {
    label: 'Phone',
    value: '+263 77 435 4222',
    href: 'tel:+263774354222',
    icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z',
  },
  {
    label: 'Email',
    value: 'contact@mutengabamboo.co.zw',
    href: 'mailto:contact@mutengabamboo.co.zw',
    icon: 'M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75',
  },
]

export default function ContactForm() {

  const [topic, setTopic] = useState('Enquiry');
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userMessage, setUserMessage] = useState('');
  const [userExtras, setUserExtras] = useState('');
  const [userPhone, setUserPhone] = useState('');

  useEffect(() => {
    document.title = 'MutengaBamboo - Contact Us';
  })

  const sendContactMessage = () => {

    axios.get(siteEndpoint + 'sanctum/csrf-cookie')
    .then(res => {

      axios.post(siteEndpoint + 'api/contact',
      {
        topic: topic,
        name: userName,
        email: userEmail,
        message: userMessage,
        extras: userExtras,
        phone: userPhone

      }).then(res => {
        const respData = res.data
        if(respData.status === "success") {
          // openSnackbar(respData.message)
           // TODO: Snackbar here
        }
      })
    });
  }

  return (
    <>
      <PageHeader eyebrow="Get in touch" title="Contact Us">
        Do you have any question or suggestion? Say hello to Mutenga Bamboo
      </PageHeader>

      <Section className="pt-12 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          <div className="space-y-6 lg:col-span-3">
            <ul className="grid gap-4 sm:grid-cols-2">
              {contactDetails.map((detail) => (
                <li key={detail.label} className={`rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-200/70 ${detail.label === 'Email' ? 'sm:col-span-2' : ''}`}>
                  <IconTile className="h-10 w-10">
                    <ContactIcon d={detail.icon} />
                  </IconTile>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">{detail.label}</p>
                  {detail.href ? (
                    <a href={detail.href} className="mt-1 block break-words font-medium text-green-700 hover:text-green-800">
                      {detail.value}
                    </a>
                  ) : (
                    <p className="mt-1 font-medium text-gray-900">{detail.value}</p>
                  )}
                </li>
              ))}
            </ul>
            <div className="h-80 overflow-hidden rounded-2xl bg-gray-100 shadow-sm ring-1 ring-gray-200/70 lg:h-[26rem]">
              <iframe
                width="100%"
                height="100%"
                className="h-full w-full"
                title="map"
                loading="lazy"
                src="https://maps.google.com/maps?width=600&amp;height=400&amp;hl=en&amp;q=Nzvimbo Village, Mazowe&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
              ></iframe>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-xl shadow-green-900/5 ring-1 ring-gray-200/70 sm:p-8 lg:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">Feedback</h2>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="topic" className={labelClass}>Topic</label>
                <select id="topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={inputClass}>
                  <option value="enquiry">Enquiry</option>
                  <option value="suggestion">Suggestion</option>
                  <option value="query">Query</option>
                  <option value="greetings">Greetings</option>
                  <option value="issue">Issue</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="name" className={labelClass}>Name</label>
                <input type="text" id="name" name="name" autoComplete="name" value={userName} onChange={(e) => setUserName(e.target.value)} className={inputClass}/>
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>Email</label>
                <input type="email" id="email" name="email" autoComplete="email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} className={inputClass}/>
              </div>
              <div>
                <label htmlFor="message" className={labelClass}>Message</label>
                <textarea id="message" name="message" rows={5} value={userMessage} onChange={(e) => setUserMessage(e.target.value)} className={`${inputClass} resize-none`}></textarea>
              </div>
              <button
                type="button"
                onClick={sendContactMessage}
                className="w-full rounded-full bg-green-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-green-800"
              >
                Send Message
              </button>
              <p className="text-center text-xs text-gray-500">Terms and Conditions apply</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
