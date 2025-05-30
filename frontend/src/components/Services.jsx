import { IoCheckmarkCircle } from "react-icons/io5";
import { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRegCheckSquare } from "react-icons/fa";
import { FaExclamationCircle } from "react-icons/fa";
import { useParams } from 'react-router-dom';
import { ClientContext } from '../context/ClientContext';
import { ClipLoader } from 'react-spinners';
import { FaCircleExclamation } from "react-icons/fa6";
import axios from 'axios'

const Services = () => {

    const [isOpen, setIsOpen] = useState(false);
    const dialogRef = useRef(null);
    const navigate = useNavigate();
    const { id } = useParams()
    const { backendUrl } = useContext(ClientContext);
    const [inspection, setInspection] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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

    useEffect(() => {
        const fetchInspection = async () => {
            try {
                const res = await axios.get(`${backendUrl}/api/client/get-inspection/${id}`);
                if (res.data.success) {
                    setInspection(res.data.inspection);
                } else {
                    setError(res.data.message || 'Failed to fetch inspection');
                }
            } catch (err) {
                console.error(err);
                setError('Server error while fetching inspection');
            } finally {
                setLoading(false);
            }
        };

        fetchInspection();
    }, [backendUrl, id]);



    if (loading) return <div className="flex justify-center mt-10"><ClipLoader /></div>;
    if (error) return <div className="text-red-500 text-center mt-10">{error}</div>;
    if (!inspection) return null;



    return (
        <>
            <div className='content'>
                <div className="card-container">
                    <div className="card">
                        <div className="items-center">
                            <IoCheckmarkCircle className="w-[55px] h-[55px]" />
                            <h3 className="text-4xl font-bold">Services Approved</h3>
                            <p className="text-2xl">4 of 8 services approved</p>
                        </div>
                        <hr />
                        <div className="flex-container">
                            <div>
                                <h3>Next Steps</h3>
                                <p>Your vehicle is now being serviced. Once your vehicle services is completed your <br /> advisor will contact you.</p>
                            </div>

                            <div>
                                <button className=" estimate-button">Service estimate (PDF)</button>
                                <br />
                                <button onClick={() => setIsOpen(true)} className=" overall-report-btn">Overall inspection <br /> report</button>
                            </div>

                        </div>
                    </div>

                    <div className="card">
                        <h3>Requested Service</h3>
                        <hr />
                        <p>Related requested service</p>
                        <p>During our Multi-Point Inspection we found additional services your vehicle may require.</p>
                    </div>
                    <div className="card">
                        <h3>Requested Service</h3>
                        <hr />
                        <p>Related requested service</p>
                        <p>During our Multi-Point Inspection we found additional services your vehicle may require.</p>
                    </div>
                    <div className="card">
                        <h3>Requested Service</h3>
                        <hr />
                        <p>Related requested service</p>
                        <p>During our Multi-Point Inspection we found additional services your vehicle may require.</p>
                    </div>
                    <div className="card">
                        <h3>Requested Service</h3>
                        <hr />
                        <p>Related requested service</p>
                        <p>During our Multi-Point Inspection we found additional services your vehicle may require.</p>
                    </div>

                    <div className="card">
                        <div>
                            <div className='failed-icon'>!</div>
                            <h3>Needs immediate attention</h3>
                        </div>
                        <hr />
                        <p>Recommended service</p>
                        <p>During our Multi-Point Inspection we found additional services your vehicle may require.</p>
                        <p>$550.94</p>
                        <p>Customer approved on 3/28/2015 at 4:11PM</p>
                    </div>

                    <div className="card">
                        <div>
                            <div className='failed-icon'>!</div>
                            <h3>Needs immediate attention</h3>
                        </div>
                        <hr />
                        <p>Recommended service</p>
                        <p>During our Multi-Point Inspection we found additional services your vehicle may require.</p>
                        <p>$550.94</p>
                        <p>Customer approved on 3/28/2015 at 4:11PM</p>
                    </div>

                    <div className="card">
                        <div>
                            <div className='failed-icon'>!</div>
                            <h3>Needs immediate attention</h3>
                        </div>
                        <hr />
                        <p>Recommended service</p>
                        <p>During our Multi-Point Inspection we found additional services your vehicle may require.</p>
                        <p>$550.94</p>
                        <p>Customer approved on 3/28/2015 at 4:11PM</p>
                    </div>

                    <div className="card">
                        <div>
                            <div className='failed-icon'>!</div>
                            <h3>Needs immediate attention</h3>
                        </div>
                        <hr />
                        <p>Recommended service</p>
                        <p>During our Multi-Point Inspection we found additional services your vehicle may require.</p>
                        <p>$550.94</p>
                        <p>Customer approved on 3/28/2015 at 4:11PM</p>
                    </div>
                </div>
            </div>

            {/*-----Overall Inspection Report Dialog -----*/}

            {isOpen && (
                <div>
                    <div className="overlay">
                        <div className="dialog-box" ref={dialogRef}>
                            <h2>Multi-point vehicle inspection report </h2>
                            <p>{inspection.car.year} {inspection.car.make} {inspection.car.model}</p>
                            <div className='video-wrapper'>
                                <video controls>
                                    <source src={inspection.inspectionVideo} type='video/mp4' />
                                    inspection video
                                </video>
                            </div>

                            <div className="flex-container">
                                <div>
                                    <div className="checklist-container">
                                        <p> Interior / Exterior</p>
                                        <hr />
                                        {inspection.inspection1 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Bulbs and Lights</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Bulbs and Lights</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        {inspection.inspection2 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Windshield Washer Spray / Wiper Operation / <br />Wiper Blades / Including Rear (if applicable)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Windshield Washer Spray / Wiper Operation / <br />Wiper Blades / Including Rear (if applicable)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }


                                        {inspection.inspection3 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Windshield / Window Condition</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Windshield / Window Condition</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }


                                        {inspection.inspection4 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Upholstery / Carpet / Floor Mats / Mirrors / Trim</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Upholstery / Carpet / Floor Mats / Mirrors / Trim</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        {inspection.inspection5 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Emergency Brake Adjustment</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Emergency Brake Adjustment</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        {inspection.inspection6 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Horn Operation</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Horn Operation</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        {inspection.inspection7 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Fuel Tank Cap Gasket</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Fuel Tank Cap Gasket</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        {inspection.inspection8 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Clutch Operation (if equipped)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Clutch Operation (if equipped)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        {inspection.inspection9 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Cabin/HEPA Filter (if equipped)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Cabin/HEPA Filter (if equipped)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                    </div>

                                    <div className="checklist-container">
                                        <p> Battery Perfomance</p>
                                        <hr />

                                        {inspection.inspection10 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Battery Terminals / Cables / Mountings</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Battery Terminals / Cables / Mountings</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        
                                        {inspection.inspection11 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Check Condition of Battery (Storage Capacity Test if <br /> Applicable)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Check Condition of Battery (Storage Capacity Test if <br /> Applicable)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                    </div>

                                    <div className="checklist-container">
                                        <p> Under Hood</p>
                                        <hr />

                                        {inspection.inspection12 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Fluids: Oil / Coolant / Power Steering / Brake Fluid / Washer</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Fluids: Oil / Coolant / Power Steering / Brake Fluid / Washer</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        
                                        {inspection.inspection13 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Engine Air Filter</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Engine Air Filter</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        
                                        {inspection.inspection14 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Belts / Tensioners (condition and adjustment)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Belts / Tensioners (condition and adjustment)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                          {inspection.inspection15 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Cooling System Hoses / Heater Hoses / Air  Conditioning <br /> Hoses and Connections</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Cooling System Hoses / Heater Hoses / Air  Conditioning<br /> Hoses and Connections</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                          {inspection.inspection16 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Radiator Core / Air Conditioning Condenser (if <br />equipped)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Radiator Core / Air Conditioning Condenser (if <br />equipped)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                    </div>

                                     <div className="checklist-container">
                                        <p> Under Vehicle</p>
                                        <hr />

                                        {inspection.inspection17 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Shock Absorbers / Suspension</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Shock Absorbers / Suspension</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        
                                        {inspection.inspection18 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Steering Gear Box / Linkage and Boots / Ball Joints / <br /> Dust Covers</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Steering Gear Box / Linkage and Boots / Ball Joints / <br /> Dust Covers</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        
                                        {inspection.inspection19 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Muffler / Exhaust Pipes / Mountings</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Muffler / Exhaust Pipes / Mountings</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                          {inspection.inspection20 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Engine Oil and/or Fluid Leaks</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Engine Oil and/or Fluid Leaks</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                          {inspection.inspection21 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Drive Shaft Boots / Constant Velocity Boots / U- <br />joints / Transmission Linkage (if equipped)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Drive Shaft Boots / Constant Velocity Boots / U- <br />joints / Transmission Linkage (if equipped)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                         {inspection.inspection22 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Transmission / Differential / Transfer Case (Check <br /> Fluid Level, Fluid Condition and Fluid Leaks)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Transmission / Differential / Transfer Case (Check <br /> Fluid Level, Fluid Condition and Fluid Leaks)</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                        {inspection.inspection23 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Fuel Lines and Connections / Fuel Tank Band / Fuel <br /> Tank Vapor Vent System Hoses</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Fuel Lines and Connections / Fuel Tank Band / Fuel <br /> Tank Vapor Vent System Hoses</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                         {inspection.inspection24 === 'passed' ? (
                                            <div className="flex items-start gap-3 mb-5">
                                                <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                <div >
                                                    <div className="text-base font-medium">Inspect Nuts and Bolts on Body Chassis</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">passed</p>
                                                </div>
                                            </div>
                                        ) :

                                            <div className="flex items-start gap-3 mb-5">
                                                <FaCircleExclamation className='h-[24px] w-[24px] text-red-500' />
                                                <div >
                                                    <div className="text-base font-medium">Inspect Nuts and Bolts on Body Chassis</div>
                                                    <p className="text-[0.85rem] text-[#ccc]">failed</p>
                                                </div>
                                            </div>

                                        }

                                    </div>

                                </div>

                                <div >

                                    <div className="tread-container">
                                        <h2> Tread Depth(measured in 1/32")</h2>
                                        <hr />

                                        <div className="tread-item">
                                            <FaExclamationCircle className="icon failed-icon" />
                                            <div className="label">LF</div>
                                            <input
                                                type="number"
                                                className="value-input"
                                                defaultValue={3}
                                                readOnly
                                                aria-label='LF'
                                            />
                                            <div className="status-text failed">Failed</div>
                                        </div>


                                    </div>


                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            )
            }
        </>
    )
}

export default Services
