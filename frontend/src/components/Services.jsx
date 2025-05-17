import { IoCheckmarkCircle } from "react-icons/io5";
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRegCheckSquare } from "react-icons/fa";
import { FaExclamationCircle } from "react-icons/fa";

const Services = () => {

    const [isOpen, setIsOpen] = useState(false);
    const dialogRef = useRef(null);
    const navigate = useNavigate();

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
                            <p>2019 LEXUS RX 350 L AWD</p>
                            <div className='video-wrapper'>
                                <video controls>
                                    <source src='videos/inspection-video' type='video/mp4' />
                                    inspection video
                                </video>
                            </div>

                            <div className="flex-container">
                                <div>
                                    <div className="checklist-container">
                                        <p> Interior / Exterior</p>
                                        <hr />

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Bulbs and Lights</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Windshield Washer Spray / Wiper Operation / <br />Wiper Blades / Including Rear (if applicable)</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Windshield / Window Condition</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Upholstery / Carpet / Floor Mats / Mirrors / Trim</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Emergency Brake Adjustment</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Horn Operation</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Fuel Tank Cap Gasket</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Clutch Operation (if equipped)</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Cabin/HEPA Filter (if equipped)</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

                                    </div>

                                    <div className="checklist-container">
                                        <p> Battery Perfomance</p>
                                        <hr />

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Battery Terminals / Cables / Mountings</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

                                        <div className="checklist-item">
                                            <FaRegCheckSquare className="check-icon" />
                                            <div className="item-text">
                                                <div className="main-text">Check Condition of Battery (Storage Capacity Test if <br /> Applicable)</div>
                                                <p className="status-text">passed</p>
                                            </div>
                                        </div>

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
