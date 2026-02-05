import React from 'react'
import Header from '../components/Hearder.jsx'
import Steps from '../components/Steps.jsx'
import Description from '../components/Description.jsx'
import Testimonial from '../components/Testimonial.jsx'
import Generatebtn from '../components/Generatebtn.jsx'

const Home = () => {
  return (
    <div>
      <Header />
      <Steps/>
      <Description/>
      <Testimonial/>
      <Generatebtn/>
    </div>
  )
}

export default Home

