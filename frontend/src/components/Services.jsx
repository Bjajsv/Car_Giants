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

           
        </>
    )
}

export default Services
