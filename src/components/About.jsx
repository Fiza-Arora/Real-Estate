import React from 'react'
import { assets } from '../assets/assets'
import {motion} from "framer-motion"

const About = () => {
  return (
    <motion.div
    initial={{opacity:0,x:200}}
    transition={{duration:1}}
    whileInView={{opacity:1,x:0}}
    viewport={{once:true}}
    
    id='About' className='flex flex-col items-center justify-center container mx-auto px-10 lg:px-20 w-full overflow-hidden mt-15 mb-10'>
        <h2 className='text-2xl sm:text-4xl font-bold mb-2'>About <span className='underline underline-offset-4 decoration-1 under font-light'>Our Brand</span></h2>
        <p className='text-gray-500 max-w-80 text-center mb-8'>Passionate About Properties,Dedicated to Your Vision</p>

        <div className='flex flex-col items-center lg:justify-between  lg:flex-row lg:gap-30 mt-7'>

            <img src={assets.brand_img} alt="" className='hidden lg:flex max-w-lg rounded-xl'/>

            <div className='lg:hidden grid grid-cols-2 gap-4  md:gap-5 w-full'>
                <div>
             <img src={assets.about_image1} alt="" className='w-full rounded-xl max-w-5xl lg:w-70'/>
             </div>

             <div>
             <img src={assets.about_image2} className='w-full rounded-xl max-w-5xl lg:w-70' alt="" />
             </div>

             <div>
             <img src={assets.about_image3} alt="" className='w-full rounded-xl max-w-5xl lg:w-70' />
             </div>

             <div>
             <img src={assets.about_image4} alt="" className='w-full rounded-xl max-w-5xl lg:w-70'/>
             </div>
            </div>
      
            <div className='flex flex-col items-center justify-center mt-12 lg:mt-0 text-gray-600'>
                <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
                  <div>
                    <p className='text-4xl font-medium text-gray-800'>10+</p>
                    <p>Years of Experience</p>
                  </div>

                  <div>
                    <p className='text-4xl font-medium text-gray-800'>12+</p>
                    <p>Projects Completed</p>
                  </div>

                  <div>
                    <p className='text-4xl font-medium text-gray-800'>20+</p>
                    <p>Mn. Sq. Ft. Delivered</p>
                  </div>

                  <div>
                    <p className='text-4xl font-medium text-gray-800'>25+</p>
                    <p>Ongoing Projects</p>
                  </div>

                </div>

                <p className='font-medium text-md sm:text-lg mt-8'>Designed to redefine urban living, this development blends modern architecture with timeless comfort. Every space is thoughtfully crafted to offer a perfect balance between luxury and practicality, creating an environment where you can truly thrive.</p>
                <button className='mt-10 bg-blue-500 border-transparent hover:bg-blue-600 px-8 py-3 rounded text-black text-md'>Learn More</button>

            </div>
        </div>

    </motion.div>
  )
}

export default About