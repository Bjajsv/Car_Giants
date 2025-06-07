import React, { useEffect, useState, useContext, useRef } from 'react';
import axios from 'axios';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoClose } from 'react-icons/io5';
import { FaTrash, FaPen } from 'react-icons/fa';
import AddCar from './AddCar';
import { AdminContext } from '../../context/AdminContext';
import { toast } from 'react-toastify';

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAddCar, setShowAddCar] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [carToDelete, setCarToDelete] = useState(null);
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const { backendUrl, aToken } = useContext(AdminContext);
  const dropdownRef = useRef(null);
  const modalRef = useRef(null);
  const deleteDialogRef = useRef(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 10;

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filtered.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filtered.length / carsPerPage);

  useEffect(() => {
    fetchCars();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showAddCar && modalRef.current && !modalRef.current.contains(e.target)) {
        setShowAddCar(false);
        setEditingCar(null);
      }
      if (showDeleteConfirm && deleteDialogRef.current && !deleteDialogRef.current.contains(e.target)) {
        setShowDeleteConfirm(false);
        setCarToDelete(null);
      }
    };

    if (showAddCar || showDeleteConfirm) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showAddCar, showDeleteConfirm]);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const res = await axios.get(backendUrl + '/api/user/get-cars', { headers: { aToken } });
      if (res.data.success) {
        setCars(res.data.cars);
        setFiltered(res.data.cars);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching cars:', error);
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setLoading(true);
    setTimeout(() => {
      const results = cars.filter((item) =>
        item.make?.toLowerCase().includes(value.toLowerCase())
      );
      setFiltered(results);
      setCurrentPage(1); // reset to first page
      setLoading(false);
    }, 300);
  };

  const openEditModal = (car) => {
    setEditingCar(car);
    setShowAddCar(true);
    setOpenDropdownId(null);
  };

  const openDeleteDialog = (car) => {
    setCarToDelete(car);
    setShowDeleteConfirm(true);
    setOpenDropdownId(null);
  };

  const confirmDelete = async () => {
    if (!carToDelete) return;
    try {
      const res = await axios.delete(`${backendUrl}/api/user/delete-car/${carToDelete._id}`, { headers: { aToken } });
      if (res.data.success) {
        toast.success('Car deleted');
        setShowDeleteConfirm(false);
        setCarToDelete(null);
        fetchCars();
      } else {
        alert(res.data.message || 'Delete failed');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Error deleting car');
    }
  };

  const onCarSaved = () => {
    setShowAddCar(false);
    setEditingCar(null);
    fetchCars();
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
          onClick={() => {
            setEditingCar(null);
            setShowAddCar(true);
          }}
          className='bg-red-600 text-white text-sm px-10 py-2 rounded-full cursor-pointer ml-4'
        >
          + Add New Vehicle
        </button>
      </div>

      <table className="min-w-full bg-white shadow-lg border rounded text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            {['SR No.', 'Make', 'Model', 'Year', 'No Plate', 'Owner', 'Action'].map((heading, idx) => (
              <th key={idx} className="px-4 py-2 text-left whitespace-nowrap">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentCars.map((item, idx) => (
            <tr key={item._id} className="border-t hover:bg-gray-50 relative">
              <td className="px-4 py-2 text-blue-600 font-semibold">{indexOfFirstCar + idx + 1}</td>
              <td className="px-4 py-2">{item.make}</td>
              <td className="px-4 py-2">{item.model}</td>
              <td className="px-4 py-2">{item.year}</td>
              <td className="px-4 py-2">{item.plateNo}</td>
              <td className="px-4 py-2">{item?.owner?.name || 'N/A'}</td>
              <td className="px-4 py-2 relative">
                <button
                  className="p-2 hover:bg-gray-200 rounded"
                  onClick={() =>
                    setOpenDropdownId(openDropdownId === item._id ? null : item._id)
                  }
                >
                  <BsThreeDotsVertical />
                </button>

                {openDropdownId === item._id && (
                  <div
                    ref={dropdownRef}
                    className="absolute right-2 top-full mt-1 bg-white border rounded shadow-lg z-20 w-28"
                  >
                    <button
                      onClick={() => openEditModal(item)}
                      className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-left"
                    >
                      <FaPen /> Edit
                    </button>
                    <button
                      onClick={() => openDeleteDialog(item)}
                      className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-left text-red-600"
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
          {!loading && currentCars.length === 0 && (
            <tr>
              <td colSpan={8} className='text-center text-red-600 py-4'>No results found</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination Controls */}
      {filtered.length > carsPerPage && (
        <div className="flex justify-center items-center mt-4 gap-2 text-sm">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`px-3 py-1 border rounded ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'hover:bg-gray-100'}`}
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`px-3 py-1 border rounded ${currentPage === index + 1 ? 'bg-red-600 text-white' : 'hover:bg-gray-100'}`}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 border rounded ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'hover:bg-gray-100'}`}
          >
            Next
          </button>
        </div>
      )}

      {/* Add/Edit Car Modal */}
      {showAddCar && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999] p-2 sm:p-6">
          <div ref={modalRef} className="bg-white w-full h-full overflow-y-auto shadow-xl sm:max-w-2xl sm:h-auto sm:rounded-lg sm:p-6 relative">
            <button
              onClick={() => {
                setShowAddCar(false);
                setEditingCar(null);
              }}
              className="absolute top-4 right-4 text-gray-600 hover:text-black z-10"
            >
              <IoClose size={24} />
            </button>
            <AddCar car={editingCar} onSave={onCarSaved} />
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[1000] p-2">
          <div
            ref={deleteDialogRef}
            className="bg-white rounded shadow-lg p-6 w-full max-w-xs text-center"
          >
            <p className="mb-4 font-semibold text-lg">Confirm Delete</p>
            <p className="mb-6 text-sm">Are you sure you want to delete <b>{carToDelete?.make} {carToDelete?.model}</b>?</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setCarToDelete(null);
                }}
                className="px-4 py-2 border rounded hover:bg-gray-100 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cars;
