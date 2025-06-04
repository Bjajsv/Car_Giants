import { useContext, useState } from 'react'
import { AdminContext } from '../context/AdminContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { UserContext } from '../context/UserContext';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [state, setState] = useState('Admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showResetForm, setShowResetForm] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const { setAToken, backendUrl } = useContext(AdminContext);
  const { setDToken } = useContext(UserContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (state === 'Admin') {
        const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password });
        if (data.success) {
          localStorage.setItem('aToken', data.token);
          setAToken(data.token);
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/user/login', { email, password });
        if (data.success) {
          localStorage.setItem('dToken', data.token);
          setDToken(data.token);
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Login failed.");
    }
  };

  const onResetPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(backendUrl + '/api/admin/request-password-reset', { email: resetEmail });
      if (data.success) {
        toast.success("Password reset link sent to email.");
        setShowResetForm(false);
      } else {
        toast.error(data.message || "Failed to send reset link.");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong.");
    }
  };

  // ===== Reset Form =====
  if (showResetForm && state === 'Admin') {
    return (
      <form onSubmit={onResetPassword} className='min-h-[80vh] flex items-center'>
        <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5] text-sm shadow-lg'>
          <p className='text-2xl font-semibold m-auto'>Reset Admin Password</p>
          <div className='w-full'>
            <p>Email</p>
            <input
              onChange={(e) => setResetEmail(e.target.value)}
              value={resetEmail}
              className='border border-[#DADADA] rounded w-full p-2 mt-1'
              type="email"
              required
            />
          </div>
          <button type='submit' className='bg-blue-600 text-white w-full py-2 rounded-md text-base'>Send Reset Link</button>
          <p className='text-sm mt-1'>Back to login? <span className="text-red-600 underline cursor-pointer" onClick={() => setShowResetForm(false)}>Click here</span></p>
        </div>
      </form>
    );
  }

  // ===== Login Form =====
  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5] text-sm shadow-lg'>
        <p className='text-2xl font-semibold m-auto'><span className='text-red-600'>{state}</span> Login</p>

        <div className='w-full'>
          <p>Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className='border border-[#DADADA] rounded w-full p-2 mt-1'
            type="email"
            required
          />
        </div>

        <div className='w-full relative'>
          <p>Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className='border border-[#DADADA] rounded w-full p-2 mt-1 pr-10'
            type={showPassword ? "text" : "password"}
            required
          />
          <span
            className='absolute right-3 top-[32px] cursor-pointer text-gray-600'
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash size={24} /> : <FaEye  size={24}/> }
          </span>
        </div>

        <button type='submit' className='bg-red-600 text-white w-full py-2 rounded-md text-base'>Login</button>

        {state === 'Admin' ? (
          <>
            <p>User Login? <span className='text-red-600 underline cursor-pointer' onClick={() => setState('User')}>Click here</span></p>
            <p className="text-sm mt-1">Forgot password? <span className="text-blue-600 underline cursor-pointer" onClick={() => setShowResetForm(true)}>Reset</span></p>
          </>
        ) : (
          <p>Admin Login? <span className='text-red-600 underline cursor-pointer' onClick={() => setState('Admin')}>Click here</span></p>
        )}
      </div>
    </form>
  );
};

export default Login;
