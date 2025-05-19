import React, { useEffect, useState, useContext, useRef } from 'react';
import axios from 'axios';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { AdminContext } from '../../context/AdminContext';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import AddClient from './AddClient';


const Clients = () => {
    const [clients, setClients] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState('');
    const { backendUrl, aToken } = useContext(AdminContext);
    let searchTimeout;

    useEffect(() => {
        fetchClients();
    }, []);

    const [isOpen, setIsOpen] = useState(false);
    const dialogRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dialogRef.current && !dialogRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    const fetchClients = async () => {
        try {
            setLoading(true);
            const res = await axios.get(backendUrl + '/api/user/get-clients');
            if (res.data.success) {
                setClients(res.data.clients);
                setFiltered(res.data.clients);
                setLoading(false);
                console.log(res.data.clients)
            }

        } catch (error) {
            console.error('Error fetching clients:', error)
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);

        clearTimeout(searchTimeout);
        setLoading(true);

        searchTimeout = setTimeout(() => {
            const results = clients.filter((item) =>
                item.name?.toLowerCase().includes(value.toLowerCase())
            );

            setFiltered(results);
            setLoading(false);
        }, 300);
    };

    const toggleStatus = async (index) => {
        const updated = [...clients];
        updated[index].status = !updated[index].status;
        setClients(updated);
        // You can also send a PUT request to update the backend
    };

    return (
        <>

        <div className="overflow-x-auto p-4">
            <div className='flex items-center justify-between mb-4'>
                <input
                    type="text"
                    placeholder='Search by name...'
                    value={search}
                    onChange={handleSearch}
                    className='border px-3 py-2 rounded w-64 shadow-sm'
                />
                {
                    loading && (
                        <AiOutlineLoading3Quarters className='animate-spin text-blue-500 ml-4' size={20} />

                    )
                }
                <button onClick={() => setIsOpen(true)} className='bg-red-600 text-white text-sm px-10 py-2 rounded-full cursor-pointer'><span>+</span>Add New User</button>
            </div>

            <table className="min-w-full bg-white shadow-lg border rounded text-sm">
                <thead className="bg-gray-100 text-gray-700">
                    <tr>
                        {['SR No.', 'Name', 'Email', 'Phone Number', 'Status', 'Action'].map((heading, idx) => (
                            <th key={idx} className="px-4 py-2 text-left">{heading}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {filtered.map((item, idx) => (
                        <tr key={idx} className="border-t hover:bg-gray-50">
                            <td className="px-4 py-2 text-blue-600 font-semibold">{item.srNo || idx + 1}</td>
                            <td className="px-4 py-2">{item.name}</td>
                            <td className="px-4 py-2">{item.email}</td>
                            <td className="px-4 py-2">{item.phone}</td>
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
                    {
                        !loading && filtered.length === 0 && (
                            <tr>
                                <td colSpan={6} className='text-center text-red-600 py-4'>
                                    No results found
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>

        {
            isOpen && (
                <AddClient/>
            )
        }

        </>
    );
}


export default Clients
