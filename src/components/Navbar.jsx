import React, { useState } from 'react'
import { assets } from "../assets/assets"

const Navbar = () => {

    let [navMenu,setNavMenu] = useState(false); 
    return (
        <div className='absolute top-0 left-0 w-full z-10'>

            <div className='container mx-auto flex justify-between items-center px-6 py-4 lg:px-29 bg-transparent'>
                <img src={assets.logo} alt="" />
                <ul className='hidden lg:flex gap-7 text-white'>
                    <a href="#Header" className='cursor-pointer hover:text-gray-400'>Home</a>
                    <a href="#About" className='cursor-pointer hover:text-gray-400'>About</a>
                    <a href="#Projects" className='cursor-pointer hover:text-gray-400'>Projects</a>
                    <a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
                </ul>

                <button className='hidden lg:block bg-white px-8 py-2 rounded-full'>Sign Up</button>

                <img className='w-7 lg:hidden' onClick={()=>setNavMenu(!navMenu)} src={assets.menu_icon} alt="" />

            </div>

            {/* ------mobile--nav---menu------- */}

            <div className={`lg:hidden bg-white max-h-screen px-5 py-5 ${navMenu ? 'block' : 'hidden'} transition-transform ease-in-out delay-50 duration-300`}>

                <ul className='lg:hidden flex flex-col gap-2 bg-white '>
                    <a onClick={()=>setNavMenu(false)} href="#Header" className='font-medium cursor-pointer mt-5 py-2 px-4 hover:bg-gray-200 rounded-lg'>Home</a>
                    <a onClick={()=>setNavMenu(false)} href="#About" className='font-medium cursor-pointer mt-5  py-2 px-4 hover:bg-gray-200 rounded-lg'>About</a>
                    <a onClick={()=>setNavMenu(false)} href="#Projects" className='font-medium cursor-pointer mt-5 py-2 px-4 hover:bg-gray-200 rounded-lg'>Projects</a>
                    <a onClick={()=>setNavMenu(false)} href="#Testimonials" className='font-medium cursor-pointer mt-5 py-2 px-4 hover:bg-gray-200 rounded-lg'>Testimonials</a>
                </ul>

                <hr className='border-gray-400 mt-5 py-2 px-5'/>
                <button onClick={()=>setNavMenu(false)} className='font-medium py-2 px-4 cursor-pointer hover:bg-gray-200 w-full text-left rounded-xl'>Sign Up</button>

            </div>

        </div>
    )
}

export default Navbar