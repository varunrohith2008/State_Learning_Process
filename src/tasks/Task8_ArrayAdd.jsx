import React, { useState } from 'react';
import TaskWrapper from '../components/TaskWrapper';

export default function Task8_ArrayAdd() {
    const [items, setItems] = useState(['Apple', 'Banana']);

    const handlePush = () => {
        // WRONG: Mutates array
        items.push('Orange');
        console.log('Items pushed:', items);
        // React sees same reference -> No re-render
        setItems(items);
    };

    const handleSpread = () => {
        // CORRECT: New array reference
        setItems((prev) => [...prev, 'Orange']);
    };

    return (
        <TaskWrapper
            title="Task 8: Immutable Arrays"
            goal="Add items to an array without mutation (no .push())."
            mentalModel={
                <>
                    <p className="mb-4">
                        <strong>Arrays are Objects.</strong> <code>push()</code> modifies the array in place.
                    </p>
                    <pre className="bg-slate-800 p-2 rounded text-xs mb-4 text-orange-200">
                        {`// Wrong
const arr = state;
arr.push(newItem); // Mutation!
setState(arr); // Reference is same`}
                    </pre>
                    <p>
                        <strong>Spread Syntax (Correct):</strong> <code>[...prev, newItem]</code> creates a brand new array containing the old items plus the new one.
                    </p>
                </>
            }
        >
            <div className="flex flex-col items-center space-y-6">
                <ul className="bg-white border text-center p-6 rounded-2xl shadow-sm w-full max-w-xs min-h-[100px]">
                    {items.map((item, index) => (
                        <li key={index} className="border-b last:border-0 border-slate-100 py-2 text-slate-700 animate-slide-up">
                            {index + 1}. {item}
                        </li>
                    ))}
                </ul>

                <div className="flex gap-4">
                    <button
                        onClick={handlePush}
                        className="px-5 py-2 bg-red-100 text-red-700 font-bold rounded-lg border border-red-200 hover:bg-red-200 active:scale-95 transition-all text-sm"
                    >
                        .push() (Wrong)
                    </button>

                    <button
                        onClick={handleSpread}
                        className="px-5 py-2 bg-green-100 text-green-700 font-bold rounded-lg border border-green-200 hover:bg-green-200 active:scale-95 transition-all text-sm"
                    >
                        [...prev, new] (Correct)
                    </button>
                </div>
            </div>
        </TaskWrapper>
    );
}
