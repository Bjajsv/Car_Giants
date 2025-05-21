import React, { useEffect, useState, useContext, useRef } from 'react';
import axios from 'axios';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoClose } from 'react-icons/io5';
import { FaTrash, FaPen } from 'react-icons/fa';
import AddCar from './AddCar';
import { AdminContext } from '../../context/AdminContext';

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  // For controlling modals/dialogs
  const [showAddCar, setShowAddCar] = useState(false);
  const [editingCar, setEditingCar] = useState(null);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [carToDelete, setCarToDelete] = useState(null);

  // For managing open action dropdown per car id
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const { backendUrl } = useContext(AdminContext);

  const dropdownRef = useRef(null);
  const modalRef = useRef(null);
  const deleteDialogRef = useRef(null);

  useEffect(() => {
    fetchCars();
  }, []);

  useEffect(() => {
    // Close action dropdown if clicked outside
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    // Close modals/dialogs if clicked outside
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
      const res = await axios.get(backendUrl + '/api/user/get-cars');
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

    // Debounce search filtering
    setLoading(true);
    setTimeout(() => {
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
    // Optionally update backend here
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
      const res = await axios.delete(`${backendUrl}/api/user/delete-car/${carToDelete._id}`);
      if (res.data.success) {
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

  // Callback after add/edit car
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
            <tr key={idx} className="border-t hover:bg-gray-50 relative">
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
                    className="absolute right-0 top-full mt-1 bg-white border rounded shadow-lg z-20 w-28"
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
          {!loading && filtered.length === 0 && (
            <tr>
              <td colSpan={8} className='text-center text-red-600 py-4'>No results found</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Add/Edit Car Modal */}
      {showAddCar && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999] p-0 md:p-4">
          <div ref={modalRef} className="bg-white w-full h-full overflow-y-auto shadow-xl md:max-w-2xl md:h-auto md:rounded-lg md:p-6 relative">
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
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[1000]">
          <div
            ref={deleteDialogRef}
            className="bg-white rounded shadow-lg p-6 w-80 max-w-full text-center"
          >
            <p className="mb-4 font-semibold text-lg">Confirm Delete</p>
            <p className="mb-6">Are you sure you want to delete <b>{carToDelete?.make} {carToDelete?.model}</b>?</p>
            <div className="flex justify-center gap-6">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setCarToDelete(null);
                }}
                className="px-6 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700"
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
