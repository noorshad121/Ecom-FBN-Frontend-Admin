 import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { backendUrl } from '../App.jsx';
import { toast } from 'react-toastify';
import { currency } from '../App.jsx';

const List = ({token}) => {

  const [list, setList] = useState([]);
  const fetchList = async()=> {
   try {
    const responce = await axios.get(`${backendUrl}/api/product/list`);
    if(responce.data.success) {
      setList(responce.data.products);
    } else {
      toast.error(responce.data.message)
    }
   } catch(error) {
    console.log(error);
    toast.error(error.message)
   }
  }

  const handleRemove = async(id)=> {
    try {
        
      const responce = await axios.post(`${backendUrl}/api/product/remove`, {id},{headers : {token}}) 
      if(responce.data.success) {
        toast.success(responce.data.message);
        fetchList();
      } else {
        toast.error(responce.data.message)
      }
       
    } catch(error){
      console.log(error)
      toast.error(error.message);
    }
  }

  useEffect(()=> {
    fetchList();
  },[])
  return (
    <>
  <p className="mb-4 text-lg font-semibold">All Products List</p>

  <div className="space-y-4">

    {/* ---------- Desktop Table Header ---------- */}
    <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] px-4 py-3 bg-gray-100 rounded-md font-semibold text-sm">
      <span>Image</span>
      <span>Name</span>
      <span>Category</span>
      <span>Price</span>
      <span className="text-center">Action</span>
    </div>

    {/* ---------- Product Items ---------- */}
    {list.map((item) => (
      <div
        key={item._id}
        className="
          bg-white rounded-lg shadow-sm p-4
          flex flex-col gap-3
          md:grid md:grid-cols-[1fr_3fr_1fr_1fr_1fr] md:items-center md:rounded-none md:shadow-none
        "
      >
        {/* Image */}
        <div className="flex items-center  gap-3 md:block">
          <img
            src={item.image?.[0]}
            alt={item.name}
            loading="lazy"
            className=" h-screen/2 w-screen sm:w-18 sm:h-18 rounded-md object-cover border"
          />
          <p className="md:hidden hidden font-semibold text-gray-900">
            {item.name}
          </p>
        </div>

        {/* Name (desktop only) */}
        <p className="hidden md:block font-medium">{item.name}</p>

        {/* Category */}
        <div className="flex justify-between md:block">
          <span className="text-gray-400 text-sm md:hidden">Category</span>
          <span className="text-gray-600">{item.category}</span>
        </div>

        {/* Price */}
        <div className="flex justify-between md:block">
          <span className="text-gray-400 text-sm md:hidden">Price</span>
          <span className="font-semibold text-gray-800">
            {currency}{item.price.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Action */}
        <button
          onClick={() => handleRemove(item._id)}
          className="
            text-red-600 font-semibold
            text-left md:text-center
            hover:text-red-800
          "
        >
          Remove
        </button>
      </div>
    ))}
  </div>
</>

  )
}

export default List;