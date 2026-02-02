
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { UserProgress } from '../../types';

interface ProgressStatsProps {
    progress: UserProgress;
}

const ProgressStats: React.FC<ProgressStatsProps> = ({ progress }) => {
    const chartData = progress.testScores.map(score => ({
        name: score.date,
        score: (score.score / score.total) * 100
    })).slice(-7); // Last 7 tests

    const completedCount = progress.completedLessons.length;
    const totalInRoadmap = progress.currentRoadmap.length;
    const completionRate = totalInRoadmap > 0 ? (completedCount / totalInRoadmap) * 100 : 0;

    const pieData = [
        { name: 'Hoàn thành', value: completedCount, color: '#10b981' },
        { name: 'Còn lại', value: totalInRoadmap - completedCount, color: '#e2e8f0' }
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="font-bold text-slate-800 text-lg">Kết quả học tập gần đây</h3>
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">Hiệu năng (%)</span>
                </div>
                <div className="h-64 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <Tooltip
                                cursor={{ fill: '#f8fafc' }}
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                            />
                            <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                                {chartData.map((_entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === chartData.length - 1 ? '#3b82f6' : '#94a3b8'} opacity={0.8} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-slate-800 text-lg mb-8 text-center md:text-left">Tiến độ lộ trình</h3>
                <div className="flex flex-col md:flex-row items-center justify-around gap-8">
                    <div className="h-48 w-48 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-black text-slate-800">{Math.round(completionRate)}%</span>
                            <span className="text-xs text-slate-400 font-bold">Xong</span>
                        </div>
                    </div>
                    <div className="space-y-4 flex-1">
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                            <p className="text-xs text-slate-400 font-bold uppercase mb-1">Tổng chủ đề</p>
                            <p className="text-2xl font-black text-slate-800">{totalInRoadmap}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-green-50 border border-green-100">
                            <p className="text-xs text-green-600 font-bold uppercase mb-1">Đã hoàn thành</p>
                            <p className="text-2xl font-black text-green-800">{completedCount}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProgressStats;
