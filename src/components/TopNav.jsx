import React from 'react'
import { RiMenu2Line, RiSearchLine,RiNotificationLine,RiChat4Line,RiFullscreenFill } from "@remixicon/react"

const TopNav = () => {
    return (
        <div className='h-18 w-full bg-white flex items-center justify-between px-4 text-gray-700'>
            <div className='flex items-center gap-4 '>
                <RiMenu2Line />
                <div className='flex items-center gap-4 bg-[#F3F6FA] rounded-full py-2 px-4' >
                    <input type="text" placeholder='Search...' />
                    <RiSearchLine />
                </div>
                <h1>Mega Menu</h1>
                <h1>Resources</h1>
            </div>
            <div className='flex items-center gap-10 '>
                <RiNotificationLine />
                <RiChat4Line />
                <RiFullscreenFill />
                <img
                    className="h-12 w-12 rounded-md object-cover"
                    src="https://crypto-dashboard-snowy-sigma.vercel.app/assets/avatar-XOYZEND0.jpg"
                    alt="Charles Hall"
                />
            </div>
        </div>
    )
}

export default TopNav