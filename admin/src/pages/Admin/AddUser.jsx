import React from 'react'
import { useState, useContext } from 'react'
import { AdminContext } from '../../context/AdminContext';
import axios from 'axios';
import { toast } from 'react-toastify';


const AddUser = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const { aToken, backendUrl } = useContext(AdminContext);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {

      const { data } = await axios.post(backendUrl + '/api/admin/add-user', formData, { headers: { aToken } });
      if (data.success) {
        toast.success(data.message)
        setFormData({
          name: '',
          email: '',
          password: '',
        })
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message);
      console.log(error);
    }
  };

  const [showPassword, setShowPassword] = useState(false);





  return (

    <div className="bg-white px-8 py-8 border rounded w-full max-w-2xl mx-auto m-5 ">
      <h2 className="text-2xl font-bold text-center text-gray-800">Add New User</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Field */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full p-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.name ? 'border-red-500 ring-red-200' : 'border-gray-300 focus:ring-blue-200'
              }`}
          />
          {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
        </div>

        {/* Email Field */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full p-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.email ? 'border-red-500 ring-red-200' : 'border-gray-300 focus:ring-blue-200'
              }`}
          />
          {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
        </div>

        {/* Password Field */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`w-full pr-2 p-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.password ? 'border-red-500 ring-red-200' : 'border-gray-300 focus:ring-blue-200'
              }`}
          />
          <button type='button' onClick={() => setShowPassword(!showPassword)} className='absolute inset-y-0 right-2 flex items-center text-sm text-blue-600 hover:text-blue-800'>{showPassword ? 'Hide' : 'Show'}</button>
          {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password}</p>}
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-red-500 hover:bg-red-800 text-white font-semibold rounded-lg shadow-md transition duration-200"
          >
            Add User
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddUser
