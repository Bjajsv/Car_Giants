import React from 'react'

const TopNavbar = () => {
  return (
    <div className='flex justify-between  p-2 bg-white shadow-[0_2px_5px_rgba(0,0,0,0.1)] z-10 fixed top-0 w-full text-center'>
        <img className='w-[200px] h-auto' src="/alpha-logo.svg" alt="logo" />
        <div className=' mr-[32px]'>
            <p>Jamhuri Crescent</p>
            <p>Ngong Rd <br />
            Nairobi, Kenya</p>
            <p>(254) 711 229 429</p>
        </div>
     </div>
  )
}

export default TopNavbar
