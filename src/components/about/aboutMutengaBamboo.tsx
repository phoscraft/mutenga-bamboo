import { Divider, Text, Title } from '@mantine/core'
import React from 'react'
import CustomPageTitle from '../general/CustomPageTitle'


export default function AboutMutengaBamboo() {
    return (
        <div className="bg-gray-50">
            <div className=" px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
  <div className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
  

    <CustomPageTitle title={"About Us"} />
    <p className="text-base text-gray-700 md:text-lg">
    We promote rural industrialization, We are environment conscious and Bamboo can save the planet
    </p>
  </div>
  <div className="grid max-w-screen-lg gap-8 lg:grid-cols-2 sm:mx-auto">
    <div className="flex flex-col justify-center">
      <div className="flex">
        <div className="mr-4">
          <div className="flex items-center justify-center w-10 h-10 mb-3 rounded-full bg-indigo-50">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
          </div>
        </div>
        <div>
          <Title order={4}>
            We promote rural industrialization
          </Title>
          <Text>
          Mutenga Bamboo is a Zimbabwean private limited company based at Nzvimbo Growth Point
in Chiweshe involved in bamboo and its products. The company is strategically located in
rural Zimbabwe for the promotion of rural industrialisation.
          </Text>
          <Divider className="my-6"/>
        </div>
      </div>
      <div className="flex">
        <div className="mr-4">
          <div className="flex items-center justify-center w-10 h-10 mb-3 rounded-full bg-indigo-50">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </div>
        </div>
        <div>
        <Title order={4}>We are environment conscious</Title>
          <Text>
          We are an environment
conscious company as such we chose Bamboo for it is the best plant to mitigate the effects of
climate change. It is a sustainable plant that grows in a short space of time. It regenerates
every year producing many shoots around it for decades.
          </Text>
          <Divider className="my-6"/>
        </div>
      </div>
      <div className="flex">
        <div className="mr-4">
          <div className="flex items-center justify-center w-10 h-10 mb-3 rounded-full bg-indigo-50">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
        </div>
        <div>
        <Title order={4}>Bamboo can save the planet</Title>
          <Text>
          It is environmentally friendly as it
produces 35% more oxygen than many trees and is a good carbon sink as its sequestration
properties are excellent. Bamboo species range to over 1500 and bamboo has over 19 000
uses and Mutenga Bamboo will explore ways to add value to this magic plant.
          </Text>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-5">
      <img className="object-cover w-full h-56 col-span-2 rounded-sm shadow-lg" src="https://images.pexels.com/photos/221012/pexels-photo-221012.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="" />
      <img className="object-cover w-full h-48 rounded-sm shadow-lg" src="https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" alt="" />
      <img className="object-cover w-full h-48 rounded-sm shadow-lg" src="https://images.pexels.com/photos/87651/earth-blue-planet-globe-planet-87651.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="" />
    </div>
  </div>
</div>
        </div>
    )
}
