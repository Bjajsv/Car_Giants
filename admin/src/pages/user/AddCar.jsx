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
  const [allYears, setAllYears] = useState([]);
  const [clients, setClients] = useState([]);
  const { backendUrl, aToken } = useContext(AdminContext);

  useEffect(() => {

    axios.get(backendUrl + '/api/user/get-clients').then(res => {
      setAllMakes(res.data.makes || []);
      setAllModels(res.data.models || []);
      setAllYears(res.data.years || []);
    });

    const fetchClients = async () => {

      try {
        const res = await axios.get(backendUrl + '/api/user/get-clients');
        if (res.data.success) {
          setClients(res.data.clients);
          console.log(res.data.clients)
        }

      } catch (error) {
        console.error('Error fetching clients:', error)
      }

    }

    fetchClients();

  }, []);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(backendUrl + '/api/user/add-car', { make, model, year, plateNo, owner:ownerId });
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
              <input
                list="makes"
                value={make}
                onChange={(e) => setMake(e.target.value)}
                className='border rounded px-3 py-2'
                placeholder='Select or type make'
                required
              />
              <datalist id="makes">
                {allMakes.map((m, i) => <option key={i} value={m} />)}
              </datalist>
            </div>

            {/* Model */}
            <div className='flex-1 flex flex-col gap-1'>
              <p>Model</p>
              <input
                list="models"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className='border rounded px-3 py-2'
                placeholder='Select or type model'
                required
              />
              <datalist id="models">
                {allModels.map((m, i) => <option key={i} value={m} />)}
              </datalist>
            </div>

            {/* Year */}
            <div className='flex-1 flex flex-col gap-1'>
              <p>Year</p>
              <input
                list="years"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className='border rounded px-3 py-2'
                placeholder='Select or type year'
                required
              />
              <datalist id="years">
                {allYears.map((y, i) => <option key={i} value={y} />)}
              </datalist>
            </div>
          </div>

          <div className='w-full lg:flex-1 flex flex-col gap-4'>
            {/* Plate No */}
            <div className='flex-1 flex flex-col gap-1'>
              <p>Plate Number</p>
              <input
                type="text"
                value={plateNo}
                onChange={(e) => setPlateNo(e.target.value)}
                className='border rounded px-3 py-2'
                placeholder='Enter plate number'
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
