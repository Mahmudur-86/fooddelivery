import { TiThSmall } from "react-icons/ti";
import { GiChickenOven } from "react-icons/gi";
import { PiHamburgerFill } from "react-icons/pi";
import { FaPizzaSlice } from "react-icons/fa";
import { RiDrinks2Fill } from "react-icons/ri";
import { MdCoffeeMaker } from "react-icons/md";
import { BiSolidFoodMenu } from "react-icons/bi";
import { MdBreakfastDining } from "react-icons/md";
 const Categories =[
{
    id:1,
    name:"ALL",
    icon: <TiThSmall className="w-[60px] h-[60px] text-blue-500" /> 
},
{
    id:2,
    name:"Chicken",
   icon: <GiChickenOven className="w-[60px] h-[60px] text-blue-500" />
},
{
    id:3,
    name:"Burger",
    icon: <PiHamburgerFill className="w-[60px] h-[60px] text-blue-500" />
},
{
    id:4,
    name:"Pizza",
    icon: <FaPizzaSlice className="w-[60px] h-[60px] text-blue-500" />
},
{
    id:5,
    name:"Beverage",
    icon: <RiDrinks2Fill className="w-[60px] h-[60px] text-blue-500" />
},
{
    id:6,
    name:"Coffee",
    icon: <MdCoffeeMaker className="w-[60px] h-[60px] text-blue-500" />
}
// {
//     id:7,
//     name:"Breakfast",
//     icon: <MdBreakfastDining className="w-[60px] h-[60px] text-blue-500" />
// },
// {
//     id:8,
//     name:"Food Menu",
//     icon: <BiSolidFoodMenu className="w-[60px] h-[60px] text-blue-500" />
// }



]

export default Categories;