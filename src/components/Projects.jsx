import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'
import {motion} from "framer-motion"

const Projects = () => {

  const [currentIndex,setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToshow] = useState(1);

   useEffect(()=>{

    const updateCardsToshow = ()=>{
      if(window.innerWidth>=1024){
        setCardsToshow(projectsData.length)
      }
       else{
        setCardsToshow(1)
      }
    };

    updateCardsToshow();

    window.addEventListener("resize",updateCardsToshow);

    return()=>{
      window.removeEventListener("resize",updateCardsToshow);
    }
    
  },[])

  function nextProject(){
    setCurrentIndex((prevIndex)=>(prevIndex + 1) % projectsData.length)
  };

  function previousProject(){
    setCurrentIndex((prevIndex)=> prevIndex === 0? projectsData.length - 1 : prevIndex - 1)
  };

 

  return (
    <motion.div
    initial={{opacity:0,x:-200}}
    transition={{duration:1}}
    whileInView={{opacity:1,x:0}}
    viewport={{once:true}}
    
    id='Projects' className='container mx-auto py-4 pt-10 px-6 md:px-10 lg:px-32 my-20 w-full overflow-hidden '>
    <h2 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Projects <span className='underline underline-offset-4 decoration-1 under font-light'>completed</span> </h2>
    <p className='text-gray-500 max-w-80 text-center mb-8 mx-auto'>Crafting Spaces, Building Legacies-Explore Our Portfolio</p>

   {/* slider buttons */}

    <div className='flex justify-end items-center mb-8'>
      <button className='p-3 bg-gray-200 rounded mr-2' onClick={previousProject}>
        <img src={assets.left_arrow} alt="previous" aria-label='Previous Project' />
      </button>

      <button className='p-3 bg-gray-200 rounded mr-2' onClick={nextProject}>
        <img src={assets.right_arrow} alt="Next" aria-label='Next Project' />
      </button>
    </div>

    {/* project slider container */}

    <div className='overflow-hidden'>
      <div className='flex gap-8 transform-transform duration-1000 delay-200 ease-in-out' style={{transform:`translateX(-${(currentIndex * 100)/ cardsToShow}%)`}}>
        {projectsData.map((project,index)=>(
          <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
            <img src={project.image} alt={project.title} className='h-auto w-full lg:mb-0 -mb-6 sm:mb-22' />

            <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
              <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
              <h2 className='text-xl font-semibold text-gray-800'>{project.title}</h2>

              <p className='text-gray-500 text-sm'>{project.price} <span>|</span> {project.location}</p>

              </div>

            </div>

          </div>
        ))}
      </div>
    </div>

    </motion.div>
  )
}

export default Projects