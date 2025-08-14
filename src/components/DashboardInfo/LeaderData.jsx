// src/components/Leaderboard.jsx
import { FaTrophy, FaFire, FaBolt, FaEye } from "react-icons/fa";
import { BsStarFill } from "react-icons/bs";

const leaderboardData = [
    { id: 1, name: "Ahan Kumar", class: "Class 8", points: 830, accuracy: 96, lessons: 68, streak: 15, avatar: "https://i.pravatar.cc/150?img=1" },
    { id: 2, name: "Hvff", class: "Class 7", points: 295, accuracy: 94, lessons: 45, streak: 12, avatar: "" },
    { id: 3, name: "Flower Girl", class: "Class 6", points: 190, accuracy: 93, lessons: 38, streak: 8, avatar: "https://i.pravatar.cc/150?img=5" },
    { id: 4, name: "Arjun Mehta", class: "Class 9", points: 620, accuracy: 95, lessons: 55, streak: 10, avatar: "https://i.pravatar.cc/150?img=8" },
    { id: 5, name: "Sara Khan", class: "Class 7", points: 580, accuracy: 97, lessons: 52, streak: 9, avatar: "https://i.pravatar.cc/150?img=11" },
    { id: 6, name: "Ravi Sharma", class: "Class 10", points: 540, accuracy: 92, lessons: 50, streak: 11, avatar: "https://i.pravatar.cc/150?img=14" },
    { id: 7, name: "Meera Joshi", class: "Class 8", points: 500, accuracy: 94, lessons: 47, streak: 7, avatar: "https://i.pravatar.cc/150?img=18" },
    { id: 8, name: "Kabir Singh", class: "Class 6", points: 470, accuracy: 91, lessons: 44, streak: 6, avatar: "" },
    { id: 9, name: "Ananya Verma", class: "Class 9", points: 450, accuracy: 90, lessons: 40, streak: 5, avatar: "https://i.pravatar.cc/150?img=26" },
    { id: 10, name: "Rohit Patel", class: "Class 7", points: 420, accuracy: 89, lessons: 38, streak: 4, avatar: "https://i.pravatar.cc/150?img=30" },
];

const LeaderData = () => {
    const badgeColors = [
        "from-yellow-400 to-yellow-500", // Gold
        "from-gray-400 to-gray-500",     // Silver
        "from-orange-400 to-orange-500", // Bronze
        "from-blue-400 to-blue-500",     // Others
    ];

    return (
        <div className="p-6 bg-white rounded-lg border shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-2 mb-1 text-blue-600 font-semibold text-lg">
                <FaTrophy className="text-yellow-500" />
                School Leaderboard - Top 10 Champions
            </div>
            <p className="text-gray-500 mb-6 text-sm">
                Our highest performing students this month with points and achievements
            </p>

            {/* Leaderboard Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
                {leaderboardData.map((student, index) => (
                    <div
                        key={student.id}
                        className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-5 flex flex-col items-center border border-gray-100 overflow-hidden"
                    >
                        {/* Left Top Badge / Trophy */}
                        <div className="absolute -top-2 -left-3 z-10">
                            {index === 0 ? (
                                <div className=" text-yellow-400 w-10 h-10 flex items-center justify-center ">
                                    <FaTrophy className="text-lg" />
                                </div>
                            ) : index === 1 ? (
                                <div className=" bg-gray-900 text-white w-8 h-8 flex items-center justify-center rounded-full shadow-md border-2 border-white font-bold">
                                    2
                                </div>
                            ) : index === 2 ? (
                                <div className="bg-orange-400 text-white w-8 h-8 flex items-center justify-center rounded-full shadow-md border-2 border-white font-bold">
                                    3
                                </div>
                            ) : (
                                <div className="absolute -top-2 -left-1 z-10  text-yellow-400 w-10 h-10 flex items-center justify-center    font-bold">
                                    ★
                                </div>
                            )}
                        </div>

                        {/* Right Top Rank Badge */}
                        <div className="absolute -top-2 -right-2 z-10">
                            <div
                                className={`bg-gradient-to-br ${badgeColors[index] || badgeColors[3]
                                    } text-white w-10 h-10 flex items-center justify-center rounded-full text-sm font-bold shadow-md border-2 border-white`}
                            >
                                #{index + 1}
                            </div>
                        </div>

                        {/* Avatar */}
                        <div className={`p-1 rounded-full ${index < 3 ? "bg-yellow-100" : "bg-transparent"}`}>
                            {student.avatar ? (
                                <img
                                    src={student.avatar}
                                    alt={student.name}
                                    className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                                />
                            ) : (
                                <div className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center text-lg font-bold">
                                    {student.name[0]}
                                </div>
                            )}
                        </div>

                        {/* Name & Class */}
                        <h3 className="mt-3 font-semibold text-gray-800 text-sm text-center">
                            {student.name}
                        </h3>
                        <p className="text-xs text-gray-500">{student.class}</p>

                        {/* Points */}
                        <span
                            className={`mt-2 text-xs px-3 py-1 rounded-full font-semibold shadow-md ${index === 0
                                ? "bg-yellow-300 text-yellow-900"
                                : index === 1
                                    ? "bg-gray-300 text-gray-900"
                                    : index === 2
                                        ? "bg-orange-300 text-orange-900"
                                        : "bg-blue-500 text-white"
                                }`}
                        >
                            {student.points} pts
                        </span>

                        {/* Accuracy */}
                        <span className="mt-1 bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full shadow-sm">
                            {student.accuracy}% Accuracy
                        </span>

                        {/* Lessons & Streak */}
                        <div className="mt-3 flex items-center justify-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                                <BsStarFill className="text-yellow-500" size={12} /> {student.lessons}
                            </span>
                            <span className="flex items-center gap-1">
                                <FaFire className="text-orange-500" size={12} /> {student.streak} days
                            </span>
                        </div>

                        {/* Spacer */}
                        <div className="flex-grow"></div>

                        {/* View Profile Button */}
                        <button className="mt-4 flex items-center gap-2 bg-white text-gray-700 rounded-full px-6 py-2 text-sm font-medium shadow-md border border-gray-300 hover:bg-gray-50 transition-colors">
                            <FaEye className="text-gray-500" size={14} />
                            View Profile
                        </button>
                    </div>
                ))}
            </div>

            {/* Footer Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex flex-col items-center shadow-md">
                    <FaTrophy className="text-yellow-500 text-xl mb-1" />
                    <strong className="text-sm">Top Scorer</strong>
                    <span className="text-xs">Ahan Kumar - 830 pts</span>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex flex-col items-center shadow-md">
                    <FaFire className="text-green-500 text-xl mb-1" />
                    <strong className="text-sm">Longest Streak</strong>
                    <span className="text-xs">Ahan Kumar - 15 days</span>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex flex-col items-center shadow-md">
                    <FaBolt className="text-blue-500 text-xl mb-1" />
                    <strong className="text-sm">Most Lessons</strong>
                    <span className="text-xs">Ahan Kumar - 68 lessons</span>
                </div>
            </div>
        </div>
    );
};

export default LeaderData;
