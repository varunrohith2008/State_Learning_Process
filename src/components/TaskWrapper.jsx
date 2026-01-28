import React from 'react';

export default function TaskWrapper({ title, goal, mentalModel, children }) {
    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="border-b border-slate-200 pb-4">
                <h2 className="text-3xl font-extrabold text-slate-900">{title}</h2>

            </div>

            {/* Recursive Mental Model Card (Before/After logic often helps to see first, but here we show Demo then Explanation) */}

            {/* Question / Goal Area */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <h3 className="text-sm font-bold text-yellow-800 uppercase tracking-wide mb-1">Question</h3>
                <p className="text-yellow-900 font-medium">{goal}</p>
            </div>

            {/* Interactive Demo Area */}
            <section className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100">
                <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex justify-between items-center">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Interactive Workbench</span>
                    <div className="flex space-x-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                </div>
                <div className="p-8">
                    {children}
                </div>
            </section>
        </div>
    );
}
