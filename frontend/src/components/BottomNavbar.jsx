import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPhoneAlt } from "react-icons/fa";

const BottomNavbar = () => {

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
            <div className='flex justify-between  p-2 bg-white shadow-[0_2px_5px_rgba(0,0,0,0.1)] z-10 fixed bottom-0 w-full   border-t border-gray-300 px-10 py-5'>
                <button onClick={() => setIsOpen(true)} className='call-button'><FaPhoneAlt className='phone-icon' /> <span>Advisor Service Note</span> </button>
                <button onClick={() => navigate('/complete-page')} className='view-button'>View Services</button>
            </div>

            {isOpen && (
            <div>
                <div className="overlay">
                    <div className="dialog-box" ref={dialogRef}>
                        <div className="dialog-header">
                            <h2>Advisor Service Note</h2>
                            <button onClick={() => setIsOpen(false)} className="close-btn">×</button>
                        </div>

                        <div className="card">
                            <h3>Contact us</h3>
                            <p>Have questions about service, pricing or repairs?</p>
                            <p><strong>Send a text message</strong><br />(254) 711 229 429</p>
                            <p><strong>Call directly</strong><br />(254) 711 229 429</p>
                            <p><strong>Send an email</strong><br />info@alphacargiants.com</p>
                        </div>

                        <div className="card">
                            <h3>Elizabeth,</h3>
                            <p>We are proceeding with your requested services.</p>
                            <p>During our Multi-Point Inspection we found additional services your vehicle may require.</p>
                            <p>These services can be completed during your current appointment if you provide the approval to proceed with the work.</p>
                            <p><strong>Jamhuri Crescent</strong><br />
                                Ngong Rd<br />
                                Nairobi, Kenya
                            </p>
                            <p>Get Directions</p>

                            <hr />
                            <h3>Short on cash?</h3>
                            <p>We offer a wide range of flexible payment services. <span className='link'>Learn more</span>
                            </p>
                            <hr />
                            <h3>Receive text message marketing offers</h3>
                            <p>Sign up for exclusive dealership offers via text messages. <span className='link'>Opt in today</span></p>

                        </div>
                    </div>
                </div>
            </div>
            )
            }
        </>

    )
}

export default BottomNavbar
