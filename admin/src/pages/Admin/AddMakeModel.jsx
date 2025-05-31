import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AdminContext } from '../../context/AdminContext';
import { toast } from 'react-toastify';

const AddMakeModel = ({ onSave, refreshVehicles }) => {
  const { backendUrl, aToken } = useContext(AdminContext);

  const [formData, setFormData] = useState({
    makeName: '',
    modelName: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${backendUrl}/api/car-query/make-and-model`, formData, {
        headers: { aToken },
      });

      if (res.data.success) {
        toast.success('Make and model added successfully');
        onSave && onSave();
        refreshVehicles && refreshVehicles();
        setFormData({ makeName: '', modelName: '' });
      } else {
        toast.error(res.data.message || 'Operation failed');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="w-full px-4 py-6 sm:px-6 md:px-8">
      <div className="max-w-lg w-full mx-auto bg-white rounded shadow p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-1">Make Name</label>
            <input
              type="text"
              name="makeName"
              value={formData.makeName}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="e.g. Toyota"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Model Name</label>
            <input
              type="text"
              name="modelName"
              value={formData.modelName}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="e.g. Corolla"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition"
          >
            Add Make & Model
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMakeModel;
