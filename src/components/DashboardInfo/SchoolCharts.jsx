import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const SchoolCharts = () => {
    const barData = [
        { name: "Class 1", students: 35 },
        { name: "Class 2", students: 32 },
        { name: "Class 3", students: 28 },
        { name: "Class 4", students: 30 },
        { name: "Class 5", students: 25 },
        { name: "Class 6", students: 27 },
        { name: "Class 7", students: 33 },
        { name: "Class 8", students: 34 },
    ];

    const pieData = [
        { name: "Excellent (90-100%)", value: 35, color: "#22c55e" },
        { name: "Good (80-89%)", value: 40, color: "#3b82f6" },
        { name: "Average (70-79%)", value: 15, color: "#facc15" },
        { name: "Needs Improvement", value: 10, color: "#ef4444" },
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bar Chart */}
            <div className="bg-white p-4 border rounded-lg shadow-sm">
                <h2 className="text-lg font-semibold text-blue-600">Class-wise Student Enrollment</h2>
                <p className="text-sm text-gray-500 mb-4">
                    Student distribution across different grades
                </p>
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={barData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="students" fill="#3b82f6" radius={[5, 5, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white p-4 border rounded-lg shadow-sm">
                <h2 className="text-lg font-semibold text-blue-500">Performance Distribution</h2>
                <p className="text-sm text-gray-500 mb-4">
                    Overall accuracy breakdown across all students
                </p>
                <div className="flex flex-col items-center">
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                dataKey="value"
                                cx="50%"
                                cy="50%"
                                outerRadius={70}
                                labelLine={false}
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>

                    {/* Legend in Column */}
                    <div className="mt-4 space-y-1 self-start">
                        {pieData.map((entry, index) => (
                            <div key={index} className="flex items-center text-sm text-gray-600">
                                <span
                                    className="w-3 h-3 rounded-full mr-2"
                                    style={{ backgroundColor: entry.color }}
                                ></span>
                                {entry.name}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SchoolCharts;
