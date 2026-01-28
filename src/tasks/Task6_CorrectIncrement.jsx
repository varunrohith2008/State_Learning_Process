import React, { useState } from 'react';
import TaskWrapper from '../components/TaskWrapper';

export default function Task6_CorrectIncrement() {
    const [score, setScore] = useState(0);

    const handleTriplePoint = () => {
        // Correctly queues 3 updates
        setScore((prev) => prev + 1);
        setScore((prev) => prev + 1);
        setScore((prev) => prev + 1);
    };

    return (
        <TaskWrapper
            title="Task 6: Multiple State Updates"
            goal="Ensure multiple updates within the same event loop are calculated correctly."
            mentalModel={
                <>
                    <p className="mb-4">
                        <strong>The Queue.</strong> When you provide a function <code>n =&gt; n + 1</code>, React pushes it to a queue.
                    </p>
                    <div className="bg-slate-800 p-2 rounded text-xs mb-4 text-green-200">
                        {`// React's internal queue execution:
1. prev = 0; return 0 + 1 (1)
2. prev = 1; return 1 + 1 (2)
3. prev = 2; return 2 + 1 (3)
// Final State: 3`}
                    </div>
                    <p>
                        If you just passed <code>score + 1</code>, React would just replace 0 with 1 three times. Functional updates chain the results together.
                    </p>
                </>
            }
        >
            <div className="flex flex-col items-center space-y-8">
                <div className="text-5xl font-bold text-slate-900">
                    Score: <span className="text-blue-600">{score}</span>
                </div>

                <button
                    onClick={handleTriplePoint}
                    className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-xl shadow-orange-500/30 transform hover:-translate-y-1 transition-all"
                >
                    Score Triple Point! (+3)
                </button>

                <button
                    onClick={() => setScore(0)}
                    className="text-slate-400 text-sm hover:text-slate-600"
                >
                    Reset
                </button>
            </div>
        </TaskWrapper>
    );
}
