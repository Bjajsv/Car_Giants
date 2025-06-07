import React, { useEffect, useState, useContext, useRef } from 'react';
import axios from 'axios';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { AdminContext } from '../../context/AdminContext';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoClose } from 'react-icons/io5';
import AddClient from './AddClient';
import { toast } from 'react-toastify';

const Clients = () => {
    const [clients, setClients] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState('');
    const [showAddClient, setShowAddClient] = useState(false);
    const [editData, setEditData] = useState(null);
    const [showDropdown, setShowDropdown] = useState(null);
    const [deleteConfirmId, setDeleteConfirmId] = useState(null);
    const { backendUrl, aToken } = useContext(AdminContext);
    const modalRef = useRef();
    const dropdownRef = useRef();
    const deleteRef = useRef();
    let searchTimeout;

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const clientsPerPage = 10;

    const indexOfLastClient = currentPage * clientsPerPage;
    const indexOfFirstClient = indexOfLastClient - clientsPerPage;
    const currentClients = filtered.slice(indexOfFirstClient, indexOfLastClient);
    const totalPages = Math.ceil(filtered.length / clientsPerPage);

    const handlePageChange = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    useEffect(() => {
        fetchClients();
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (modalRef.current && !modalRef.current.contains(e.target)) {
                setShowAddClient(false);
                setEditData(null);
            }
        };

        if (showAddClient) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showAddClient]);

    useEffect(() => {
        const handleClickOutsideDropdown = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setShowDropdown(null);
            }
        };

        if (showDropdown) {
            document.addEventListener("mousedown", handleClickOutsideDropdown);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutsideDropdown);
        };
    }, [showDropdown]);

    useEffect(() => {
        const handleClickOutsideDelete = (e) => {
            if (deleteRef.current && !deleteRef.current.contains(e.target)) {
                setDeleteConfirmId(null);
            }
        };

        if (deleteConfirmId) {
            document.addEventListener("mousedown", handleClickOutsideDelete);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutsideDelete);
        };
    }, [deleteConfirmId]);

    const fetchClients = async () => {
        try {
            setLoading(true);
            const res = await axios.get(backendUrl + '/api/user/get-clients', { headers: { aToken } });
            if (res.data.success) {
                setClients(res.data.clients);
                setFiltered(res.data.clients);
            }
            setLoading(false);
        } catch (error) {
            console.error('Error fetching clients:', error);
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
            setCurrentPage(1); // Reset to first page after search
            setLoading(false);
        }, 300);
    };

    const onClientSaved = () => {
        setShowAddClient(false);
        setEditData(null);
    };

    const deleteClient = async (id) => {
        try {
            const res = await axios.delete(`${backendUrl}/api/user/delete-client/${id}`, { headers: { aToken } });
            if (res.data.success) {
                toast.success('Client deleted');
                fetchClients();
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error(err.message);
        } finally {
            setDeleteConfirmId(null);
        }
    };

    return (
        <div className="overflow-x-auto  p-4">
            <div className='flex items-center justify-between mb-4'>
                <div className='relative w-64'>
                    <input
                        type="text"
                        placeholder='Search by name...'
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
                    onClick={() => { setShowAddClient(true); setEditData(null); }}
                    className='bg-red-600 text-white text-sm px-10 py-2 rounded-full cursor-pointer ml-4'
                >
                    <span>+</span> Add New Client
                </button>
            </div>

            <table className="min-w-full bg-white shadow-lg border rounded text-sm">
                <thead className="bg-gray-100 text-gray-700">
                    <tr>
                        {['SR No.', 'Name', 'Email', 'Phone Number', 'Action'].map((heading, idx) => (
                            <th key={idx} className="px-4 py-2 text-left">{heading}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {currentClients.map((item, idx) => (
                        <tr key={item._id} className="border-t hover:bg-gray-50 relative">
                            <td className="px-4 py-2 text-blue-600 font-semibold">{indexOfFirstClient + idx + 1}</td>
                            <td className="px-4 py-2">{item.name}</td>
                            <td className="px-4 py-2">{item.email}</td>
                            <td className="px-4 py-2">{item.phone}</td>
                            <td className="px-4 py-2 relative">
                                <button className="p-2 hover:bg-gray-200 rounded" onClick={() => setShowDropdown(showDropdown === item._id ? null : item._id)}>
                                    <BsThreeDotsVertical />
                                </button>
                                {showDropdown === item._id && (
                                    <div ref={dropdownRef} className="absolute z-10 right-4 top-10 bg-white shadow border rounded-md text-sm">
                                        <button
                                            onClick={() => { setEditData(item); setShowAddClient(true); setShowDropdown(null); }}
                                            className="flex items-center px-4 py-2 hover:bg-gray-100 w-full text-left"
                                        >
                                            <FaEdit className="mr-2" /> Edit
                                        </button>
                                        <button
                                            onClick={() => { setDeleteConfirmId(item._id); setShowDropdown(null); }}
                                            className="flex items-center px-4 py-2 hover:bg-gray-100 w-full text-left text-red-600"
                                        >
                                            <FaTrash className="mr-2" /> Delete
                                        </button>
                                    </div>
                                )}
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

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center space-x-2 mt-4">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-3 py-1 rounded ${currentPage === 1 ? 'bg-gray-300 cursor-not-allowed' : 'bg-gray-800 text-white'}`}
                    >
                        Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i + 1}
                            onClick={() => handlePageChange(i + 1)}
                            className={`px-3 py-1 rounded ${currentPage === i + 1 ? 'bg-red-600 text-white' : 'bg-gray-200'}`}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`px-3 py-1 rounded cursor-pointer ${currentPage === totalPages ? 'bg-gray-300 cursor-not-allowed' : 'bg-gray-800 text-white'}`}
                    >
                        Next
                    </button>
                </div>
            )}

            {deleteConfirmId && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999]">
                    <div ref={deleteRef} className="bg-white p-6 rounded shadow-xl w-full max-w-sm">
                        <p className="text-lg font-semibold mb-4">Confirm Deletion</p>
                        <div className="flex justify-end gap-4">
                            <button
                                className="bg-gray-300 text-gray-800 px-4 py-2 rounded"
                                onClick={() => setDeleteConfirmId(null)}
                            >Cancel</button>
                            <button
                                className="bg-red-600 text-white px-4 py-2 rounded"
                                onClick={() => deleteClient(deleteConfirmId)}
                            >Confirm Delete</button>
                        </div>
                    </div>
                </div>
            )}

            {showAddClient && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999] p-0 md:p-4">
                    <div ref={modalRef} className="bg-white w-full h-full overflow-y-auto shadow-xl md:max-w-2xl md:h-auto md:rounded-lg md:p-6 relative">
                        <button onClick={() => { setShowAddClient(false); setEditData(null); }} className="absolute top-4 right-4 text-gray-600 hover:text-black z-10">
                            <IoClose size={24} />
                        </button>
                        <AddClient onSave={onClientSaved} editData={editData} refreshClients={fetchClients} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Clients;
