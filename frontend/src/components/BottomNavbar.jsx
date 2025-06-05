import { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPhoneAlt } from "react-icons/fa";
import { useParams } from 'react-router-dom';
import axios from 'axios'
import { ClientContext } from '../context/ClientContext';
import { ClipLoader } from 'react-spinners';
import { FaRegCheckSquare } from "react-icons/fa";
import { FaCircleExclamation } from "react-icons/fa6";
import QuoteView from '../pages/QuoteView';
import { IoClose } from 'react-icons/io5';
import { toast } from 'react-toastify';

const BottomNavbar = () => {

    const [isOpen, setIsOpen] = useState(false);
    const dialogRef = useRef(null);
    const navigate = useNavigate();
    const { id } = useParams()
    const { backendUrl } = useContext(ClientContext);
    const [inspection, setInspection] = useState(null)
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showQuote, setShowQuote] = useState(false);
    const [quoteId, setQuoteId] = useState(null);


    useEffect(() => {
        const fetchInspection = async () => {
            try {
                const res = await axios.get(`${backendUrl}/api/client/get-inspection/${id}`);
                if (res.data.success) {
                    setInspection(res.data.inspection);
                    if (res.data.quotation) {
                        setQuoteId(res.data.quotation._id);
                    } else {
                        setQuoteId(null);
                    }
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

    if (loading) return <div className="flex justify-center mt-10"><ClipLoader /></div>;



    return (
        <>
            <div className="fixed bottom-0 w-full z-10 bg-white shadow-[0_2px_5px_rgba(0,0,0,0.1)] border-t border-gray-300 px-4 py-4 md:px-10 md:py-5">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                    <a
                        href="tel:+254711229429"
                        className="flex  justify-center gap-2 px-4 py-2 text-sm md:text-base border border-[#ccc] rounded bg-white cursor-pointer w-full md:w-auto"
                    >
                        <FaPhoneAlt className="phone-icon" />
                        <span>Call Us</span>
                    </a>


                    <button
                        onClick={() => {
                            if (!quoteId) {
                                 toast.error('No quote yet');
                            } else {
                                setShowQuote(true);
                            }
                        }}
                        className="bg-black text-white flex items-center justify-center px-5 py-3 rounded cursor-pointer w-full md:w-auto text-sm md:text-base"
                    >
                        View Quote
                    </button>


                    <button
                        onClick={() => setIsOpen(true)}
                        className="bg-black text-white flex items-center justify-center px-5 py-3 rounded cursor-pointer w-full md:w-auto text-sm md:text-base"
                    >
                        Overall Inspection Report
                    </button>
                </div>
            </div>



            {/*-----Overall Inspection Report Dialog -----*/}

            {isOpen && (
                <div>
                    <div className="fixed top-0 left-0 w-screen h-screen bg-black/40 flex justify-center items-center z-[999]" >
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-gray-600 hover:text-black z-10 sm:hidden"
                        >
                            <IoClose size={30} />
                        </button>

                        <div className="relative w-full max-w-[1000px] max-h-[100vh] sm:max-h-[80vh] overflow-y-auto p-5 bg-[#f4f4f4] shadow-[0_10px_30px_rgba(0,0,0,0.2)] rounded-none"
                            ref={dialogRef}>
                            <h2>Multi-point vehicle inspection report </h2>
                            <p className='font-semibold text-lg'>{inspection.car.year} {inspection.car.make} {inspection.car.model}</p>
                            <div className='video-wrapper'>
                                <video controls>
                                    <source src={inspection.inspectionVideo} type='video/mp4' />
                                    inspection video
                                </video>
                            </div>

                            <div className="flex flex-col lg:flex-row lg:justify-between">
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


                                        {inspection.inspection25 > 2 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">LF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection25}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">LF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection25}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                        {inspection.inspection26 > 2 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">RF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection26}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">RF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection26}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                        {inspection.inspection27 > 2 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">LR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection27}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">LR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection27}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                        {inspection.inspection28 > 2 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">RR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection28}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">RR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection28}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }


                                        {inspection.inspection29 > 2 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">Spare Tire (if applicable)</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection29}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">Spare Tire (if applicable)</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection29}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }


                                        {(inspection.inspection30 <= 34 && inspection.inspection30 >= 30) ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">LF/RF Tire Pressure</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection30}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">LF/RF Tire Pressure</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection30}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                        {(inspection.inspection31 <= 34 && inspection.inspection31 >= 30) ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">LR/RR Tire Pressure</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection31}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">LR/RR Tire Pressure</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection31}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }





                                    </div>

                                    <div className="tread-container">
                                        <h2> Abnormal Wear Patterns of Tires</h2>
                                        <hr />


                                        {inspection.inspection32 > 3 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">LF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection32}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">LF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection32}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                        {inspection.inspection33 > 3 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">RF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection32}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">RF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection32}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                        {inspection.inspection34 > 3 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">LR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection34}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">LR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection34}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                        {inspection.inspection35 > 3 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">RR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection35}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">RR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection35}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                    </div>

                                    <div className="tread-container">
                                        <h2> Check Brake Linings (measured <br /> in millimeters)</h2>
                                        <hr />


                                        {inspection.inspection36 > 3.2 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">LF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection36}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">LF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection36}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                        {inspection.inspection37 > 3.2 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">RF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection37}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">RF</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection37}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                        {inspection.inspection38 > 3.2 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">LR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection38}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">LR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection38}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                        {inspection.inspection39 > 3.2 ? (
                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between  gap-3">
                                                    <FaRegCheckSquare className="text-green-600 text-[1.3rem] mt-[3px]" />
                                                    <div className="font-medium text-lg">RR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection39}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Passed</div>
                                            </div>

                                        ) :

                                            <div className="flex flex-col items-start mb-[1.2rem]">
                                                <div className="flex justify-between gap-3">
                                                    <FaCircleExclamation className="h-[24px] w-[24px] text-red-500" />
                                                    <div className="font-medium text-lg">RR</div>
                                                    <input
                                                        type="number"
                                                        className="w-[40px] border-0 border-b-[1.5px] border-b-[#999] bg-transparent text-center text-lg text-black outline-none"
                                                        defaultValue={inspection.inspection39}
                                                        readOnly
                                                        aria-label="LF"
                                                    />
                                                </div>
                                                <div className="text-[0.85rem] text-[#ccc] mt-1 ml-7">Failed</div>
                                            </div>

                                        }

                                    </div>


                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            )
            }

            {/*-----Quote View  Dialog with download PDF option -----*/}
            {showQuote && quoteId && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999] p-0 sm:p-8">

                    <QuoteView quoteId={quoteId} onClose={() => setShowQuote(false)} />


                </div>

            )}
        </>

    )
}

export default BottomNavbar
