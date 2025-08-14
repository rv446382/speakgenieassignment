import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from 'recharts';
import {
    PieChart,
    Pie,
    Cell as PieCell,
    Tooltip as ReTooltip,
} from "recharts";

const skills = [
    { name: "Vocabulary", value: 82, color: "#3b82f6" },
    { name: "Grammar", value: 78, color: "#10b981" },
    { name: "Pronunciation", value: 76, color: "#f59e0b" },
    { name: "Listening", value: 85, color: "#8b5cf6" },
    { name: "Speaking", value: 74, color: "#ef4444" },
];
const data = [
    { month: "Jan", blue: 45, green: 30 },
    { month: "Feb", blue: 50, green: 35 },
    { month: "Mar", blue: 46, green: 43 },
    { month: "Apr", blue: 55, green: 48 },
    { month: "May", blue: 58, green: 50 },
];
const improvement = [
    { name: "Vocabulary", change: "+5%" },
    { name: "Grammar", change: "+8%" },
    { name: "Pronunciation", change: "+12%" },
    { name: "Listening", change: "+3%" },
    { name: "Speaking", change: "+15%" },
];

const AnalyticChart = () => {
    const pieData = [
        { name: "Excellent (85-100%)", value: 50 },
        { name: "Good (70-84%)", value: 30 },
        { name: "Needs Improvement (<70%)", value: 20 },
    ];
    const pieColors = ["#22c55e", "#facc15", "#ef4444"];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: "Total Learning Hours", value: "2,847", change: "+12%", color: "blue" },
                    { title: "Lessons Completed", value: "1,892", change: "+18%", color: "green" },
                    { title: "Average Session Time", value: "24 min", change: "+8%", color: "amber" },
                    { title: "Active Students", value: "1,156", change: "+5%", color: "indigo" }
                ].map((stat, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow-sm p-6">
                        <div className="flex items-center">
                            <div className={`p-3 bg-${stat.color}-100 rounded-lg mr-4`}>
                                <span className={`text-${stat.color}-600 text-xl`}>⏱️</span>
                            </div>
                            <div>
                                <p className="text-gray-500 text-sm">{stat.title}</p>
                                <p className="text-2xl font-bold">{stat.value}</p>
                                <p className="text-green-500 text-sm flex items-center">
                                    <span>↑</span> {stat.change} from last month
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pie Chart */}
                <div className="bg-white rounded-lg p-6 shadow">
                    <h3 className="text-lg font-semibold mb-4">
                        Student Performance Distribution
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={80}
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <PieCell key={`cell-${index}`} fill={pieColors[index]} />
                                ))}
                            </Pie>
                            <ReTooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <ul className="mt-4 space-y-1 text-sm">
                        {pieData.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                                <span
                                    className="inline-block w-3 h-3 rounded-full"
                                    style={{ backgroundColor: pieColors[idx] }}
                                ></span>
                                {item.name}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Skills Performance */}
                <div className="bg-white rounded-2xl shadow p-6 w-full">
                    <h3 className="text-lg font-semibold">Average Performance by Skill Area</h3>
                    <p className="text-sm text-gray-500 mb-4">
                        Individual skill performance metrics and improvements
                    </p>

                    <div className="space-y-4">
                        {skills.map((skill, index) => (
                            <div key={index}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span>{skill.name}</span>
                                    <span className="font-medium">{skill.value}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="h-2 rounded-full"
                                        style={{
                                            width: `${skill.value}%`,
                                            backgroundColor: skill.color,
                                        }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Responsive Bar Chart */}
                    <div className="mt-6 bg-white rounded-xl shadow-md p-4 border border-gray-100">
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart
                                data={skills}
                                barCategoryGap="20%"
                                barSize={40}
                                margin={{ top: 10, right: 20, left: 0, bottom: 40 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis
                                    dataKey="name"
                                    tick={{ fontSize: 12, fill: "#6B7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    angle={-35}
                                    textAnchor="end"
                                />
                                <YAxis
                                    domain={[0, 100]}
                                    tick={{ fontSize: 12, fill: "#6B7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "white",
                                        borderRadius: "8px",
                                        border: "1px solid #E5E7EB",
                                        fontSize: "12px",
                                    }}
                                />
                                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                                    {skills.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Month-over-Month Improvement */}
                    <div className="mt-4 bg-white rounded-xl shadow-md p-4 border border-gray-200">
                        <h4 className="text-sm font-semibold mb-3">Month-over-Month Improvement</h4>
                        <div className="grid grid-cols-2 gap-3">
                            {improvement.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg shadow-sm border border-gray-200"
                                >
                                    <span className="text-sm">{item.name}</span>
                                    <span className="text-green-500 font-medium">{item.change}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Engagement Trends */}
            <div className="bg-white rounded-2xl shadow p-6 w-full">
                <h3 className="text-lg font-semibold">Student Engagement Trends</h3>
                <p className="text-sm text-gray-500 mb-4">
                    Monthly engagement patterns and learning time
                </p>

                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="month" />
                            <YAxis yAxisId="left" orientation="left" domain={[0, 60]} />
                            <YAxis yAxisId="right" orientation="right" domain={[0, 24]} />
                            <Tooltip />
                            <Bar yAxisId="left" dataKey="blue" fill="#3b82f6" radius={[5, 5, 0, 0]} />
                            <Bar yAxisId="right" dataKey="green" fill="#10b981" radius={[5, 5, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AnalyticChart;
