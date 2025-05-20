
import React, { useEffect, useState, useContext, useRef } from 'react';
import axios from 'axios';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { AdminContext } from '../../context/AdminContext';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoClose } from 'react-icons/io5';
import AddCar from './AddCar';

const Cars = () => {
    const [cars, setCars] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState('');
    const [showAddCar, setShowAddCar] = useState(false);
    const { backendUrl, aToken } = useContext(AdminContext);
    const modalRef = useRef();
    let searchTimeout;

    useEffect(() => {
        fetchCars();
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (modalRef.current && !modalRef.current.contains(e.target)) {
                setShowAddCar(false);
            }
        };

        if (showAddCar) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showAddCar]);

    const fetchCars = async () => {
        try {
            setLoading(true);
            const res = await axios.get(backendUrl + '/api/user/get-cars');
            console.log('Fetched cars:', res.data.cars);
            if (res.data.success) {
                setCars(res.data.cars);
                setFiltered(res.data.cars);
                setLoading(false);
            }
        } catch (error) {
            console.error('Error fetching cars:', error)
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);

        clearTimeout(searchTimeout);
        setLoading(true);
        searchTimeout = setTimeout(() => {
            const results = cars.filter((item) =>
                item.make?.toLowerCase().includes(value.toLowerCase())
            );

            setFiltered(results);
            setLoading(false);
        }, 300);
    };

    const toggleStatus = async (index) => {
        const updated = [...cars];
        updated[index].status = !updated[index].status;
        setCars(updated);
        // Optionally update backend
    };

    return (
        <div className="overflow-x-auto p-4">
            <div className='flex items-center justify-between mb-4'>
                <div className='relative w-64'>
                    <input
                        type="text"
                        placeholder='Search by make...'
                        value={search}
                        onChange={handleSearch}
                        className='border px-3 py-2 rounded w-full shadow-sm pr-10'
                    />
                    {loading && (
                        <AiOutlineLoading3Quarters
                            className='animate-spin text-blue-500 absolute right-3 top-1/2 transform -translate-y-1/2'
                            size={18}
                        />
                    )}
                </div>
                <button
                    onClick={() => setShowAddCar(true)}
                    className='bg-red-600 text-white text-sm px-10 py-2 rounded-full cursor-pointer ml-4'
                >
                    <span className='text-xl'>+</span> Add New Vehicle
                </button>
            </div>


            <table className="min-w-full bg-white shadow-lg border rounded text-sm">
                <thead className="bg-gray-100 text-gray-700">
                    <tr>
                        {['SR No.', 'Make', 'Model', 'Year', 'No Plate', 'Owner', 'Status', 'Action'].map((heading, idx) => (
                            <th key={idx} className="px-4 py-2 text-left">{heading}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {filtered.map((item, idx) => (
                        <tr key={idx} className="border-t hover:bg-gray-50">
                            <td className="px-4 py-2 text-blue-600 font-semibold">{item.srNo || idx + 1}</td>
                            <td className="px-4 py-2">{item.make}</td>
                            <td className="px-4 py-2">{item.model}</td>
                            <td className="px-4 py-2">{item.year}</td>
                            <td className="px-4 py-2">{item.plateNo}</td>
                            <td className="px-4 py-2">{item.owner?.name}</td>
                            <td className="px-4 py-2">
                                <div className="flex items-center gap-2">
                                    <span className={`text-xs font-semibold ${item.status ? 'text-teal-600' : 'text-red-500'}`}>
                                        {item.status ? 'ACTIVE' : 'INACTIVE'}
                                    </span>
                                    <label className="inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={item.status}
                                            onChange={() => toggleStatus(idx)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-blue-600 relative">
                                            <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-all peer-checked:translate-x-5"></div>
                                        </div>
                                    </label>
                                </div>
                            </td>
                            <td className="px-4 py-2">
                                <button className="p-2 hover:bg-gray-200 rounded">
                                    <BsThreeDotsVertical />
                                </button>
                            </td>
                        </tr>
                    ))}
                    {!loading && filtered.length === 0 && (
                        <tr>
                            <td colSpan={6} className='text-center text-red-600 py-4'>No results found</td>
                        </tr>
                    )}
                </tbody>
            </table>

            {showAddCar && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999] p-0 md:p-4">
                    <div ref={modalRef} className="bg-white w-full h-full overflow-y-auto shadow-xl md:max-w-2xl md:h-auto md:rounded-lg md:p-6 relative">
                        <button onClick={() => setShowAddCar(false)} className="absolute top-4 right-4 text-gray-600 hover:text-black z-10">
                            <IoClose size={24} />
                        </button>
                        <AddCar />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cars;
