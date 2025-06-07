import React, { useEffect, useState, useContext, useRef } from 'react';
import axios from 'axios';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoClose } from 'react-icons/io5';
import { FaTrash, FaPen } from 'react-icons/fa';
import { AdminContext } from '../../context/AdminContext';
import AddInspection from './AddInspection';
import { toast } from 'react-toastify';

const Inspections = () => {
  const [inspections, setInspections] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10; // fixed or can be state for dynamic selection

  const [showAddInspection, setShowAddInspection] = useState(false);
  const [editingInspection, setEditingInspection] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [inspectionToDelete, setInspectionToDelete] = useState(null);
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const { backendUrl, frontendUrl, formatWithOrdinal } = useContext(AdminContext);
  const dropdownRef = useRef(null);
  const modalRef = useRef(null);
  const deleteDialogRef = useRef(null);

  useEffect(() => {
    fetchInspections();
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
      if (showAddInspection && modalRef.current && !modalRef.current.contains(e.target)) {
        setShowAddInspection(false);
        setEditingInspection(null);
      }
      if (showDeleteConfirm && deleteDialogRef.current && !deleteDialogRef.current.contains(e.target)) {
        setShowDeleteConfirm(false);
        setInspectionToDelete(null);
      }
    };

    if (showAddInspection || showDeleteConfirm) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showAddInspection, showDeleteConfirm]);

  const fetchInspections = async () => {
    try {
      setLoading(true);
      const res = await axios.get(backendUrl + '/api/user/get-inspections');
      if (res.data.success) {
        setInspections(res.data.inspections);
        setFiltered(res.data.inspections);
        setCurrentPage(1); // reset to first page on data load
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching inspections:', error);
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setLoading(true);
    setTimeout(() => {
      const results = inspections.filter((item) =>
        item.car.owner.name?.toLowerCase().includes(value.toLowerCase())
      );
      setFiltered(results);
      setCurrentPage(1); // reset page on new search
      setLoading(false);
    }, 300);
  };

  const openEditModal = (inspection) => {
    setEditingInspection(inspection);
    setShowAddInspection(true);
    setOpenDropdownId(null);
  };

  const openDeleteDialog = (inspection) => {
    setInspectionToDelete(inspection);
    setShowDeleteConfirm(true);
    setOpenDropdownId(null);
  };

  const confirmDelete = async () => {
    if (!inspectionToDelete) return;
    try {
      const res = await axios.delete(`${backendUrl}/api/user/delete-inspection/${inspectionToDelete._id}`);
      if (res.data.success) {
        toast.success('Inspection deleted');
        setShowDeleteConfirm(false);
        setInspectionToDelete(null);
        fetchInspections();
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(error.message);
    }
  };

  const onInspectionSaved = () => {
    setShowAddInspection(false);
    setEditingInspection(null);
    fetchInspections();
  };

  // Calculate pagination
  const pageCount = Math.ceil(filtered.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedInspections = filtered.slice(startIndex, startIndex + rowsPerPage);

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
            setEditingInspection(null);
            setShowAddInspection(true);
          }}
          className='bg-red-600 text-white text-sm px-10 py-2 rounded-full cursor-pointer ml-4'
        >
          + Do New Inspection
        </button>
      </div>

      <table className="min-w-full bg-white shadow-lg border rounded text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            {['SR No.', 'Client', 'Inspection No.', 'Car', 'Date', 'Done By', 'Link', 'Action'].map((heading, idx) => (
              <th key={idx} className="px-4 py-2 text-left whitespace-nowrap">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedInspections.map((item, idx) => (
            <tr key={item._id} className="border-t hover:bg-gray-50 relative">
              <td className="px-4 py-2 text-blue-600 font-semibold">{item.srNo || startIndex + idx + 1}</td>
              <td className="px-4 py-2">{item?.car?.owner?.name || 'N/A'}</td>
              <td className="px-4 py-2">{item.inspectionNumber}</td>
              <td className="px-4 py-2">{item?.car?.make || 'N/A'} {item?.car?.model || ''} {item?.car?.plateNo || ''}</td>
              <td className="px-4 py-2">{formatWithOrdinal(item.createdAt)}</td>
              <td className="px-4 py-2">{item?.user?.name || 'N/A'}</td>
              <td
                className="px-4 py-2 text-blue-500 cursor-pointer hover:underline"
                onClick={() => {
                  const url = `${frontendUrl}/${item._id}`;
                  const messageText = `Hi from Car Giants: ${url}`;
                  const encodedMessage = encodeURIComponent(messageText);

                  navigator.clipboard.writeText(url);
                  toast.success("Link copied to clipboard");

                  const rawPhone = item?.car?.owner?.phone;

                  if (!rawPhone) {
                    toast.error("Owner phone number not available.");
                    return;
                  }

                  let formattedPhone = rawPhone.trim();

                  // Normalize to international format
                  if (/^07\d{8}$/.test(formattedPhone)) {
                    formattedPhone = '254' + formattedPhone.slice(1);
                  } else if (formattedPhone.startsWith('+')) {
                    formattedPhone = formattedPhone.slice(1);
                  }

                  // Final validation
                  if (!/^2547\d{8}$/.test(formattedPhone)) {
                    toast.error("Invalid phone number format.");
                    return;
                  }

                  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodedMessage}`;
                  window.open(whatsappUrl, '_blank');
                }}
              >
                Share Link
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
          ))}
          {!loading && filtered.length === 0 && (
            <tr>
              <td colSpan={8} className='text-center text-red-600 py-4'>No results found</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination Controls */}
      {pageCount > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="px-3 py-1 rounded border disabled:opacity-50"
          >
            Prev
          </button>

          {[...Array(pageCount)].map((_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`px-3 py-1 rounded border ${pageNum === currentPage ? 'bg-red-600 text-white' : ''}`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            disabled={currentPage === pageCount}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="px-3 py-1 rounded border disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {showAddInspection && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999] p-0 sm:p-8">
          <div
            ref={modalRef}
            className="bg-white w-full h-full overflow-y-auto shadow-xl rounded-none p-4 sm:p-6 relative"
          >
            <button
              onClick={() => {
                setShowAddInspection(false);
                setEditingInspection(null);
              }}
              className="absolute top-4 right-4 text-gray-600 hover:text-black z-10"
            >
              <IoClose size={24} />
            </button>
            <AddInspection inspection={editingInspection} editing={!!editingInspection} onClose={onInspectionSaved} />
          </div>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[1000] p-2">
          <div
            ref={deleteDialogRef}
            className="bg-white rounded shadow-lg p-6 w-full max-w-xs text-center"
          >
            <p className="mb-4 font-semibold text-lg">Confirm Delete</p>
            <p className="mb-6 text-sm">Are you sure you want to delete?</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setInspectionToDelete(null);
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

export default Inspections;
