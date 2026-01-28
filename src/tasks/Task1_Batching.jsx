import React, { useState } from 'react';
import TaskWrapper from '../components/TaskWrapper';

export default function Task1_Batching() {
    const [count, setCount] = useState(0);

    const handleWrongIncrement = () => {
        // This will only increment by 1 because 'count' is fixed in this render scope
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);
    };

    const handleCorrectIncrement = () => {
        // This will increment by 3 because it uses the latest state
        setCount((prev) => prev + 1);
        setCount((prev) => prev + 1);
        setCount((prev) => prev + 1);
    };

    return (
        <TaskWrapper
            title="Task 1: State Batching"
            goal="Understand why multiple setState calls might not work as expected without functional updates."
            mentalModel={
                <>
                    <p className="mb-4">
                        <strong>State is a snapshot.</strong> When React calls your component, it gives you a snapshot of the state for <em className="text-white">that specific render</em>.
                    </p>
                    <p className="mb-2">
                        In the "Wrong" example:
                    </p>
                    <pre className="bg-slate-800 p-2 rounded text-xs mb-4 text-red-200">
                        {`setCount(0 + 1); // count is still 0
setCount(0 + 1); // count is still 0
setCount(0 + 1); // count is still 0`}
                    </pre>
                    <p>
                        React waits until the event handler finishes, then re-renders <strong>once</strong> with the final result (1).
                        To fix this, use the <strong>Functional Update</strong> form <code>setCount(prev =&gt; prev + 1)</code>, which receives the pending state.
                    </p>
                </>
            }
        >
            <div className="flex flex-col items-center justify-center space-y-8">
                <div className="text-6xl font-black text-slate-900 bg-white border-4 border-slate-100 p-10 rounded-3xl shadow-sm">
                    {count}
                </div>

                <div className="flex flex-wrap gap-4 justify-center">
                    <button
                        onClick={handleWrongIncrement}
                        className="px-6 py-3 bg-red-100 hover:bg-red-200 text-red-700 font-bold rounded-xl transition-colors border border-red-200"
                    >
                        Add +3 (Wrong)
                    </button>

                    <button
                        onClick={handleCorrectIncrement}
                        className="px-6 py-3 bg-green-100 hover:bg-green-200 text-green-700 font-bold rounded-xl transition-colors border border-green-200"
                    >
                        Add +3 (Correct)
                    </button>
                </div>

                <button
                    onClick={() => setCount(0)}
                    className="text-slate-400 hover:text-slate-600 text-sm font-medium underline decoration-slate-300 underline-offset-4"
                >
                    Reset Counter
                </button>
            </div>
        </TaskWrapper>
    );
}
