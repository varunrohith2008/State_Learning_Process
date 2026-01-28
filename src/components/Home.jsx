import React from 'react';
import { Link } from 'react-router-dom';

const tasks = [
    { id: 1, label: 'Batching', desc: 'Understand how React batches state updates.' },
    { id: 2, label: 'Immutable Obj', desc: 'Updating objects without mutating state directly.' },
    { id: 3, label: 'Multi Input', desc: 'Handling multiple inputs with a single state object.' },
    { id: 4, label: 'Validation', desc: 'Simple form validation logic.' },
    { id: 5, label: 'Conditional', desc: 'Conditionally rendering components based on state.' },
    { id: 6, label: 'Correct Inc', desc: 'Using functional updates for counters.' },
    { id: 7, label: 'Safe Toggle', desc: 'Toggling state correctly.' },
    { id: 8, label: 'Array Add', desc: 'Adding items to an array immutably.' },
    { id: 9, label: 'Batch Compare', desc: 'Comparing batched vs non-batched updates.' },
    { id: 10, label: 'Submit Count', desc: 'Tracking form submissions.' },
];

export default function Home() {
    return (
        <div className="max-w-2xl mx-auto pt-10">
            <h1 className="text-3xl font-bold mb-6 text-slate-900">React State Tasks</h1>
            <p className="mb-8 text-slate-600">Select a task to explore specific React concepts.</p>

            <ul className="space-y-4">
                {tasks.map((task) => (
                    <li key={task.id}>
                        <Link
                            to={`/task-${task.id}`}
                            className="block p-4 border rounded hover:bg-slate-50 hover:border-blue-400 transition-colors"
                        >
                            <span className="font-bold text-blue-600 mr-2">Task {task.id}:</span>
                            <span className="font-medium text-slate-800">{task.label}</span>
                            <div className="text-slate-500 text-sm mt-1 ml-0 md:ml-0">
                                {task.desc}
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
