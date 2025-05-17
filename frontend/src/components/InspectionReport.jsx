import React from 'react';
import { FaRegCheckSquare } from "react-icons/fa";
import { TbAlertTriangle } from "react-icons/tb";

const InspectionReport = () => {
    return (
        <div className='content'>
            <div className='report'>
                <h2>Multi-point vehicle inspection report </h2>
                <p>2019 LEXUS RX 350 L AWD</p>
                <div className='video-wrapper'>
                    <video  controls>
                        <source src='videos/inspection-video' type='video/mp4'/>
                        inspection video
                    </video>
                </div>
                <div className='services-required'>
                    <h3>Services Required</h3>
                    <p>During our multi-point inspection we found additional services your vehicle may require. <span className='link'>Review Services</span>
                    </p>
                    <div className='inspection-summary' >
                        <div className='status-alert'>
                            <div className='failed-icon'>!</div>
                            <div>
                                <p className='status'>8 items failed</p>
                                <p className='urgent'>Needs immediate attention</p>
                            </div>
                        </div>

                        <div className='status-alert'>
                            <TbAlertTriangle className='h-[38px] w-[38px] text-white bg-[#e59100]' />
                            <div>
                                <p className='status'>No items cautioned</p>
                                <p className='cautioned'>May require attention</p>
                            </div>
                        </div>

                        <div className='status-alert'>
                            <div className='passed-icon'><FaRegCheckSquare /></div>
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
