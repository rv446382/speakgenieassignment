import React, { useState } from 'react';
import { RiGeminiLine } from "react-icons/ri";
import { PiHouseLine, PiStudent } from "react-icons/pi";
import { HiOutlineTrophy } from "react-icons/hi2";
import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { CiSettings } from "react-icons/ci";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const Sidebar = ({ activePage, setActivePage }) => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <PiHouseLine /> },
        { id: 'leaderboard', label: 'Leaderboard', icon: <HiOutlineTrophy /> },
        { id: 'students', label: 'Students', icon: <PiStudent /> },
        { id: 'analytics', label: 'Analytics', icon: <TbBrandGoogleAnalytics /> },
        { id: 'settings', label: 'Settings', icon: <CiSettings /> },
    ];

    return (
        <>
            {/* Mobile menu button */}
            <button
                onClick={() => setIsOpen(true)}
                className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white shadow rounded-lg"
            >
                <HiOutlineMenu size={22} />
            </button>

            {/* Sidebar */}
            <div
                className={`fixed md:static top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col transform transition-transform duration-300 z-40
                ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
            >
                {/* Logo & Title */}
                <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="bg-blue-500 text-white p-2 rounded-lg">
                            <span className="text-lg font-bold"><RiGeminiLine /></span>
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-blue-500">SpeakGenie</h1>
                            <p className="text-sm text-gray-500">Admin Panel</p>
                        </div>
                    </div>
                    {/* Close button (mobile only) */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="md:hidden p-1 hover:bg-gray-100 rounded"
                    >
                        <HiOutlineX size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 py-4">
                    <ul>
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <button
                                    onClick={() => {
                                        setActivePage(item.id);
                                        setIsOpen(false); // Auto close on mobile
                                    }}
                                    className={`w-[calc(100%-24px)] mx-3 text-left px-4 py-3 flex items-center space-x-3 text-gray-700 font-medium rounded-md transition ${activePage === item.id
                                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                                        : 'hover:bg-gray-50'
                                        }`}
                                >
                                    <span className="text-lg">{item.icon}</span>
                                    <span>{item.label}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Footer User Info */}
                <div className="p-4 border-t border-gray-200 flex items-center space-x-3">
                    <div className="bg-blue-500 border-2 rounded-xl w-10 h-10 flex items-center justify-center">
                        <span className="text-white text-lg">S</span>
                    </div>
                    <div>
                        <p className="text-base font-semibold text-gray-800">School Admin</p>
                        <p className="text-[10px] text-gray-400 tracking-wide">School Admin</p>
                        <p className="text-sm font-medium text-blue-500">Greenwood Elementary</p>
                    </div>
                </div>
            </div>

            {/* Dark overlay when sidebar is open (mobile only) */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 bg-black opacity-40 md:hidden z-30"
                ></div>
            )}
        </>
    );
};

export default Sidebar;
