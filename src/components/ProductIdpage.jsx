import React from 'react'
import { projectsData } from '../assets/assets'
import { useParams } from 'react-router-dom'
import Navbar from './Navbar'


const ProductIdpage = () => {

  let {id} = useParams();
  
  let result = projectsData.find(project => project.id === parseInt(id));

  return (
    <div >
    {result.id}
    {result.title}
    {result.price}
   
   
    </div>
  )
}

export default ProductIdpage