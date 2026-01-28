import React, { useState } from 'react';
import TaskWrapper from '../components/TaskWrapper';

export default function Task5_Conditional() {
    const [showSecret, setShowSecret] = useState(false);

    return (
        <TaskWrapper
            title="Task 5: Conditional Rendering"
            goal="Render different UI based on state using logical operators."
            mentalModel={
                <>
                    <p className="mb-4">
                        <strong>Short-Circuit Evaluation.</strong> In JSX, you can use JavaScript logical operators directly.
                    </p>
                    <pre className="bg-slate-800 p-2 rounded text-xs mb-4 text-pink-200">
                        {`{showSecret && <SecretComponent />}`}
                    </pre>
                    <p>
                        If <code>showSecret</code> is true, React renders the right side. If false, it renders nothing (null). This is cleaner than ternary operators for simple show/hide logic.
                    </p>
                </>
            }
        >
            <div className="flex flex-col items-center space-y-6 min-h-[200px] justify-center">
                <button
                    onClick={() => setShowSecret((prev) => !prev)}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-full transition-all shadow-lg shadow-purple-500/30 active:scale-95"
                >
                    {showSecret ? 'Hide Secret' : 'Show Secret'}
                </button>

                {showSecret && (
                    <div className="animate-bounce-in p-6 bg-yellow-100 border-2 border-yellow-400 text-yellow-800 rounded-xl shadow-xl transform transition-all duration-500">
                        <span className="text-2xl mr-2">🤫</span>
                        <span className="font-bold">The secret code is: Tacos</span>
                    </div>
                )}
            </div>
        </TaskWrapper>
    );
}
