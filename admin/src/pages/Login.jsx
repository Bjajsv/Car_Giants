import React from 'react'
import { useState } from 'react';

const Login = () => {

    const [state, setState] = useState('Admin');

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

  return (
     <form className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5] text-sm shadow-lg'>
        <p className='text-2xl font-semibold m-auto'><span className='text-red-600'>{state}</span> Login</p>
        <div className='w-full'>
            <p>Email</p>
            <input onChange={(e)=>setEmail(e.target.value)} value={email} className='border border-[#DADADA] rounded w-full p-2 mt-1'  type="email"  required/>
        </div>
        <div className='w-full'>
            <p>Password</p>
            <input onChange={(e)=>setPassword(e.target.value)} value={password} className='border border-[#DADADA] rounded w-full p-2 mt-1' type="password"  required/>
        </div>
        <button type='submit'  className='bg-red-600 text-white w-full py-2 rounded-md text-base'>Login</button>
        {
            state === 'Admin'
            ? <p>User Login? <span className='text-red-600 underline cursor-pointer' onClick={()=>setState('User')}>Click here</span></p>
            : <p>Admin Login? <span className='text-red-600 underline cursor-pointer' onClick={()=>setState('Admin')}>Click here</span></p>
        }
      </div>
    </form>
  )
}

export default Login
