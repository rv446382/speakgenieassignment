import { FaUserGraduate } from "react-icons/fa";
import { PiChalkboardTeacher } from "react-icons/pi";
import { MdOutlineInsights } from "react-icons/md";
import { GiAchievement } from "react-icons/gi";
import SchoolCharts from "./SchoolCharts";
import LeaderData from "./LeaderData";
import AllStudent from "./AllStudent";

const Dashboard = () => {
    const stats = [
        {
            id: 1,
            title: "Total Students",
            value: "245",
            change: "+12% from last month",
            changeColor: "text-green-500",
            icon: <FaUserGraduate size={26} />,
            iconBg: "bg-blue-100",
            iconColor: "text-blue-600",
        },
        {
            id: 2,
            title: "Total Classes",
            value: "8",
            change: "+8% from last month",
            changeColor: "text-green-500",
            icon: <PiChalkboardTeacher size={26} />,
            iconBg: "bg-green-100",
            iconColor: "text-green-600",
        },
        {
            id: 3,
            title: "Avg. Performance",
            value: "86.2%",
            change: "+5% from last month",
            changeColor: "text-green-500",
            icon: <MdOutlineInsights size={26} />,
            iconBg: "bg-purple-100",
            iconColor: "text-purple-600",
        },
        {
            id: 4,
            title: "Top Performer",
            value: "830 pts",
            change: "Ahan K., Class 8",
            changeColor: "text-blue-500",
            icon: <GiAchievement size={26} />,
            iconBg: "bg-orange-100",
            iconColor: "text-orange-600",
        },
    ];

    const formatChange = (change) => {
        const [first, ...rest] = change.split(" ");
        return (
            <>
                <span>{first}</span>{" "}
                <span className="text-gray-400">{rest.join(" ")}</span>
            </>
        );
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-blue-500">
                        Greenwood Elementary School
                    </h1>
                    <p className="text-gray-500">
                        Welcome back, School Admin! Here’s your school’s overview.
                    </p>
                </div>
                <div className="bg-white border rounded-lg px-4 py-2 shadow-sm flex items-center gap-3">
                    <span className="text-gray-400 py-1 rounded-full text-xs">
                        CBSE Board
                    </span>
                    <span className="text-xs text-gray-400">
                        Last updated: 12/08/2025, 15:46:57
                    </span>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {stats.map((stat) => (
                    <div
                        key={stat.id}
                        className="p-4 bg-white border rounded-lg shadow-sm flex flex-col justify-between h-[120px]"
                    >
                        {/* Title */}
                        <p className="text-sm font-medium text-gray-500">{stat.title}</p>

                        {/* Value + Icon */}
                        <div className="flex justify-between items-center">
                            <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
                                {stat.value}
                            </h2>
                            <div
                                className={`p-2 rounded-lg ${stat.iconBg} ${stat.iconColor} flex items-center justify-center`}
                            >
                                {stat.icon}
                            </div>
                        </div>

                        {/* Change */}
                        <span className={`text-xs ${stat.changeColor}`}>
                            {formatChange(stat.change)}
                        </span>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <SchoolCharts />

            {/* Leaderboard Section */}
            <LeaderData />


            {/* All Students Section */}
            <AllStudent /> {/* ✅ Added here */}
        </div>
    );
};

export default Dashboard;
