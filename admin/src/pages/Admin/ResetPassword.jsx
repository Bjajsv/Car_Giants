import { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AdminContext } from '../../context/AdminContext';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { setAToken, backendUrl } = useContext(AdminContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${backendUrl}/api/admin/reset-password/${token}`, { newPassword: password });
      if (data.success) {
        toast.success("Password updated successfully!");
        navigate('/login');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="min-h-[80vh] flex items-center">
      <div className="m-auto p-8 border rounded-xl shadow-lg text-sm flex flex-col gap-4 min-w-[340px] sm:min-w-96">
        <h2 className="text-xl font-semibold">Reset Password</h2>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="New Password"
            className="border p-2 pr-10 rounded w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
             {showPassword ? <FaEyeSlash size={24} /> : <FaEye  size={24}/> }
          </span>
        </div>

        <button type="submit" className="bg-red-600 text-white p-2 rounded">
          Update Password
        </button>
      </div>
    </form>
  );
};

export default ResetPassword;
