import React from 'react'

const Navbar = () => {
    return (
        <div>
            <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
                <div className='flex items-center gap-2 text-xs'>
                    <img className='w-[200px] h-auto cursor-pointer ' src='/alpha-logo.svg' alt="alphacargiants-logo" />
                    <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600'>Admin</p>
                </div>
                <button  className='bg-red-600 text-white text-sm px-10 py-2 rounded-full cursor-pointer'>Logout</button>
            </div>

        </div>
    )
}

export default Navbar
