import React from "react";
import { Search, Filter, Eye } from "lucide-react";

const Leaderboard = () => {
    const leaderboardData = [
        {
            rank: 1,
            name: "Ahan Kumar",
            class: "Class 8",
            points: 830,
            accuracy: 96,
            badges: 15,
            avatar: "https://i.pravatar.cc/100?img=1",
            icons: ["🏆", "🔥", "⚡"],
        },
        {
            rank: 2,
            name: "Hvff",
            class: "Class 7",
            points: 295,
            accuracy: 94,
            badges: 12,
            avatar: "https://i.pravatar.cc/100?img=2",
            icons: ["🥈", "💪"],
        },
        {
            rank: 3,
            name: "Flower Girl",
            class: "Class 6",
            points: 190,
            accuracy: 93,
            badges: 8,
            avatar: "https://i.pravatar.cc/100?img=3",
            icons: ["🥉", "🌸"],
        },
        {
            rank: 4,
            name: "12 June Child Test",
            class: "Class 5",
            points: 165,
            accuracy: 92,
            badges: 6,
            avatar: "https://i.pravatar.cc/100?img=4",
            icons: ["⭐"],
        },
        {
            rank: 5,
            name: "Hcdff",
            class: "Class 4",
            points: 160,
            accuracy: 91,
            badges: 5,
            avatar: "https://i.pravatar.cc/100?img=5",
            icons: [],
        },
    ];

    const rankIcons = {
        1: "🏆",
        2: "🥈",
        3: "🥉",
    };

    const statsData = [
        {
            icon: "👑",
            title: "Current Champion",
            name: "Ahan Kumar",
            value: "830 points",
            valueColor: "text-orange-500",
        },
        {
            icon: "🔥",
            title: "Longest Streak",
            name: "Ahan Kumar",
            value: "15 days",
            valueColor: "text-red-500",
        },
        {
            icon: "⚡",
            title: "Most Active",
            name: "Ahan Kumar",
            value: "68 lessons",
            valueColor: "text-blue-500",
        },
        {
            icon: "🎯",
            title: "Highest Accuracy",
            name: "Ahan Kumar",
            value: "96%",
            valueColor: "text-green-500",
        },
    ];

    const boxShadowClass = "shadow-[0_4px_20px_rgba(0,0,0,0.1)]";

    return (
        <div className="max-w-6xl mx-auto p-4 sm:p-6 font-sans bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-3">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">
                        🏆 School Leaderboard
                    </h1>
                    <h2 className="text-gray-600 text-sm sm:text-base">
                        Celebrating our top performers and encouraging healthy competition
                    </h2>
                </div>
                <button className="border border-gray-300 rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm bg-white hover:bg-gray-50 transition">
                    Updated: 12/08/2025
                </button>
            </div>

            {/* Champions Podium */}
            <div className={`rounded-2xl overflow-hidden w-full ${boxShadowClass}`}>
                {/* Top section */}
                <div className="bg-[#FFF8E5] px-4 sm:px-6 pt-6 pb-4">
                    <div className="flex flex-col items-center">
                        <h2 className="text-blue-600 font-semibold text-base sm:text-lg flex items-center gap-2">
                            🏅 Champions Podium 🏅
                        </h2>
                        <p className="text-xs sm:text-sm text-gray-600">
                            This month's top 3 achievers
                        </p>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-yellow-300"></div>

                {/* Podium section */}
                <div className="bg-white px-4 sm:px-6 py-6 sm:py-8 flex flex-col sm:flex-row justify-center items-center sm:items-end gap-6 sm:gap-8 relative">
                    {/* Silver */}
                    <div className="flex flex-col items-center order-2 sm:order-1">
                        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-gray-300 overflow-hidden">
                            <img src="https://i.pravatar.cc/150?img=12" alt="Hvff" className="w-full h-full object-cover" />
                            <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-yellow-600 text-xs font-bold">
                                🏅2
                            </span>
                        </div>
                        <div className="bg-gray-300 rounded-lg mt-3 text-center w-20 sm:w-24 py-2 sm:py-3">
                            <p className="font-semibold text-xs sm:text-sm">Hvff</p>
                            <p className="text-[10px] sm:text-xs">Class 7</p>
                            <p className="font-bold text-xs sm:text-sm mt-1">295 pts</p>
                        </div>
                    </div>

                    {/* Gold */}
                    <div className="flex flex-col items-center relative order-1 sm:order-2">
                        <span className="absolute -top-5 sm:-top-6 right-0 sm:right-2 text-2xl sm:text-3xl">🏆</span>
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-yellow-400 overflow-hidden z-10">
                            <img src="https://i.pravatar.cc/150?img=15" alt="Ahan Kumar" className="w-full h-full object-cover" />
                        </div>
                        <div className="bg-yellow-400 rounded-lg mt-3 text-center w-24 sm:w-28 py-3 sm:py-4">
                            <p className="font-semibold text-xs sm:text-sm">Ahan Kumar</p>
                            <p className="text-[10px] sm:text-xs">Class 8</p>
                            <p className="font-bold text-xs sm:text-sm mt-1">830 pts</p>
                            <div className="flex justify-center gap-1 sm:gap-2 mt-1 sm:mt-2 text-xs sm:text-sm">🔥⚡🎯</div>
                        </div>
                    </div>

                    {/* Bronze */}
                    <div className="flex flex-col items-center order-3">
                        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-orange-500 overflow-hidden">
                            <img src="https://i.pravatar.cc/150?img=18" alt="Flower Girl" className="w-full h-full object-cover" />
                            <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-yellow-600 text-xs font-bold">
                                🏅3
                            </span>
                        </div>
                        <div className="bg-orange-500 rounded-lg mt-3 text-center w-20 sm:w-24 py-2 sm:py-3 text-white">
                            <p className="font-semibold text-xs sm:text-sm">Flower Girl</p>
                            <p className="text-[10px] sm:text-xs">Class 6</p>
                            <p className="font-bold text-xs sm:text-sm mt-1">190 pts</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search + Filters */}
            <div className={`mt-6 bg-white rounded-lg p-4 sm:p-6 ${boxShadowClass}`}>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 flex-1">
                        <Search size={18} className="text-gray-400 mr-2" />
                        <input
                            type="text"
                            placeholder="Search students..."
                            className="outline-none flex-1 text-xs sm:text-sm"
                        />
                    </div>
                    <select className="border border-gray-300 rounded-lg px-3 py-2 text-xs sm:text-sm">
                        <option>All Classes</option>
                    </select>
                    <select className="border border-gray-300 rounded-lg px-3 py-2 text-xs sm:text-sm">
                        <option>This Month</option>
                    </select>
                    <button className="border border-gray-300 rounded-lg px-3 py-2 text-xs sm:text-sm flex items-center gap-2 bg-blue-50 hover:bg-blue-100 transition">
                        <Filter size={14} /> More Filters
                    </button>
                </div>
            </div>

            {/* Rankings */}
            <div className={`p-4 sm:p-6 bg-white rounded-xl mt-6 ${boxShadowClass}`}>
                <h2 className="text-base sm:text-lg font-semibold">Complete Rankings</h2>
                <p className="text-xs sm:text-sm text-gray-500 mb-4">
                    All students ranked by points earned this month
                </p>
                <div className="flex flex-col gap-3">
                    {leaderboardData.map((student) => {
                        const isTop3 = student.rank <= 3;
                        return (
                            <div
                                key={student.rank}
                                className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 p-3 sm:p-4 rounded-xl border ${isTop3
                                    ? "bg-yellow-50 border-yellow-300"
                                    : "bg-blue-50 border-blue-200"
                                    }`}
                            >
                                <div className="flex items-center gap-3 sm:gap-4">
                                    <div
                                        className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full text-white font-bold text-sm sm:text-lg border-4 ${student.rank === 1
                                            ? "bg-yellow-500 border-yellow-300"
                                            : student.rank === 2
                                                ? "bg-gray-400 border-gray-300"
                                                : student.rank === 3
                                                    ? "bg-orange-400 border-orange-300"
                                                    : "bg-blue-500 border-blue-300"
                                            }`}
                                    >
                                        {rankIcons[student.rank] || `#${student.rank}`}
                                    </div>
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-white">
                                        <img
                                            src={student.avatar}
                                            alt={student.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-sm sm:text-base">{student.name}</h3>
                                        <p className="text-[10px] sm:text-xs text-gray-500">{student.class}</p>
                                        <div className="text-sm sm:text-lg">{student.icons.join(" ")}</div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end w-full sm:w-auto">
                                    <div className="flex items-center gap-3 sm:gap-4">
                                        <div className="text-right">
                                            <p className="font-bold text-orange-600 text-sm sm:text-base">
                                                {student.points}
                                            </p>
                                            <p className="text-[10px] sm:text-xs text-gray-500">points</p>
                                        </div>
                                        <span className="text-green-600 font-semibold text-xs sm:text-sm">
                                            {student.accuracy}%
                                        </span>
                                        <span className="text-gray-600 text-xs sm:text-sm">
                                            🏅 {student.badges}
                                        </span>
                                    </div>
                                    <button className="mt-2 flex items-center gap-1 border border-gray-300 text-gray-600 px-2 sm:px-3 py-1 rounded-lg text-xs hover:bg-gray-100">
                                        <Eye size={12} /> View
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Stats */}
            <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6`}>
                {statsData.map((stat, index) => (
                    <div
                        key={index}
                        className={`bg-white rounded-xl p-3 sm:p-5 flex flex-col items-center text-center border border-gray-200 ${boxShadowClass}`}
                    >
                        <div className="text-xl sm:text-3xl mb-1 sm:mb-2">{stat.icon}</div>
                        <h3 className="font-semibold text-gray-800 text-xs sm:text-sm">{stat.title}</h3>
                        <p className="text-gray-500 text-[10px] sm:text-xs mb-1">{stat.name}</p>
                        <p className={`font-bold text-sm sm:text-lg ${stat.valueColor}`}>
                            {stat.value}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Leaderboard;
