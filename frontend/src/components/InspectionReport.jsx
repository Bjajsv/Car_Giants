import React, { useEffect, useState, useContext } from 'react';
import { FaRegCheckSquare } from "react-icons/fa";
import { TbAlertTriangle } from "react-icons/tb";
import { FaExclamationTriangle } from "react-icons/fa";
import { FaCircleExclamation } from "react-icons/fa6";
import { useParams } from 'react-router-dom';
import axios from 'axios'
import { ClientContext } from '../context/ClientContext';
import { ClipLoader } from 'react-spinners';

const InspectionReport = () => {

    const { id } = useParams();
    const { backendUrl } = useContext(ClientContext);
    const [inspection, setInspection] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');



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
        <div className='overflow-y-auto pt-[140px] px-4 pb-[80px] bg-[#f9f9f9] mb-36'>
            <div className='bg-white p-4 rounded-lg shadow-sm my-[10px] mx-[2px]'>
                <h2 className='"mt-[30px] text-[1.5rem]'>Multi-point vehicle inspection report </h2>
                <p>{inspection.car.year} {inspection.car.make} {inspection.car.model}</p>
                <div className='video-wrapper'>
                    <video controls>
                        <source src={inspection.inspectionVideo} type='video/mp4' />
                        inspection video
                    </video>
                </div>
                <div className='services-required'>
                    <h3>Services Required</h3>
                    <p>During our multi-point inspection we found additional services your vehicle may require.
                    </p>
                    <div className='inspection-summary' >
                        <div className="flex items-center mt-4">
                            <FaCircleExclamation className='h-[38px] w-[38px] text-red-500'/>
                            <div className='flex items-center'>
                                <p className='status'>8 items failed</p>
                                <p className='urgent'>Needs immediate attention</p>
                            </div>
                        </div>

                        <div className="flex items-center mt-4">
                            <FaExclamationTriangle className='h-[38px] w-[38px] text-[#e59100] ' />
                            <div>
                                <p className='status'>No items cautioned</p>
                                <p className='cautioned'>May require attention</p>
                            </div>
                        </div>

                        <div className="flex items-center mt-4">
                            <FaRegCheckSquare className='h-[38px] w-[38px] text-[#298c20] '  />
                            <div>
                                <p className='status'>30 items passed</p>
                                <p className='passed'>No repairs required</p>
                            </div>
                        </div>
                    </div>

                    <p>Review Overall inspection report</p>

                </div>
            </div>
        </div>

    )
}

export default InspectionReport
