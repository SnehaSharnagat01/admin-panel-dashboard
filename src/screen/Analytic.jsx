import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { RiSearchLine, RiArrowDownSLine } from '@remixicon/react';

const data = [
    { name: 'Jan', value: 2100 }, { name: 'Feb', value: 1500 }, { name: 'Mar', value: 1600 },
    { name: 'Apr', value: 1900 }, { name: 'May', value: 1600 }, { name: 'Jun', value: 1900 },
    { name: 'Jul', value: 2600 }, { name: 'Aug', value: 2400 }, { name: 'Sep', value: 2800 },
    { name: 'Oct', value: 3500 }, { name: 'Nov', value: 2900 }, { name: 'Dec', value: 3300 },
];

export default function Analytic() {
    return (
        <div className="bg-[#F5F7FB] p-6 rounded-lg shadow-sm border border-gray-100 w-full">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-gray-600 font-semibold text-lg">Recent Movement</h3>

                <div className="flex gap-2">
                    {/* Month Dropdown */}
                    <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 px-3 py-1 rounded text-sm text-gray-500 cursor-pointer">
                        Jan <RiArrowDownSLine size={16} />
                    </div>
                    {/* Search Bar */}
                    <div className="flex items-center bg-gray-50 border border-gray-200 px-3 py-1 rounded">
                        <RiSearchLine size={16} className="text-gray-400 mr-2" />
                        <input type="text" placeholder="Search" className="bg-transparent outline-none text-sm w-24" />
                    </div>
                </div>
            </div>

            {/* Chart Section */}
            <div className="h-[300px] w-[50%]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} ticks={[1000, 2000, 3000, 4000]} />
                        <Tooltip />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#3b82f6"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorValue)"
                            dot={{ r: 4, fill: "#fff", stroke: "#3b82f6", strokeWidth: 2 }}
                            activeDot={{ r: 6 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
