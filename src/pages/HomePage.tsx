import About from '@/components/viewOfHomePage/About'
import Contact from '@/components/viewOfHomePage/Contact'
import EndToEndProcess from '@/components/viewOfHomePage/EndToEndProcess'
import Hero from '@/components/viewOfHomePage/Hero'
import IndustryFocus from '@/components/viewOfHomePage/Industry/IndustryFocus'
import Methodology from '@/components/viewOfHomePage/Methodology'
import Solutions from '@/components/viewOfHomePage/solutions/Solutions'
import React from 'react'

function HomePage() {
  return (
    <div>
       <Hero/>
       <About/>
       <Solutions />
       <IndustryFocus />
       <Methodology />
       <EndToEndProcess />
       <Contact />
    </div>
  )
}

export default HomePage