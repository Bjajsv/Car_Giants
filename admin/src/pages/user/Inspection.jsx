import React, { useState } from 'react';

const radioItems = [
  'Bulbs and lights',
  'Windshield Washer Spray / Wiper Operation / Wiper Blades / Including Rear (if applicable)',
  'Windshield / Window Condition',
  'Upholstery / Carpet / Floor Mats / Mirrors / Trim',
  'Emergency Brake Adjustment',
  'Horn Operation',
  'Fuel Tank Cap Gasket',
  'Clutch Operation (if equipped)',
  'Cabin/HEPA Filter (if equipped)',
  'Battery Terminals / Cables / Mountings',
  'Check Condition of Battery (Storage Capacity Test if Applicable)',
  'Fluids: Oil / Coolant / Power Steering / Brake Fluid / Washer',
  'Engine Air Filter',
  'Belts / Tensioners (condition and adjustment)',
  'Cooling System Hoses / Heater Hoses / Air Conditioning Hoses and Connections',
  'Radiator Core / Air Conditioning Condenser (if equipped)',
  'Shock Absorbers / Suspension',
  'Steering Gear Box / Linkage and Boots / Ball Joints / Dust Covers',
  'Muffler / Exhaust Pipes / Mountings',
  'Engine Oil and/or Fluid Leaks',
  'Drive Shaft Boots / Constant Velocity Boots / U-joints / Transmission Linkage (if equipped)',
  'Transmission / Differential / Transfer Case (Check Fluid Level, Fluid Condition and Fluid Leaks)',
  'Fuel Lines and Connections / Fuel Tank Band / Fuel Tank Vapor Vent System Hoses',
  'Inspect Nuts and Bolts on Body Chassis'
];


const textFields = [
  'LF',
  'RF',
  'LR',
  'RR',
  'Spare tire (if applicable)',
  'LF/RF Tire Pressure',
  'R/RR Tire Pressure',
  'LF (Abnormal Wear Pattern)',
  'RF (Abnormal Wear Pattern)',
  'LR (Abnormal Wear Pattern)',
  'RR (Abnormal Wear Pattern)',
  'LF Brake Lining (mm)',
  'RF Brake Lining (mm)',
  'LR Brake Lining (mm)',
  'RR Brake Lining (mm)'
];

const Inspection = () => {
  const [radios, setRadios] = useState(radioItems.map(() => 'passed'));
  const [texts, setTexts] = useState(textFields.map(() => ''));
  const [videoFile, setVideoFile] = useState(null);

  const handleRadioChange = (index, value) => {
    const updated = [...radios]; updated[index] = value; setRadios(updated);
  };

  const handleTextChange = (index, e) => {
    const updated = [...texts]; updated[index] = e.target.value; setTexts(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    radios.forEach((val, idx) => formData.append(`radios[${idx}]`, val));
    texts.forEach((val, idx) => formData.append(`texts[${idx}]`, val));
    if (videoFile) formData.append('video', videoFile);
    console.log('Submitted', { radios, texts, videoFile });
  };

  const renderRadios = (label, idx) => (
    <div key={idx} className="flex flex-col mb-4">
      <span className="text-gray-700">{label}</span>
      <div className="flex space-x-6 mt-1">
        <label className="inline-flex items-center">
          <input
            type="radio"
            name={`radio-${idx}`}
            value="passed"
            checked={radios[idx] === 'passed'}
            onChange={() => handleRadioChange(idx, 'passed')}
            className="form-radio h-4 w-4 text-green-600"
          />
          <span className="ml-2 text-green-600">Passed</span>
        </label>
        <label className="inline-flex items-center">
          <input
            type="radio"
            name={`radio-${idx}`}
            value="failed"
            checked={radios[idx] === 'failed'}
            onChange={() => handleRadioChange(idx, 'failed')}
            className="form-radio h-4 w-4 text-red-600"
          />
          <span className="ml-2 text-red-600">Failed</span>
        </label>
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="m-5 w-full max-w-4xl mx-auto">
      <h2 className="mb-4 text-2xl font-semibold">  Do Inspection</h2>
      <div className="bg-white p-6 border rounded max-h-[70vh] overflow-y-auto space-y-6">
        {/* Interior/Exterior Section */}
        <div>
          <h3 className="underline text-lg font-medium mb-4"> Interior/Exterior</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {radioItems.slice(0, 9).map((label, idx) => renderRadios(label, idx))}
          </div>
        </div>

        {/* Battery Performance Section */}
        <div>
          <h3 className="underline text-lg font-medium mb-4">Battery Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {radioItems.slice(9, 11).map((label, i) => renderRadios(label, i + 9))}
          </div>
        </div>

        {/* Under Hood Section */}
        <div>
          <h3 className="underline text-lg font-medium mb-4">Under Hood</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {radioItems.slice(11, 16).map((label, i) => renderRadios(label, i + 11))}
          </div>
        </div>

        {/* Under Vehicle Section */}
        <div>
          <h3 className="underline text-lg font-medium mb-4">Under Vehicle</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {radioItems.slice(16, 24).map((label, i) => renderRadios(label, i + 16))}
          </div>
        </div>

        {/* Text inputs with sections */}
        <div>
          <h3 className="underline text-lg font-medium mb-4">Tread Depth (measured in 1/32"')</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {textFields.slice(0, 5).map((label, idx) => (
              <div key={idx} className="flex flex-col mb-4">
                <label className="text-gray-700 mb-1">{label}</label>
                <input
                  type="text"
                  value={texts[idx]}
                  onChange={(e) => handleTextChange(idx, e)}
                  className="border rounded px-3 py-2"
                  placeholder={label}
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="underline text-lg font-medium mb-4">Abnormal Wear Pattern of Tires</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {textFields.slice(5, 11).map((label, i) => (
              <div key={i + 5} className="flex flex-col mb-4">
                <label className="text-gray-700 mb-1">{label}</label>
                <input
                  type="text"
                  value={texts[i + 5]}
                  onChange={(e) => handleTextChange(i + 5, e)}
                  className="border rounded px-3 py-2"
                  placeholder={label}
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="underline text-lg font-medium mb-4">Check Brake Linings (measured in millimeters)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {textFields.slice(11).map((label, i) => (
              <div key={i + 11} className="flex flex-col mb-4">
                <label className="text-gray-700 mb-1">{label}</label>
                <input
                  type="text"
                  value={texts[i + 11]}
                  onChange={(e) => handleTextChange(i + 11, e)}
                  className="border rounded px-3 py-2"
                  placeholder={label}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Video upload */}
        <div>
          <label className="block mb-2 text-gray-700">Upload Video</label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideoFile(e.target.files[0])}
            className="block"
          />
          {videoFile && <p className="mt-2 text-sm text-gray-600">Selected: {videoFile.name}</p>}
        </div>

        <button type="submit" className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded">
          Submit Inspection
        </button>
      </div>
    </form>
  );
}


 export default Inspection