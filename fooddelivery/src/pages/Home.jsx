import React  from 'react'
import Nav from '../components/Nav'
import Categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import { useContext } from 'react'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'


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

let items = useSelector(state=>state.cart)

let subtotal = items.reduce((total, item)=> total + item.qty* item.price, 0)

let deliveryFee = 20;
let taxes = subtotal*0.5/100;
let total = Math.floor(subtotal + deliveryFee + taxes);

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

    {/* at card2 translation */}
    <div className={`w-full  md:w-[40vw] h-[100%] fixed top-0 right-0
    bg-white shadow-xl p-6 transition-all duration-500  ${showCart? "translate-x-0": "translate-x-full"}  `}>
      <header className='w-[100%]  flex justify-between items-center  text-white text-[24px] font-semibold'>
<span className='text-green-900 text-[18px] font-semibold '>Order Items</span>
<RxCross2 className='w-[30px] h-[30px] text-green-500 text-[18px] font-semibold cursor-pointer hover:text-gray-900' onClick={()=>setShowCart(false)} />


      </header>
      {/* <Card2/> */}
<div className='w-full mt-9 flex flex-col gap-8 ' >

{items.map((item) => (
  <Card2 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty} />
))}


</div>
<div className='w-full border-t-2 border-b-2 border-gray-800 mt-7 flex flex-col gap-4 p-8 '>

<div className='w-full flex justify-between items-center text-gray-700 font-semibold'>
  <span className=' text-lg text-gray-700 font-semibold'>Subtotal</span>
  <span className=' text-lg text-green-700 font-semibold '>Bdt {subtotal}</span>
</div>
<div className='w-full flex justify-between items-center text-gray-700 font-semibold'>
  <span className=' text-lg text-gray-700 font-semibold'>Delivery Fee</span>
  <span className='  text-green-700 font-semibold text-lg'>Bdt {deliveryFee}</span>
</div>
<div className='w-full flex justify-between items-center text-gray-700 font-semibold'>
  <span className=' text-lg text-gray-700 font-semibold'>Taxes</span>
  <span className=' text-lg text-green-700 font-semibold'>Bdt {taxes}</span>
</div>
</div>
<div>
  <div className='w-full flex justify-between items-center text-gray-700 font-semibold p-9'>
  <span className=' text-lg text-gray-700 font-semibold  '>Total</span>
  <span className=' text-lg text-green-700 font-semibold'>Bdt {total}</span>
</div>
</div>
<button className=' w-[80%] p-3   bg-blue-500 text-white py-2 rounded-md hover:bg-orange-600 transition-all duration-200  '>Place Order</button>
    </div>
    </div>
  )
}

export default Home
