import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AdminContext } from '../../context/AdminContext';
import Select from 'react-select';

const AddCar = ({ car, onSave }) => {
  const isEditing = Boolean(car);

  const [make, setMake] = useState(null);
  const [model, setModel] = useState(null);
  const [year, setYear] = useState('');
  const [plateNo, setPlateNo] = useState('');
  const [ownerId, setOwnerId] = useState(null);

  const [clients, setClients] = useState([]);
  const [allMakes, setAllMakes] = useState([]);
  const [allModels, setAllModels] = useState([]);

  const [loading, setLoading] = useState(false);

  const { backendUrl,aToken } = useContext(AdminContext);

  useEffect(() => {
    fetchClients();
    fetchMakes();
  }, []);

  useEffect(() => {
    if (car) {
      setMake({ label: car.make, value: car.make });
      setModel({ label: car.model, value: car.model });
      setYear(car.year || '');
      setPlateNo(car.plateNo || '');
      setOwnerId({ label: car.owner?.name, value: car.owner?._id });
    } else {
      resetForm();
    }
  }, [car]);

  useEffect(() => {
    if (make?.value) {
      fetchModels(make.value);
    } else {
      setAllModels([]);
      setModel(null);
    }
  }, [make]);

  const fetchClients = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/user/get-clients`,{headers:{aToken}});
      if (res.data.success) {
        setClients(res.data.clients);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const fetchMakes = async () => {
    const cachedMakes = localStorage.getItem('car_makes');

    if (cachedMakes) {
      setAllMakes(JSON.parse(cachedMakes));
      return;
    }

    try {
      const res = await axios.get(`${backendUrl}/api/car-query/makes`);
      if (res.data.success) {
        const formattedMakes = res.data.makes.map(m => ({
          label: m.name,
          value: m.name
        }));
        setAllMakes(formattedMakes);
        localStorage.setItem('car_makes', JSON.stringify(formattedMakes));
      }
    } catch (error) {
      console.error('Error fetching makes:', error);
    }
  };

  const fetchModels = async (selectedMake) => {
    const cacheKey = `car_models_${selectedMake.toLowerCase()}`;
    const cachedModels = localStorage.getItem(cacheKey);

    if (cachedModels) {
      setAllModels(JSON.parse(cachedModels));
      return;
    }

    try {
      const res = await axios.get(`${backendUrl}/api/car-query/models/${selectedMake}`);
      if (res.data.success) {
        const formattedModels = res.data.models.map(m => ({
          label: m.modelName,
          value: m.modelName
        }));
        setAllModels(formattedModels);
        localStorage.setItem(cacheKey, JSON.stringify(formattedModels));
      }
    } catch (error) {
      console.error('Error fetching models:', error);
      setAllModels([]);
    }
  };

  const resetForm = () => {
    setMake(null);
    setModel(null);
    setYear('');
    setPlateNo('');
    setOwnerId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!make || !model || !year || !plateNo || !ownerId) {
      toast.error('Please fill all fields');
      return;
    }

    const carData = {
      make: make.value,
      model: model.value,
      year,
      plateNo,
      owner: ownerId.value,
    };

    try {
      setLoading(true);
      let res;
      if (isEditing) {
        res = await axios.put(`${backendUrl}/api/user/update-car/${car._id}`, carData,{headers:{aToken}});
      } else {
        res = await axios.post(`${backendUrl}/api/user/add-car`, carData,{headers:{aToken}});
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
        <label className='block mb-1 font-semibold'>Make</label>
        <Select
          options={allMakes}
          value={make}
          onChange={setMake}
          placeholder="Select Make"
          isSearchable
        />
      </div>

      <div className='mb-4'>
        <label className='block mb-1 font-semibold'>Model</label>
        <Select
          options={allModels}
          value={model}
          onChange={setModel}
          placeholder="Select Model"
          isSearchable
          isDisabled={!make}
        />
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
        <label className='block mb-1 font-semibold'>Owner</label>
        <Select
          options={clients.map(client => ({
            label: client.name,
            value: client._id
          }))}
          value={ownerId}
          onChange={setOwnerId}
          placeholder="Select Owner"
          isSearchable
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`px-10 py-3 mt-6 rounded-full text-white transition ${isEditing ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-500 hover:bg-red-600'}`}
      >
        {loading ? 'Saving...' : isEditing ? 'Edit Car' : 'Add Car'}
      </button>
    </form>
  );
};

export default AddCar;
