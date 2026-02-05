import React from 'react'
import { assets } from '../assets/assets'
import { motion } from "motion/react"

const Description = () => {
  return (
    <motion.div
      initial={{opacity: 0.2, y:100}}
      transition={{duration : 1}}
      whileInView={{opacity: 1, y:0}}
      viewport={{once: true}}
    className='flex flex-col items-center justify-center my-24 p-6 md:px-28'>
      <h1 className='text-3xl sm:text-4xl font-semibold mb-4'>Create AI Images</h1>
      <p className='text-gray-600 mb-8'>turn your Images into visuals</p>

      <div className='flex flex-col lg:flex-row items-center justify-center gap-5 md:gap-20'>
        <img src={assets.sample_img_1} alt="" className='w-80 xl:w-96 rounded-lg' />
        <div>
            <h2 className='text-3xl front-medium max-w-lg mb-4'>Introducing the AI-Powered Text To Image Generator</h2>
            <p className='text-gray-600 mt-4'>Experience the future of creativity with our AI-powered Text to Image Generator. Transform your ideas into stunning visuals in seconds. Whether you're a designer, marketer, or content creator, our tool makes it easy to bring your concepts to life. Simply enter your text prompt, and watch as our advanced AI technology generates high-quality images tailored to your specifications. Say goodbye to creative blocks and hello to endless possibilities with our intuitive and efficient image generation tool.</p>
           
        </div>
      </div>

    </motion.div>
  )
}

export default Description
