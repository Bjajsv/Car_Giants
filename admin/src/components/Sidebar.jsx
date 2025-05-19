import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext';
import { UserContext } from '../context/UserContext';
import { FcInspection } from "react-icons/fc";
import { RiChatQuoteLine } from "react-icons/ri";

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

            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/add-user'}>
                <img src={assets.add_icon} alt="" />
                <p className='hidden md:block'>Add User</p>
            </NavLink>

            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/users-list'}>
                <img src={assets.people_icon} alt="" />
                <p className='hidden md:block'>Users List</p>
            </NavLink>
        </ul>

    }
    
    {  
      
       dToken &&  <ul className='text-[#515151] mt-5'>

            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/user-dashboard'}>
                <img src={assets.home_icon} alt="" />
                <p  className='hidden md:block'>Dashboard</p>
            </NavLink>

            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/clients'}>
                <img src={assets.people_icon} alt="" />
                <p className='hidden md:block'>Clients </p>
            </NavLink>


            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/add-car'}>
                <img src={assets.add_icon} alt="" />
                <p className='hidden md:block' >Cars</p>
            </NavLink>

            
            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/do-inspection'}>
                <FcInspection className='text-3xl' />
                <p className='hidden md:block'>Inspections</p>
            </NavLink>

            <NavLink className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to={'/quotations'}>
                <RiChatQuoteLine className='text-3xl' />
                <p className='hidden md:block'> Quotations</p>
            </NavLink>
        </ul>

    }
      


    </div>
  )
}

export default Sidebar
