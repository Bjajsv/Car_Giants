import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AdminContext } from '../../context/AdminContext';

const AddCar = ({ car, onSave }) => {
  const isEditing = Boolean(car);

  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [plateNo, setPlateNo] = useState('');
  const [ownerId, setOwnerId] = useState('');

  const [clients, setClients] = useState([]);
  const [allMakes, setAllMakes] = useState([]);
  const [allModels, setAllModels] = useState([]);

  const [loading, setLoading] = useState(false);

  const { backendUrl } = useContext(AdminContext);

  useEffect(() => {
    fetchClients();
    fetchMakes();
  }, []);

  useEffect(() => {
    if (car) {
      setMake(car.make || '');
      setModel(car.model || '');
      setYear(car.year || '');
      setPlateNo(car.plateNo || '');
      setOwnerId(car.owner?._id || '');
    } else {
      resetForm();
    }
  }, [car]);

  useEffect(() => {
    if (make) {
      const selectedMake = allMakes.find(m => m.value === make);
      setAllModels(selectedMake ? selectedMake.models : []);
      if (!selectedMake?.models.includes(model)) {
        setModel('');
      }
    } else {
      setAllModels([]);
      setModel('');
    }
  }, [make, allMakes]);

  const fetchClients = async () => {
    try {
      const res = await axios.get(`${ backendUrl } / api / user / get - clients`);
      if (res.data.success) {
        setClients(res.data.clients);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const fetchMakes = async () => {
    try {
      const res = await axios.get(`${ backendUrl } / api/car-query/makes`);
      if (res.data.success) {
        setAllMakes(res.data.makes);
      }
    } catch (error) {
      console.error('Error fetching makes:', error);
    }
  };

  const resetForm = () => {
    setMake('');
    setModel('');
    setYear('');
    setPlateNo('');
    setOwnerId('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!make || !model || !year || !plateNo || !ownerId) {
      toast.error('Please fill all fields');
      return;
    }

    const carData = {
      make,
      model,
      year,
      plateNo,
      ownerId,
    };

    try {
      setLoading(true);
      let res;
      if (isEditing) {
        res = await axios.put(`${backendUrl}/api/user/update-car/${car._id}`, carData);
      } else {
        res = await axios.post(`${backendUrl}/api/user/add-car`, carData);
      }

      if (res.data.success) {
        toast.success(isEditing ? 'Car updated successfully' : 'Car added successfully');
        resetForm();
        onSave();
      } else {
        toast.error(res.data.message || 'Operation failed');
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error('Error submitting car:', error);
      toast.error('Error submitting data');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <div className='mb-4'>
        <label htmlFor="make" className='block mb-1 font-semibold'>Make</label>
        <select
          id="make"
          value={make}
          onChange={e => setMake(e.target.value)}
          className='w-full border px-3 py-2 rounded'
          required
        >
          <option value="">Select Make</option>
          {allMakes.map((makeOption) => (
            <option key={makeOption.value} value={makeOption.value}>{makeOption.name}</option>
          ))}
        </select>
      </div>
      <div className='mb-4'>
        <label htmlFor="model" className='block mb-1 font-semibold'>Model</label>
        <select
          id="model"
          value={model}
          onChange={e => setModel(e.target.value)}
          className='w-full border px-3 py-2 rounded'
          required
          disabled={!make}
        >
          <option value="">Select Model</option>
          {allModels.map((modelName, idx) => (
            <option key={idx} value={modelName}>{modelName}</option>
          ))}
        </select>
      </div>

      <div className='mb-4'>
        <label htmlFor="year" className='block mb-1 font-semibold'>Year</label>
        <input
          id="year"
          type="number"
          value={year}
          onChange={e => setYear(e.target.value)}
          className='w-full border px-3 py-2 rounded'
          placeholder='Year'
          required
          min="1900"
          max={new Date().getFullYear()}
        />
      </div>

      <div className='mb-4'>
        <label htmlFor="plateNo" className='block mb-1 font-semibold'>No Plate</label>
        <input
          id="plateNo"
          type="text"
          value={plateNo}
          onChange={e => setPlateNo(e.target.value)}
          className='w-full border px-3 py-2 rounded'
          placeholder='Plate Number'
          required
        />
      </div>

      <div className='mb-4'>
        <label htmlFor="owner" className='block mb-1 font-semibold'>Owner</label>
        <select
          id="owner"
          value={ownerId}
          onChange={e => setOwnerId(e.target.value)}
          className='w-full border px-3 py-2 rounded'
          required
        >
          <option value="">Select Owner</option>
          {clients.map(client => (
            <option key={client._id} value={client._id}>{client.name}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`px-10 py-3 mt-6 rounded-full text-white transition ${isEditing ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-500 hover:bg-red-600'
          }`}
      >
        {loading ? 'Saving...' : isEditing ? 'Edit Car' : 'Add Car'}
      </button>
    </form>
  );
};

export default AddCar;
