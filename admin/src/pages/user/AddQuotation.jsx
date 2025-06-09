import React, { useEffect, useState, useContext } from 'react';
import Select from 'react-select';
import axios from 'axios';
import { AdminContext } from '../../context/AdminContext';
import { FaRegTrashAlt } from "react-icons/fa";
import { UserContext } from '../../context/UserContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import QuoteView from './QuoteView';

const AddQuotation = ({ quotation, onSave, fetchQuotations }) => {
  const isEditMode = Boolean(quotation);
  const { backendUrl,aToken } = useContext(AdminContext);
  const { dToken } = useContext(UserContext);

  const [clients, setClients] = useState([]);
  const [cars, setCars] = useState([]);
  const [selectedClient, setSelectedClient] = useState('');
  const [selectedCar, setSelectedCar] = useState('');
  const [quotationNumber, setQuotationNumber] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [items, setItems] = useState([]);
  const [vatChecked, setVatChecked] = useState(false);
  const navigate = useNavigate();
  const [showQuote, setShowQuote] = useState(false);
  const [lastQuoteId, setLastQuoteId] = useState(null);

  useEffect(() => {
    fetchClients();
    if (isEditMode && quotation) {
      setSelectedClient(quotation.client);
      setSelectedCar(quotation.car);
      setQuotationNumber(quotation.quotationNumber);
      setDate(quotation.date);
      setItems(quotation.items);
      const hasVat = parseFloat(quotation.total) > quotation.items.reduce((sum, item) => sum + (parseFloat(item.unitPrice || 0) * parseFloat(item.quantity || 0)), 0);
      setVatChecked(hasVat);
    }
  }, [quotation]);

  useEffect(() => {
    if (selectedClient) {
      axios.get(`${backendUrl}/api/user/get-client-cars?clientId=${selectedClient._id}`).then((res) => setCars(res.data.cars));
    }
  }, [selectedClient]);

  const fetchClients = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/user/get-clients`,{headers:{aToken}});
      if (res.data.success) setClients(res.data.clients);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const addItem = () => {
    setItems([...items, { item: '', unitPrice: '', quantity: '', subTotal: 0 }]);
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;
    const unitPrice = parseFloat(updatedItems[index].unitPrice) || 0;
    const quantity = parseFloat(updatedItems[index].quantity) || 0;
    updatedItems[index].subTotal = unitPrice * quantity;
    setItems(updatedItems);
  };

  const handleDeleteItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
  };

  const total = items.reduce((sum, item) => sum + item.subTotal, 0);
  const vat = vatChecked ? total * 0.16 : 0;

  const resetForm = () => {
    setSelectedClient('');
    setSelectedCar('');
    setQuotationNumber('');
    setDate(new Date().toISOString().split('T')[0]);
    setItems([]);
    setVatChecked(false);
  };

  const handleSubmit = async () => {
    const payload = {
      client: selectedClient,
      car: selectedCar,
      quotationNumber,
      date,
      items,
      total: total + vat,
    };

    try {
      if (isEditMode) {
        console.log(`here is it :${quotation._id}`)
        const res = await axios.put(`${backendUrl}/api/user/update-quotation/${quotation._id}`, payload, { headers: { aToken } });
        if (res.data.success) {
          fetchQuotations();
          toast.success('Quotation updated successfully');
          setLastQuoteId(res.data.data._id);
          setShowQuote(true);
          {/*   onSave();*/ }
        }
      } else {
        const res = await axios.post(`${backendUrl}/api/user/add-quotation`, payload, { headers: { aToken } });
        if (res.data.success) {
          fetchQuotations();
          toast.success('Quotation created successfully');
          setLastQuoteId(res.data.quotation._id);
          setShowQuote(true);
          resetForm();
          {/*   onSave();*/ }


        }
      }
    } catch (error) {
      console.error("Error submitting quotation:", error);
      toast.error("An error occurred while submitting the quotation.");
    }
  };


  return (
    <div className="w-full max-w-7xl mx-auto p-4 max-h-[100vh] overflow-y-auto overflow-x-hidden">
      <h2 className="text-xl font-bold mb-4">{isEditMode ? 'Edit Quotation' : 'Quotation'}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block font-medium mb-1">Client</label>
          <Select
            options={clients.map(client => ({ value: client._id, label: client.name }))}
            value={clients.find(c => c._id === selectedClient._id) ? { value: selectedClient._id, label: clients.find(c => c._id === selectedClient._id)?.name } : null}
            onChange={(selected) => setSelectedClient(selected?.value || '')}
            placeholder="Select client"
            isClearable
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Vehicle</label>
          <Select
            options={cars.map(car => ({ value: car._id, label: `${car.make} ${car.model} ${car.plateNo}` }))}
            value={cars.find(c => c._id === selectedCar) ? { value: selectedCar, label: `${cars.find(c => c._id === selectedCar)?.make} ${cars.find(c => c._id === selectedCar)?.model} ${cars.find(c => c._id === selectedCar)?.plateNo}` } : null}
            onChange={(selected) => setSelectedCar(selected?.value || '')}
            placeholder="Select vehicle"
            isClearable
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded p-2"
          />
        </div>
      </div>


      <button onClick={addItem} type="button" className="bg-blue-500 text-white px-4 py-2 rounded mb-4">
        + Add Item
      </button>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-2">Item</th>
                <th className="p-2">Unit Price (KES)</th>
                <th className="p-2">Quantity</th>
                <th className="p-2">SubTotal (KES)</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index} className="bg-white border-b">
                  <td><input className="p-2 border w-full" value={item.item} onChange={(e) => handleItemChange(index, 'item', e.target.value)} /></td>
                  <td><input type="number" className="p-2 border w-full" value={item.unitPrice} onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)} /></td>
                  <td><input type="number" className="p-2 border w-full" value={item.quantity} onChange={(e) => handleItemChange(index, 'quantity', e.target.value)} /></td>
                  <td><input className="p-2 border w-full bg-gray-100" readOnly value={item.subTotal.toFixed(2)} /></td>
                  <td><div className="flex justify-center items-center h-full"><button onClick={() => handleDeleteItem(index)} className="text-red-500"><FaRegTrashAlt /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="w-full lg:w-80 shrink-0 bg-green-500 text-white p-4 rounded">
          <p className="text-xl font-bold">KES {(total + vat).toFixed(2)}</p>
          <p className="text-sm mt-1">Sub Total (KES): {total.toFixed(2)}</p>
          <p className="text-sm">16 % VAT (KES): {vat.toFixed(2)}</p>
          <div className="flex items-center space-x-2 mt-2">
            <input type="checkbox" checked={vatChecked} onChange={() => setVatChecked(!vatChecked)} />
            <label>VAT</label>
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <button onClick={handleSubmit} type="button" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
          {isEditMode ? 'Update Quotation' : 'Submit'}
        </button>
      </div>

      {showQuote && lastQuoteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999] p-0 sm:p-8">

          <QuoteView quoteId={lastQuoteId} onClose={() => setShowQuote(false)} />


        </div>

      )}

      {/*
            {showQuote && lastQuoteId && (
        <QuoteView quoteId={lastQuoteId} onClose={() => setShowQuote(false)} />
      )}
            */}




    </div>
  );
};

export default AddQuotation;
