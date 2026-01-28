import React, { useState } from 'react';
import TaskWrapper from '../components/TaskWrapper';

export default function Task2_Immutable() {
    const [user, setUser] = useState({ name: 'Alice', age: 25 });

    const handleMutation = () => {
        // WRONG: Direct mutation
        user.age += 1;
        console.log('Mutated user:', user);
        // React sees the same reference, so it may bail out of re-render
        setUser(user);
        // Note: In some React versions/modes, it might force update if you pass the same object, 
        // but the mental model is "it relies on reference change". 
        // Explicitly, React guarantees a bailout if Object.is(old, new) is true.
    };

    const handleImmutableUpdate = () => {
        // CORRECT: Create new object reference
        setUser({ ...user, age: user.age + 1 });
    };

    return (
        <TaskWrapper
            title="Task 2: Immutable Updates"
            goal="Understand why mutating an object directly prevents React from detecting changes."
            mentalModel={
                <>
                    <p className="mb-4">
                        <strong>React compares by Reference (Shallow Check).</strong>
                    </p>
                    <div className="bg-slate-800 p-2 rounded text-xs mb-4 text-orange-200">
                        {`// React checks:
if (newState === oldState) {
  // Do nothing (Optimization)
}`}
                    </div>
                    <p className="mb-2">
                        <strong>Mutation (Wrong):</strong> Modifying properties like <code>user.age++</code> changes the heap data but keeps the <em>same memory address</em>. React thinks nothing changed.
                    </p>
                    <p>
                        <strong>Immutable (Correct):</strong> Generating a new object <code>{`{...user}`}</code> creates a <em>new memory address</em>. React sees the difference and updates the DOM.
                    </p>
                </>
            }
        >
            <div className="flex flex-col items-center space-y-8">
                <div className="bg-white border text-center p-8 rounded-2xl shadow-sm min-w-[200px]">
                    <p className="text-sm text-slate-400 uppercase font-bold tracking-wider mb-2">Current State</p>
                    <p className="text-xl font-medium text-slate-800">Name: {user.name}</p>
                    <p className="text-4xl font-bold text-blue-600 mt-2">Age: {user.age}</p>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={handleMutation}
                        className="px-6 py-3 bg-red-100 text-red-700 font-bold rounded-xl border border-red-200 hover:bg-red-200 active:scale-95 transition-all"
                    >
                        Mutate Obj (Won't Render)
                    </button>

                    <button
                        onClick={handleImmutableUpdate}
                        className="px-6 py-3 bg-green-100 text-green-700 font-bold rounded-xl border border-green-200 hover:bg-green-200 active:scale-95 transition-all"
                    >
                        New Object (Works)
                    </button>
                </div>
                <p className="text-xs text-slate-400 max-w-xs text-center">
                    *Check console to see the mutation happening despite no internal re-render.
                </p>
            </div>
        </TaskWrapper>
    );
}
