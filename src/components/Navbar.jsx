import React from 'react'
import {assets} from "../assets/assets.js"

const Navbar = ({setToken}) => {
  return (
    <div className='flex justify-between items-center py-2 px-[4%]'>
     <h1 className="text-center">
  <span className="block text-2xl font-extrabold uppercase tracking-widest text-black">
    <span className="text-red-500">FBN</span>{" "}
  <span className="text-blue-500">CLOTHES</span>
  </span>
  <span className="block text-xl font-semibold uppercase tracking-wider text-gray-600 ">
    ADMIN
  </span>
</h1>

      <button onClick={()=> setToken("")} className='bg-gray-600 text-white px-5 py-2 sm:py-2  text-sm sm:text-sm rounded-full'>Logout</button>
    </div>
  )
}

export default Navbar
