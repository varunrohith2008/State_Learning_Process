import React, { useState, useEffect } from 'react';
import TaskWrapper from '../components/TaskWrapper';

export default function Task9_BatchingCompare() {
    const [count, setCount] = useState(0);
    const [renderCount, setRenderCount] = useState(0);

    useEffect(() => {
        setRenderCount(c => c + 1);
    }, [count]);

    const handleBatchedUpdate = () => {
        // 3 updates, 1 re-render (usually), result +3
        setCount(c => c + 1);
        setCount(c => c + 1);
        setCount(c => c + 1);
    };

    const handleBadBatching = () => {
        // 3 updates, 1 re-render (usually), result +1 (due to snapshot)
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);
    };

    return (
        <TaskWrapper
            title="Task 9: Batching Comparison"
            goal="Observe how React batches updates to minimize re-renders."
            mentalModel={
                <>
                    <p className="mb-4">
                        <strong>Automatic Batching.</strong> React groups multiple state updates into a single re-render for better performance.
                    </p>
                    <p className="mb-2">
                        Even though we call <code>setCount</code> 3 times, verify the <strong>Render Count</strong>. It should ideally increase by only 1.
                    </p>
                    <p>
                        The difference is whether we used the <em>Snapshotted</em> Value (1+1+1=1) or the <em>Pending</em> Value (1, then 2, then 3).
                    </p>
                </>
            }
        >
            <div className="flex flex-col items-center space-y-8">
                <div className="grid grid-cols-2 gap-8 w-full max-w-sm">
                    <div className="bg-slate-50 p-4 rounded-xl text-center border border-slate-200">
                        <div className="text-xs uppercase font-bold text-slate-400">Count Value</div>
                        <div className="text-4xl font-bold text-blue-600">{count}</div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl text-center border border-slate-200">
                        <div className="text-xs uppercase font-bold text-slate-400">Render Count</div>
                        <div className="text-4xl font-bold text-purple-600">{renderCount}</div>
                    </div>
                </div>

                <div className="flex flex-col gap-3 w-full max-w-sm">
                    <button
                        onClick={handleBadBatching}
                        className="w-full px-4 py-3 bg-red-100 text-red-800 font-bold rounded-lg hover:bg-red-200 transition-colors"
                    >
                        Previous Value (Snapshot) &rarr; +1
                    </button>

                    <button
                        onClick={handleBatchedUpdate}
                        className="w-full px-4 py-3 bg-green-100 text-green-800 font-bold rounded-lg hover:bg-green-200 transition-colors"
                    >
                        Functional Update (Prev) &rarr; +3
                    </button>
                </div>

                <button onClick={() => { setCount(0); setRenderCount(0); }} className="text-sm text-slate-400 underline">Reset</button>
            </div>
        </TaskWrapper>
    );
}
