import React from 'react'
import Navbar from './Navbar'
import {motion} from "framer-motion"

const Header = () => {
  return (
    <div id='Header' className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden' style={{backgroundImage : "url('/header_img.png')"}}>
    
    <Navbar/>

    <motion.div
    initial={{opacity:0,y:100}}
    transition={{duration:1.5}}
    whileInView={{opacity:1,y:0}}
    viewport={{once:true}}
    
    className='container text-center mx-auto px-6 py-4 md:px-20 lg:px-32 text-white'>
     <h2 className='text-5xl leading-snug sm:text-6xl lg:text-[82px] inline-block max-w-3xl font-semibold pt-20'>Explore homes that fit your dreams</h2>

      <div className='space-x-6 mt-20'>
        <a className='border border-white hover:border-gray-400 px-8 py-3 rounded' href="#Projects">Projects</a>
        <a className='bg-blue-500 border-transparent hover:bg-blue-600 px-8 py-3 rounded' href="#Contact">Contact Us</a>
      </div>

    </motion.div>

    </div>
  )
}

export default Header