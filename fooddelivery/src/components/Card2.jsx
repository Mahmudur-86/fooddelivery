import React from 'react'
import burger from '../assets/burger.jpg'
import { RiDeleteBin6Fill } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { removeItem } from '../redux/cartSlice';
function Card2({name,price,image,id,qty}) {
  let dispatch = useDispatch()
  return (
    <div className='w-full h-[120px] p-2 shadow-lg flex justify-between '>
      <div className='w-[60%] h-full  flex  gap-5'>
        <div className='w-[60%] h-full overflow-hidden rounded-lg '>
          <img src={image} alt=""  className='object-cover '/>
        </div>
        <div className='w-[40%] h-full flex flex-col gap-3'>
          <div className='text-lg text-cyan-500 font-semibold'>{name}</div>
          <div className='w-[110px] h-[50px] bg-slate-600 flex rounded-lg overflow-hidden shadow-lg font-semibold border-2 border-green-700'>
<button className='w-[30%] h-full bg-white flex justify-center items-center text-green-700 hover:bg-gray-700'>-</button>
<span className='w-[40%] h-full bg-slate-600 flex justify-center items-center text-green-500 hover:bg-gray-700'>{qty}</span>
<button className='w-[30%] h-full bg-white flex justify-center items-center text-green-700 hover:bg-gray-700'>+</button>
          </div>
        </div>
      </div>
      <div className='flex flex-col justify-start items-end gap-6'>
<span className='text-xl text-green-700 font-semibold '>Bdt {price} tk </span>
<RiDeleteBin6Fill className='w-[30px] h-[30px] text-green-500 cursor-pointer' onClick={()=>dispatch(removeItem(id))} />
      </div>
    </div>
  )
}

export default Card2
