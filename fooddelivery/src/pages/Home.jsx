import React, { useState } from 'react'
import Nav from '../components/Nav'
import Categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import { useContext } from 'react'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";

function Home ()  {

let {cate,setCate,input, showCart, setShowCart} = useContext(dataContext)

function filter(category){
if(category === "ALL"){
    setCate(food_items)
}else{
 let newList = food_items.filter((item)=> item.food_category === category)
 setCate(newList)
}

}

  return (
    <div className='bg-slate-300 w-full min-h-screen'>
      
   <Nav/>

{!input ? 
  <div className='flex flex-wrap justify-center items-center gap-6 w-[100%]'>
    {Categories.map((item)=>{
    return <div className='w-[140px] h-[150px] bg-blue-300 flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-cyan-500 cursor-pointer transition-all duration-50 ' onClick={()=>filter(item.name)} >
         {item.icon}
        {item.name}
         </div>

    })}

   </div>:null}

 

<div className={' flex flex-wrap justify-center p-5 items-center gap-5 w-full pt-8 pb-8'}>
   {cate.map((item)=>(
    <Card name={item.food_name} image={item.food_image}  price={item.food_price}  />
   ))}

    </div>
    <div className={`w-[40vw] h-[100%] fixed top-0 right-0
    bg-white shadow-xl p-6 transition-all duration-500 ${showCart? "translate-x-0": "translate-x-full"}  `}>
      <header className='w-[100%]  flex justify-between items-center bg-blue-500 text-white text-[24px] font-semibold'>
<span className='text-green-900 text-[18px] font-semibold '>Order Items</span>
<RxCross2 className='w-[30px] h-[30px] text-green-500 text-[18px] font-semibold cursor-pointer hover:text-gray-900' onClick={()=>setShowCart(false)} />


      </header>
    </div>
    </div>
  )
}

export default Home
