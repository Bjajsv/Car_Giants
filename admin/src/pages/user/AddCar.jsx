import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AdminContext } from '../../context/AdminContext';

const AddCar = () => {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [plateNo, setPlateNo] = useState('');
  const [ownerId, setOwnerId] = useState('');
  const [allMakes, setAllMakes] = useState([]);
  const [allModels, setAllModels] = useState([]);
  const [clients, setClients] = useState([]);
  const { backendUrl, aToken } = useContext(AdminContext);

  // Fetch car makes from CarQuery API through backend proxy
  useEffect(() => {
  const fetchMakes = async () => {
    try {
      const res = await axios.get(backendUrl + '/api/car-query/makes');
      const makeList = res.data.Makes.map((m) => ({
        name: m.make_display,
        value: m.make_name
      }));
      setAllMakes(makeList);
    } catch (error) {
      console.error('Error fetching makes:', error);
    }
  };

  fetchMakes();
}, []);

useEffect(() => {
  if (!make) return;

  const fetchModels = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/car-query/models/${make}`);
      const models = [...new Set(res.data.Models.map((m) => m.model_name))];
      setAllModels(models);
    } catch (error) {
      console.error('Error fetching models:', error);
    }
  };

  fetchModels();
}, [make]);


  // Fetch clients
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await axios.get(backendUrl + '/api/user/get-clients');
        if (res.data.success) {
          setClients(res.data.clients);
        }
      } catch (error) {
        console.error('Error fetching clients:', error);
      }
    };

    fetchClients();
  }, [backendUrl]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(backendUrl + '/api/user/add-car', {
        make,
        model,
        year,
        plateNo,
        owner: ownerId
      });

      if (data.success) {
        toast.success('Car added successfully!');
        setMake('');
        setModel('');
        setYear('');
        setPlateNo('');
        setOwnerId('');
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className='m-5 w-full'>
      <p className='mb-3 text-lg font-medium ml-8'>Add Car</p>

      <div className='bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll'>
        <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>

          <div className='w-full lg:flex-1 flex flex-col gap-4'>
            {/* Make */}
            <div className='flex-1 flex flex-col gap-1'>
              <p>Make</p>
              <select
                value={make}
                onChange={(e) => setMake(e.target.value)}
                className='border rounded px-3 py-2'
                required
              >
                <option value="">Select Make</option>
                {allMakes.map((m, i) => (
                  <option key={i} value={m.value}>{m.name}</option>
                ))}
              </select>
            </div>

            {/* Model */}
            <div className='flex-1 flex flex-col gap-1'>
              <p>Model</p>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className='border rounded px-3 py-2'
                disabled={!make}
                required
              >
                <option value="">Select Model</option>
                {allModels.map((m, i) => (
                  <option key={i} value={m}>{m}</option>
                ))}
              </select>
            </div>

            {/* Year */}
            <div className='flex-1 flex flex-col gap-1'>
              <p>Year</p>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className='border rounded px-3 py-2'
                placeholder='Enter year'
                min="1900"
                max={new Date().getFullYear()}
                required
              />
            </div>
          </div>

          <div className='w-full lg:flex-1 flex flex-col gap-4'>
            {/* Plate No */}
            <div className='flex-1 flex flex-col gap-1'>
              <p>Number Plate</p>
              <input
                type="text"
                value={plateNo}
                onChange={(e) => setPlateNo(e.target.value)}
                className='border rounded px-3 py-2'
                placeholder='Enter  Number Plate'
                required
              />
            </div>

            {/* Owner */}
            <div className='flex-1 flex flex-col gap-1'>
              <p>Owner</p>
              <select
                value={ownerId}
                onChange={(e) => setOwnerId(e.target.value)}
                className='border rounded px-3 py-2'
                required
              >
                <option value="" disabled>Select client</option>
                {clients.map((client) => (
                  <option key={client._id} value={client._id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <button type='submit' className='bg-red-500 px-10 py-3 mt-6 text-white rounded-full'>
          Add Car
        </button>
      </div>
    </form>
  );
};

export default AddCar;
