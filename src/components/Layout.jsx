import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const tasks = [
    { id: 1, label: 'Batching' },
    { id: 2, label: 'Immutable Obj' },
    { id: 3, label: 'Multi Input' },
    { id: 4, label: 'Validation' },
    { id: 5, label: 'Conditional' },
    { id: 6, label: 'Correct Inc' },
    { id: 7, label: 'Safe Toggle' },
    { id: 8, label: 'Array Add' },
    { id: 9, label: 'Batch Compare' },
    { id: 10, label: 'Submit Count' },
];

export default function Layout() {
    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white">
            {/* Simple Top Navigation */}
            <nav className="border-b border-gray-200 px-6 py-4 flex flex-wrap gap-4 items-center bg-white sticky top-0 z-10">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "font-bold text-blue-600" : "text-gray-600 hover:text-blue-500"
                    }
                >
                    Home
                </NavLink>
                <div className="h-4 w-px bg-gray-300 mx-2 hidden sm:block"></div>
                {tasks.map((task) => (
                    <NavLink
                        key={task.id}
                        to={`/task-${task.id}`}
                        className={({ isActive }) =>
                            isActive ? "font-bold text-blue-600" : "text-gray-600 hover:text-blue-500"
                        }
                    >
                        Task {task.id}
                    </NavLink>
                ))}
            </nav>

            {/* Main Content */}
            <main className="p-6 max-w-5xl mx-auto">
                <Outlet />
            </main>
        </div>
    );
}
