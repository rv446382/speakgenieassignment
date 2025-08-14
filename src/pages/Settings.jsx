import React from "react";

const Settings = () => {
    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            {/* Title */}
            <h1 className="text-2xl font-bold mb-8">Settings</h1>

            {/* Top Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Profile Settings */}
                <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
                    <h2 className="font-semibold text-lg mb-2">Profile Settings</h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Update your personal information and contact details
                    </p>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Full Name</label>
                            <input
                                type="text"
                                defaultValue="Admin User"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input
                                type="email"
                                defaultValue="admin@example.com"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Phone</label>
                            <input
                                type="text"
                                defaultValue="+1-555-0123"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>
                        <button
                            type="button"
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none"
                        >
                            Update Profile
                        </button>
                    </form>
                </div>

                {/* System Settings */}
                <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
                    <h2 className="font-semibold text-lg mb-2">System Settings</h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Configure system preferences and default options
                    </p>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Default Language
                            </label>
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                <option>English</option>
                                <option>Spanish</option>
                                <option>French</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Time Zone</label>
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                <option>UTC-5 (Eastern Time)</option>
                                <option>UTC+0 (GMT)</option>
                                <option>UTC+5:30 (India Standard Time)</option>
                            </select>
                        </div>
                        <button
                            type="button"
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none"
                        >
                            Save Settings
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Notification Preferences */}
                <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
                    <h2 className="font-semibold text-lg mb-2">Notification Preferences</h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Manage how and when you receive notifications
                    </p>
                    <div className="space-y-4">
                        {[
                            {
                                title: "Email Notifications",
                                desc: "Receive updates via email",
                                checked: true,
                            },
                            {
                                title: "Performance Reports",
                                desc: "Weekly performance summaries",
                                checked: true,
                            },
                            {
                                title: "New School Alerts",
                                desc: "Notifications for new school registrations",
                                checked: false,
                            },
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium">{item.title}</p>
                                    <p className="text-xs text-gray-500">{item.desc}</p>
                                </div>
                                <input
                                    type="checkbox"
                                    defaultChecked={item.checked}
                                    className="h-4 w-4 accent-blue-500 focus:outline-none"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Data Management */}
                <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
                    <h2 className="font-semibold text-lg mb-2">Data Management</h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Export data and manage system backups
                    </p>

                    <div className="mb-6">
                        <p className="text-sm font-medium mb-3">Export Data</p>
                        <div className="flex flex-wrap gap-2">
                            <button className="px-3 py-1.5 border border-gray-300 rounded-full text-sm hover:bg-gray-100 focus:outline-none">
                                Export Student Data
                            </button>
                            <button className="px-3 py-1.5 border border-gray-300 rounded-full text-sm hover:bg-gray-100 focus:outline-none">
                                Export School Reports
                            </button>
                            <button className="px-3 py-1.5 border border-gray-300 rounded-full text-sm hover:bg-gray-100 focus:outline-none">
                                Export Analytics
                            </button>
                        </div>
                    </div>

                    <div>
                        <p className="text-sm font-medium mb-3">Backup</p>
                        <button className="px-3 py-1.5 border border-gray-300 rounded-full text-sm hover:bg-gray-100 focus:outline-none">
                            Create Backup
                        </button>
                        <p className="text-xs text-gray-500 mt-2">
                            Last backup: March 15, 2024
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
