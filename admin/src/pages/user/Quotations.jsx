import React, { useEffect, useState, useContext, useRef } from 'react';
import axios from 'axios';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoClose } from 'react-icons/io5';
import { FaTrash, FaPen } from 'react-icons/fa';
import AddCar from './AddCar';
import { AdminContext } from '../../context/AdminContext';
import AddQuotation from './AddQuotation';
import { toast } from 'react-toastify';

const Quotations = () => {
  const [quotations, setQuotations] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const [showAddQuotation, setShowAddQuotation] = useState(false);
  const [editingQuotation, setEditingQuotation] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [quotationToDelete, setQuotationToDelete] = useState(null);
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const { backendUrl, formatWithOrdinal } = useContext(AdminContext);
  const dropdownRef = useRef(null);
  const modalRef = useRef(null);
  const deleteDialogRef = useRef(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 20;
  const pageCount = Math.ceil(filtered.length / rowsPerPage);

  useEffect(() => {
    fetchQuotations();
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
      if (showAddQuotation && modalRef.current && !modalRef.current.contains(e.target)) {
        setShowAddQuotation(false);
        setEditingQuotation(null);
      }
      if (showDeleteConfirm && deleteDialogRef.current && !deleteDialogRef.current.contains(e.target)) {
        setShowDeleteConfirm(false);
        setQuotationToDelete(null);
      }
    };

    if (showAddQuotation || showDeleteConfirm) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showAddQuotation, showDeleteConfirm]);

  const fetchQuotations = async () => {
    try {
      setLoading(true);
      const res = await axios.get(backendUrl + '/api/user/get-quotations');
      if (res.data.success) {
        setQuotations(res.data.quotations);
        setFiltered(res.data.quotations);
        setCurrentPage(1);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching quotations:', error);
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setLoading(true);
    setTimeout(() => {
      const results = quotations.filter((item) =>
        item.client.name?.toLowerCase().includes(value.toLowerCase())
      );
      setFiltered(results);
      setCurrentPage(1);  // Reset page to 1 on search
      setLoading(false);
    }, 300);
  };

  const openEditModal = (quotation) => {
    setEditingQuotation(quotation);
    setShowAddQuotation(true);
    setOpenDropdownId(null);
  };

  const openDeleteDialog = (quotation) => {
    setQuotationToDelete(quotation);
    setShowDeleteConfirm(true);
    setOpenDropdownId(null);
  };

  const confirmDelete = async () => {
    if (!quotationToDelete) return;
    try {
      const res = await axios.delete(`${backendUrl}/api/user/delete-quotation/${quotationToDelete._id}`);
      if (res.data.success) {
        toast.success('Quotation deleted');
        setShowDeleteConfirm(false);
        setQuotationToDelete(null);
        fetchQuotations();
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(error.message);
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === 'approved' ? 'pending' : 'approved';
      const res = await axios.put(`${backendUrl}/api/user/update-quotation-status/${id}`, {
        status: newStatus
      });

      if (res.data.success) {
        toast.success(`Status updated to ${newStatus}`);
        fetchQuotations(); // Refresh data
      } else {
        toast.error('Failed to update status');
      }
    } catch (err) {
      console.error('Status update error:', err);
      toast.error('Something went wrong');
    }
  };

  const onQuotationSaved = () => {
    setShowAddQuotation(false);
    setEditingQuotation(null);
    fetchQuotations();
  };

  return (
    <div className="overflow-x-auto p-4">
      <div className='flex items-center justify-between mb-4'>
        <div className='relative w-64'>
          <input
            type="text"
            placeholder='Search by Client...'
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
            setEditingQuotation(null);
            setShowAddQuotation(true);
          }}
          className='bg-red-600 text-white text-sm px-10 py-2 rounded-full cursor-pointer ml-4'
        >
          + Add New Quotation
        </button>
      </div>

      <table className="min-w-full bg-white shadow-lg border rounded text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            {['SR No.', 'Client', 'Quote No.', 'Car', 'Quote Total(KES)', 'Date', 'Added By', 'Status', 'Action'].map((heading, idx) => (
              <th key={idx} className="px-4 py-2 text-left whitespace-nowrap">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 && !loading && (
            <tr>
              <td colSpan={9} className='text-center text-red-600 py-4'>No results found</td>
            </tr>
          )}

          {filtered
            .slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)
            .map((item, idx) => {
              const srNo = (currentPage - 1) * rowsPerPage + idx + 1;
              return (
                <tr key={item._id || idx} className="border-t hover:bg-gray-50 relative">
                  <td className="px-4 py-2 text-blue-600 font-semibold">{srNo}</td>
                  <td className="px-4 py-2">{item?.client?.name || 'N/A'}</td>
                  <td className="px-4 py-2">{item.quotationNumber}</td>
                  <td className="px-4 py-2">{item?.car?.make || 'N/A'} {item?.car?.model || ''}  {item?.car?.plateNo || ''}</td>
                  <td className="px-4 py-2">{item.total}</td>
                  <td className="px-4 py-2">{formatWithOrdinal(item.date)}</td>
                  <td className="px-4 py-2">{item?.user?.name || 'N/A'}</td>
                  <td className="px-4 py-2">
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={item.status === 'approved'}
                        onChange={() => handleToggleStatus(item._id, item.status)}
                      />
                      <div className={`w-11 h-6 rounded-full transition-colors ${item.status === 'approved' ? 'bg-green-500' : 'bg-gray-300'}`}>
                        <div
                          className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform duration-300 ${item.status === 'approved' ? 'translate-x-5' : 'translate-x-1'}`}
                        ></div>
                      </div>
                    </label>
                    <span className="ml-2 text-sm">{item.status}</span>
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
              );
            })}
        </tbody>
      </table>

      {/* Pagination Controls */}
      {filtered.length > rowsPerPage && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Prev
          </button>
          {Array.from({ length: pageCount }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded ${currentPage === i + 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, pageCount))}
            disabled={currentPage === pageCount}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Add/Edit Quotation Modal */}
      {showAddQuotation && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999] p-0 sm:p-8">
          <div
            ref={modalRef}
            className="bg-white w-full h-full overflow-y-auto shadow-xl rounded-none p-4 sm:p-6 relative"
          >
            <button
              onClick={() => {
                setShowAddQuotation(false);
                setEditingQuotation(null);
              }}
              className="absolute top-4 right-4 text-gray-600 hover:text-black z-10"
            >
              <IoClose size={24} />
            </button>
            <AddQuotation fetchQuotations={fetchQuotations} quotation={editingQuotation} onSave={onQuotationSaved} />
          </div>
        </div>

      )}

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[1000] p-4">
          <div ref={deleteDialogRef} className="bg-white p-4 rounded shadow max-w-sm w-full">
            <p className='text-center mb-4'>Are you sure you want to delete this quotation?</p>
            <div className='flex justify-center gap-3'>
              <button
                onClick={confirmDelete}
                className='bg-red-600 text-white px-4 py-2 rounded'
              >
                Delete
              </button>
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setQuotationToDelete(null);
                }}
                className='border px-4 py-2 rounded'
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Quotations;
