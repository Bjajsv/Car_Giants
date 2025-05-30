import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AdminContext } from '../../context/AdminContext';
import { toast } from 'react-toastify';
import { UserContext } from '../../context/UserContext';

const AddClient = ({ editData, refreshClients, onSave }) => {
    const { backendUrl, aToken } = useContext(AdminContext);
    const { dToken } = useContext(UserContext);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
    });

    useEffect(() => {
        if (editData) {
            setFormData({
                name: editData.name || '',
                email: editData.email || '',
                phone: editData.phone || '',
            });
        } else {
            setFormData({
                name: '',
                email: '',
                phone: '',
            });
        }
    }, [editData]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === 'checkbox' ? checked : value;
        setFormData((prev) => ({ ...prev, [name]: newValue }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = editData
                ? `${backendUrl}/api/user/update-client/${editData._id}`
                : `${backendUrl}/api/user/add-client`;

            const method = editData ? axios.put : axios.post;

            const res = await method(url, formData, { headers: { aToken } });
            if (res.data.success) {
                toast.success(`Client ${editData ? 'updated' : 'created'} successfully`);
                onSave();
                refreshClients();
            } else {
                toast.error(res.data.message || 'Operation failed');
            }
        } catch (err) {
            toast.error(err.response?.data?.message || err.message);
        }
    };

    return (
        <div className="w-full px-4 py-6 sm:px-6 md:px-8">
            <form
                onSubmit={handleSubmit}
                className="space-y-6 max-w-lg w-full mx-auto"
            >
                <div>
                    <label className="block text-sm font-semibold mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full border px-3 py-2 rounded shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold mb-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full border px-3 py-2 rounded shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold mb-1">Phone</label>
                    <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full border px-3 py-2 rounded shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                    />
                </div>

                <button
                    type="submit"
                    className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition"
                >
                    {editData ? 'Update Client' : 'Add Client'}
                </button>
            </form>
        </div>
    );
};

export default AddClient;
