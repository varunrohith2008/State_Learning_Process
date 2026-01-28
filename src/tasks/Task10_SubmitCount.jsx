import React, { useState } from 'react';
import TaskWrapper from '../components/TaskWrapper';

export default function Task10_SubmitCount() {
    const [submissions, setSubmissions] = useState(0);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Always safer to use functional update for counters
        setSubmissions(prev => prev + 1);
    };

    return (
        <TaskWrapper
            title="Task 10: Submission Count"
            goal="Track form submissions accurately using functional state updates."
            mentalModel={
                <>
                    <p className="mb-4">
                        <strong>Reliable Counters.</strong> When tracking events like submissions, clicks, or API calls, always use <code>prev =&gt; prev + 1</code>.
                    </p>
                    <p>
                        This ensures that even if the user spams the submit button, every click is counted safely, independent of the current render cycle's snapshot.
                    </p>
                </>
            }
        >
            <div className="flex flex-col items-center space-y-6">
                <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
                    <button
                        type="submit"
                        className="w-32 h-32 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-xl shadow-xl shadow-blue-500/40 active:scale-95 transition-all flex items-center justify-center border-4 border-white ring-4 ring-blue-200"
                    >
                        Submit
                    </button>
                    <p className="text-slate-500 text-sm">Click rapidly!</p>
                </form>

                <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl">
                    <p className="text-slate-400 text-xs uppercase font-bold tracking-widest text-center mb-1">Total Submissions</p>
                    <p className="text-5xl font-mono font-bold text-center text-green-400">{submissions}</p>
                </div>
            </div>
        </TaskWrapper>
    );
}
