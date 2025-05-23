import React, { useState, useEffect, useContext } from 'react';
import Select from 'react-select';
import { AdminContext } from '../../context/AdminContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { UserContext } from '../../context/UserContext';

const radioItems = [
  'Bulbs and lights', 'Windshield Washer Spray / Wiper Operation / Wiper Blades / Including Rear (if applicable)',
  'Windshield / Window Condition', 'Upholstery / Carpet / Floor Mats / Mirrors / Trim', 'Emergency Brake Adjustment',
  'Horn Operation', 'Fuel Tank Cap Gasket', 'Clutch Operation (if equipped)', 'Cabin/HEPA Filter (if equipped)',
  'Battery Terminals / Cables / Mountings', 'Check Condition of Battery (Storage Capacity Test if Applicable)',
  'Fluids: Oil / Coolant / Power Steering / Brake Fluid / Washer', 'Engine Air Filter',
  'Belts / Tensioners (condition and adjustment)', 'Cooling System Hoses / Heater Hoses / Air Conditioning Hoses and Connections',
  'Radiator Core / Air Conditioning Condenser (if equipped)', 'Shock Absorbers / Suspension',
  'Steering Gear Box / Linkage and Boots / Ball Joints / Dust Covers', 'Muffler / Exhaust Pipes / Mountings',
  'Engine Oil and/or Fluid Leaks', 'Drive Shaft Boots / Constant Velocity Boots / U-joints / Transmission Linkage (if equipped)',
  'Transmission / Differential / Transfer Case (Check Fluid Level, Fluid Condition and Fluid Leaks)',
  'Fuel Lines and Connections / Fuel Tank Band / Fuel Tank Vapor Vent System Hoses',
  'Inspect Nuts and Bolts on Body Chassis'
];

const textFields = [
  'LF', 'RF', 'LR', 'RR', 'Spare tire (if applicable)',
  'LF/RF Tire Pressure', 'R/RR Tire Pressure',
  'LF (Abnormal Wear Pattern)', 'RF (Abnormal Wear Pattern)', 'LR (Abnormal Wear Pattern)', 'RR (Abnormal Wear Pattern)',
  'LF Brake Lining (mm)', 'RF Brake Lining (mm)', 'LR Brake Lining (mm)', 'RR Brake Lining (mm)'
];

const AddInspection = ({ editing = false, inspection = null, onClose }) => {
  const [radios, setRadios] = useState(radioItems.map(() => 'passed'));
  const [texts, setTexts] = useState(textFields.map(() => ''));
  const [videoFile, setVideoFile] = useState(null);
  const [selectedCarId, setSelectedCarId] = useState('');
  const [cars, setCars] = useState([]);
  const { backendUrl, aToken } = useContext(AdminContext);
  const { dToken } = useContext(UserContext);

  useEffect(() => {
    // Fetch cars once on mount
    const fetchCars = async () => {
      try {
        const res = await axios.get(backendUrl + '/api/user/get-cars');
        if (res.data.success) {
          setCars(res.data.cars);
        }
      } catch (error) {
        console.error('Error fetching cars:', error);
      }
    };
    fetchCars();
  }, [backendUrl]);

  useEffect(() => {
    if (editing && inspection) {
      setSelectedCarId(inspection.car || '');

      // Validate and set radios
      const radiosArray =
        Array.isArray(inspection.radios) && inspection.radios.length === radioItems.length
          ? inspection.radios
          : radioItems.map(() => 'passed');
      setRadios(radiosArray);

      // Validate and set texts
      const textsArray =
        Array.isArray(inspection.texts) && inspection.texts.length === textFields.length
          ? inspection.texts
          : textFields.map(() => '');
      setTexts(textsArray);

      // Do NOT set videoFile to anything (keep null to avoid pre-filling file input)
      setVideoFile(null);
    } else {
      // Reset all fields if not editing or no inspection data
      setSelectedCarId('');
      setRadios(radioItems.map(() => 'passed'));
      setTexts(textFields.map(() => ''));
      setVideoFile(null);
    }
  }, [editing, inspection]);

  const handleRadioChange = (index, value) => {
    const updated = [...radios];
    updated[index] = value;
    setRadios(updated);
  };

  const handleTextChange = (index, e) => {
    const updated = [...texts];
    updated[index] = e.target.value;
    setTexts(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('car', selectedCarId);
    radios.forEach((val, idx) => formData.append(`radios[${idx}]`, val));
    texts.forEach((val, idx) => formData.append(`texts[${idx}]`, val));
    if (videoFile) formData.append('videoFile', videoFile);

    try {
      const url = editing
        ? `${backendUrl}/api/user/update-inspection/${inspection._id}`
        : `${backendUrl}/api/user/add-inspection`;
      const method = editing ? 'put' : 'post';
      const headers = { dToken };
      const { data } = await axios({ method, url, data: formData, headers });

      if (data.success) {
        toast.success(data.message);
        if (onClose) onClose();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error('Failed to submit inspection');
    }
  };

  const renderRadios = (label, idx) => (
    <div key={idx} className="grid grid-cols-[minmax(250px,1fr)_auto] items-center gap-4 bg-gray-50 p-3 rounded shadow-sm w-full">
      <span className="text-sm text-gray-800">{label}</span>
      <div className="flex items-center space-x-6">
        <label className="flex items-center space-x-1 text-green-600">
          <input
            type="radio"
            name={`radio-${idx}`}
            value="passed"
            checked={radios[idx] === 'passed'}
            onChange={() => handleRadioChange(idx, 'passed')}
            className="form-radio h-4 w-4"
          />
          <span className="text-sm">Passed</span>
        </label>
        <label className="flex items-center space-x-1 text-red-600">
          <input
            type="radio"
            name={`radio-${idx}`}
            value="failed"
            checked={radios[idx] === 'failed'}
            onChange={() => handleRadioChange(idx, 'failed')}
            className="form-radio h-4 w-4"
          />
          <span className="text-sm">Failed</span>
        </label>
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="mx-4 sm:mx-auto sm:max-w-4xl">
      <h2 className="mb-4 text-2xl font-semibold text-center">
        {editing ? 'Edit Inspection' : 'Do Inspection'}
      </h2>
      <div className="bg-white p-4 sm:p-6 border rounded max-h-[80vh] overflow-y-auto space-y-6">

        {/* Car Selection Dropdown */}
        <div className="mb-4">
          <label className="block mb-1 text-gray-700 font-medium">Select Car</label>
          <Select
            className="w-full"
            options={cars.map((car) => ({
              value: car._id,
              label: `${car.make} ${car.model} ${car.plateNo}`,
            }))}
            value={cars
              .map((car) => ({
                value: car._id,
                label: `${car.make} ${car.model} ${car.plateNo}`,
              }))
              .find((option) => option.value === selectedCarId) || null}
            onChange={(selected) => setSelectedCarId(selected ? selected.value : '')}
            placeholder="-- Choose a Car --"
            isClearable
          />
        </div>

        {/* Sections */}
        <section><h3 className="underline text-lg font-medium mb-3">Interior/Exterior</h3>
          <div className="grid grid-cols-1 gap-4">{radioItems.slice(0, 9).map((label, idx) => renderRadios(label, idx))}</div>
        </section>
        <section><h3 className="underline text-lg font-medium mb-3">Battery Performance</h3>
          <div className="grid grid-cols-1 gap-4">{radioItems.slice(9, 11).map((label, i) => renderRadios(label, i + 9))}</div>
        </section>
        <section><h3 className="underline text-lg font-medium mb-3">Under Hood</h3>
          <div className="grid grid-cols-1 gap-4">{radioItems.slice(11, 16).map((label, i) => renderRadios(label, i + 11))}</div>
        </section>
        <section><h3 className="underline text-lg font-medium mb-3">Under Vehicle</h3>
          <div className="grid grid-cols-1 gap-4">{radioItems.slice(16, 24).map((label, i) => renderRadios(label, i + 16))}</div>
        </section>

        {/* Text Fields */}
        {[{
          title: "Tread Depth (1/32\")", fields: textFields.slice(0, 5), offset: 0
        }, {
          title: "Abnormal Wear Pattern", fields: textFields.slice(5, 11), offset: 5
        }, {
          title: "Brake Lining (mm)", fields: textFields.slice(11), offset: 11
        }].map((section, secIdx) => (
          <section key={secIdx}>
            <h3 className="underline text-lg font-medium mb-3">{section.title}</h3>
            <div className="grid grid-cols-1 gap-4">
              {section.fields.map((label, i) => (
                <div key={i + section.offset} className="flex flex-col">
                  <label className="text-gray-700 mb-1">{label}</label>
                  <input
                    type="text"
                    value={texts[i + section.offset]}
                    onChange={(e) => handleTextChange(i + section.offset, e)}
                    className="border rounded px-3 py-2 w-full"
                    placeholder={label}
                  />
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Video Upload */}
        <div className="mb-4">
          <label className="block mb-1 text-gray-700 font-medium">Upload Video</label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideoFile(e.target.files[0])}
            className="block w-full border border-gray-300 rounded px-3 py-2 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          {videoFile && <p className="mt-2 text-sm text-gray-600">Selected: {videoFile.name}</p>}
        </div>

        <button type="submit" className="w-full sm:w-auto mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded">
          {editing ? 'Update Inspection' : 'Submit Inspection'}
        </button>
      </div>
    </form>
  );
};

export default AddInspection;
