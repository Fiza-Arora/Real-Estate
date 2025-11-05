import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  let [email,setEmail] = useState("")
  function setValue(event){
   const value = event.target.value;
   setEmail(value)
  }

  function handleFormSubmit(event){
    event.preventDefault();
    console.log(email);
    setEmail("");
  }
  return (
    <div id='Footer' className='pt-10 px-4 md:px-10 lg:px-18 bg-gray-900 w-full overflow-hidden'>

     <div className='flex flex-col md:flex-row mx-auto justify-between items-start'>
        <div className='w-full md:w-1/3 mb-8 md:mb-0'>
            <img src={assets.logo_dark} alt="" />
            <p className='mt-4 text-gray-400'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumenda voluptatibus optio delectus accusantium atque eum, vel sunt perferendis quo repellendus non tempore amet blanditiis modi maiores eaque, molestias incidunt distinctio!</p>
        </div>

        <div className='w-full md:w-1/5 mb-8 md:mb-4'>
            <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
            <ul className='flex flex-col gap-2 text-gray-400'>
                <a className='hover:text-white' href="#Header">Home</a>
                <a className='hover:text-white' href="#About">About Us</a>
                <a className='hover:text-white' href="#Contact">Contact Us</a>
                <a className='hover:text-white' href="#">Privacy Policy</a>
            </ul>
        </div>

        <div className='w-full md:w-1/3'>
         <h3 className='text-white text-lg font-bold mb-4'>Subscribe to our newsletter</h3>
         <p className='text-gray-400 mb-4 max-w-80'>The latest news, articles, and resources, sent to you inbox weekly.</p>

         <div className='flex gap-2 md:flex-col lg:flex-row'>
            <form onSubmit={handleFormSubmit}>
            <input className='p-2 rounded bg-gray-800 text-gray-400 border border-gray-700 focus:outline-none w-full md:w-auto' type="email" value={email} onChange={setValue} placeholder='Enter Your Email' />
            <button className='mt-3 xl:mt-0 py-2 px-4 rounded bg-blue-500 hover:bg-blue-600 text-white' type='submit'>Subscribe</button>
            </form>
         </div>

        </div>

     </div>

     <div className='text-center border-t border-gray-700 py-4 mt-6 text-gray-500'>
        Copyright @2025 Estate. All Rights Reserved.
     </div>

    </div>
  )
}

export default Footer