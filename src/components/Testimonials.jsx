import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import {motion} from "framer-motion"

const Testimonials = () => {
  return (
    <motion.div
    initial={{opacity:0,x:100}}
    transition={{duration:1}}
    whileInView={{opacity:1,x:0}}
    viewport={{once:true}}

    
    id='Testimonials' className='container mx-auto  px-6 md:px-20 lg:px-32 w-full overflow-hidden'>
        <h2 className='text-2xl sm:text-4xl font-semibold mb-2 text-center'>Customer <span className='underline underline-offset-4 decoration-1 unde font-light'>Testimonials</span> </h2>
        <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>Real stories From Those Who Found Home with us</p>

      <div className='flex flex-wrap justify-center gap-8'>

        {testimonialsData.map((testimonial,index)=>(
          <div key={index} className='max-w-[340px] border-transparent shadow-lg rounded px-8 py-12 text-center md:mx-2'>
          <img className='h-20 w-20 rounded-full mx-auto mb-4' src={testimonial.image} alt={testimonial.alt} />

          <h2 className='text-xl font-medium text-gray-700'>{testimonial.name}</h2>
          <p className='text-gray-500 mb-4 text-sm'>{testimonial.title}</p>

          <div className='flex justify-center gap-1 text-red-500 mb-4'>
            {Array.from({length:testimonial.rating},(item,index)=>(
            <img key={index} src={assets.star_icon} alt="" />
            ))}
          </div>

          <p className='text-gray-600'>{testimonial.text}</p>

          </div>
        ))}

      </div>

    </motion.div>
  )
}

export default Testimonials