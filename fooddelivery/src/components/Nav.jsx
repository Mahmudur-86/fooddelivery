import React, { useContext, useEffect } from 'react'
import { IoFastFoodOutline } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { RiShoppingBag3Fill } from "react-icons/ri";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';



function Nav  ()  {

let {input, setInput,cate, setCate,showCart, setShowCart} = useContext(dataContext)

useEffect(() => {

 let newlist = food_items.filter((item)=>item.food_name.includes(input) || item.food_name.toLowerCase().includes(input))
 setCate(newlist)

},[input])

let items = useSelector(state=>state.cart)
console.log(items);

  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-8 '>
        <div className='w-[80px] h-[80px]  flex justify-center items-center rounded-md shadow-xl ' >
<IoFastFoodOutline className='w-[40px] h-[40px] text-blue-500 shadow-xl' />
        </div>
      <form className='w-[70%] h-[60px] bg-white flex items-center px-5 gap-5 rounded-md shadow-md md:w-[70%]' onSubmit={(e)=>e.preventDefault()}> 
<FaSearch  className='text-blue-500 w-[20px] h-[20px]' />
<input type="text" placeholder='Search Items... ' className='w-[100%] text-[16px] md:text-[20px] outline-none' onChange={(e)=>setInput(e.target.value)} value={input}   />
      </form>
      <div className='w-[80px] h-[80px]  flex justify-center items-center rounded-md shadow-xl relative cursor-pointer' onClick={()=>{
        setShowCart(true)
      }} >
<span className='absolute top-0 right-5 text-blue-500 font-semibold text-[18px]'>
    {items.length}
</span>
<RiShoppingBag3Fill className='w-[40px] h-[40px] text-blue-500 shadow-xl' />
        </div>
    </div>
  )
}

export default Nav
