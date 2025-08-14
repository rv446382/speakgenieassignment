import React, { useState } from "react";
import { FaEye, FaSearch } from "react-icons/fa";

const AllStudents = () => {
    const allStudents = [
        { id: 1, name: "Ahan Kumar", className: "Class 8", accuracy: 96, points: 830, avatar: "https://i.pravatar.cc/150?img=1" },
        { id: 2, name: "Hvff", className: "Class 7", accuracy: 94, points: 295, avatar: "" },
        { id: 3, name: "Flower Girl", className: "Class 6", accuracy: 93, points: 190, avatar: "https://i.pravatar.cc/150?img=5" },
        { id: 4, name: "12 June", className: "Class 5", accuracy: 92, points: 165, avatar: "" },
        { id: 5, name: "Hcdff", className: "Class 4", accuracy: 91, points: 160, avatar: "https://i.pravatar.cc/150?img=8" },
        { id: 6, name: "Eva", className: "Class 3", accuracy: 90, points: 145, avatar: "" },
        { id: 7, name: "Sophia Kim", className: "Class 2", accuracy: 89, points: 138, avatar: "https://i.pravatar.cc/150?img=9" },
        { id: 8, name: "James W.", className: "Class 2", accuracy: 88, points: 132, avatar: "" },
        { id: 9, name: "Olivia Davis", className: "Class 5", accuracy: 87, points: 128, avatar: "https://i.pravatar.cc/150?img=6" },
        { id: 10, name: "Liam Garcia", className: "Class 1", accuracy: 86, points: 120, avatar: "" },
    ];

    const [search, setSearch] = useState("");
    const [filterClass, setFilterClass] = useState("All Classes");

    const filteredStudents = allStudents.filter((student) => {
        const matchesSearch = student.name.toLowerCase().includes(search.toLowerCase());
        const matchesClass = filterClass === "All Classes" || student.className === filterClass;
        return matchesSearch && matchesClass;
    });

    return (
        <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
            {/* Header */}
            <h2 className="text-lg font-semibold text-blue-500">All Students</h2>
            <p className="text-gray-500 text-sm mb-5">
                Complete student directory with performance details
            </p>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-3">
                <div className="relative w-full sm:w-64">
                    <FaSearch
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        size={14}
                    />
                    <input
                        type="text"
                        placeholder="Search students..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
                    />
                </div>

                <select
                    value={filterClass}
                    onChange={(e) => setFilterClass(e.target.value)}
                    className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-auto"
                >
                    <option>All Classes</option>
                    {[...new Set(allStudents.map((s) => s.className))].map((cls) => (
                        <option key={cls}>{cls}</option>
                    ))}
                </select>
            </div>

            {/* Students Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
                {filteredStudents.map(({ id, name, className, accuracy, points, avatar }) => (
                    <div
                        key={id}
                        className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-3 shadow-md hover:shadow-lg transition-shadow duration-300"
                    >
                        <div className="flex items-center gap-3">
                            {avatar ? (
                                <img
                                    src={avatar}
                                    alt={name}
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                            ) : (
                                <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
                                    {name.charAt(0)}
                                </div>
                            )}
                            <div>
                                <h4 className="text-sm font-semibold text-gray-800 truncate">
                                    {name}
                                </h4>
                                <p className="text-xs text-gray-500">{className}</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <span
                                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${accuracy >= 90
                                            ? "bg-green-50 text-green-600"
                                            : "bg-blue-50 text-blue-600"
                                            }`}
                                    >
                                        {accuracy}%
                                    </span>
                                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-50 text-gray-600">
                                        {points} XP
                                    </span>
                                </div>

                            </div>
                        </div>
                        <div className="p-1 rounded-md shadow-md hover:shadow-lg transition-shadow duration-300 bg-white border-2 border-gray-300">
                            <FaEye
                                className="text-gray-400 hover:text-blue-500 cursor-pointer transition-colors"
                                size={18}
                            />
                        </div>

                    </div>
                ))}
            </div>

            {/* Load More Button */}
            <div className="mt-6 flex justify-center">
                <button className="px-6 py-2 text-sm font-semibold border border-gray-500 text-gray-500 rounded-lg bg-white shadow-md transition-all duration-300">
                    Load More Students ({233} remaining)
                </button>
            </div>
        </div>
    );
};

export default AllStudents;
