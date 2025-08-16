import React from 'react'


// import burger from '../assets/burger.jpg'
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/cartSlice';
function Card  ({name,image,id,price})  {

 let dispatch=useDispatch()

  return (
    <div className='w-[300px] h-[400px] bg-white  p-4 rounded-lg  flex flex-col gap-3  shadow-lg hover:border-2 border-green-500' >
      <div className='w-[100%] h-[60%] overflow-hidden'>
<img src={image} alt="Burger" className='object-cover w-full h-full rounded-lg' />
      </div>
      <div className='text-2xl font-semibold'>
{name}
      </div>
      <div>
<div className='text-lg font-medium text-indigo-600'>Bdt {price}tk</div>

      </div>
      <button className='bg-blue-500 text-white py-2 rounded-md hover:bg-orange-600 transition-all duration-200' onClick={()=>dispatch(addItem({id:id, name:name, price:price, image:image, qty:1}))} >Add to dish</button>
      
    </div>
  )
}

export default Card
