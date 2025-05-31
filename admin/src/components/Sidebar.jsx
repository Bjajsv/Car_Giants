import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext';
import { UserContext } from '../context/UserContext';
import { FcInspection } from "react-icons/fc";
import { RiChatQuoteLine } from "react-icons/ri";
import { FaCar } from "react-icons/fa";
import { IoLogoModelS } from "react-icons/io";
import { FaUsers } from "react-icons/fa6";
const Sidebar = () => {

   const {aToken} = useContext(AdminContext);
   const {dToken} = useContext(UserContext);

  return (
   <div className='min-h-screen bg-white border-r'>

    {  
      
       aToken &&  <ul className='text-[#515151] mt-5'>

            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/admin-dashboard'}>
                <img src={assets.home_icon} alt="" />
                <p className='hidden md:block'>Dashboard</p>
            </NavLink>


            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/users-list'}>
                <img src={assets.people_icon} alt="" />
                <p className='hidden md:block'>Users </p>
            </NavLink>

             <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/clients'}>
               <FaUsers className='text-3xl' />
                <p className='hidden md:block'>Clients </p>
            </NavLink>

             <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/cars'}>
                <FaCar className='text-3xl'/>
                <p className='hidden md:block' >Vehicles</p>
            </NavLink>

             <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/quotations'}>
                <RiChatQuoteLine className='text-3xl' />
                <p className='hidden md:block'> Quotations</p>
            </NavLink>

            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/make-and-model'}>
                <IoLogoModelS className='text-3xl' />
                <p className='hidden md:block'>Make & Model</p>
            </NavLink>
        </ul>

    }
    
    {  
      
       dToken &&  <ul className='text-[#515151] mt-5'>

           


           

            
            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/inspections'}>
                <FcInspection className='text-3xl' />
                <p className='hidden md:block'>Inspections</p>
            </NavLink>

           
        </ul>

    }
      


    </div>
  )
}

export default Sidebar
