import React, { useState } from 'react';
import TaskWrapper from '../components/TaskWrapper';

export default function Task7_Toggle() {
    const [isOn, setIsOn] = useState(false);

    const handleToggle = () => {
        setIsOn((prev) => !prev);
    };

    return (
        <TaskWrapper
            title="Task 7: Boolean Toggle"
            goal="Toggle a boolean state safely using the previous state."
            mentalModel={
                <>
                    <p className="mb-4">
                        <strong>Use 'not' on previous state.</strong> The pattern <code>setBoolean(prev =&gt; !prev)</code> is the industry standard for toggles.
                    </p>
                    <pre className="bg-slate-800 p-2 rounded text-xs mb-4 text-teal-200">
                        {`setIsOn(prev => !prev);`}
                    </pre>
                    <p>
                        It guarantees you are toggling the <em>latest</em> value, even if the user clicks rapidly or the update is batched with others.
                    </p>
                </>
            }
        >
            <div className="flex flex-col items-center justify-center min-h-[150px]">
                <div
                    onClick={handleToggle}
                    className={`w-24 h-12 rounded-full p-1 cursor-pointer transition-colors duration-300 ease-in-out ${isOn ? 'bg-green-500' : 'bg-slate-300'
                        }`}
                >
                    <div
                        className={`bg-white w-10 h-10 rounded-full shadow-md transform transition-transform duration-300 ease-in-out flex items-center justify-center ${isOn ? 'translate-x-12' : 'translate-x-0'
                            }`}
                    >
                        {isOn ? 'ON' : 'OFF'}
                    </div>
                </div>
                <p className="mt-6 text-slate-500 font-medium">
                    Status: <strong className={isOn ? 'text-green-600' : 'text-slate-500'}>{isOn ? 'Active' : 'Inactive'}</strong>
                </p>
            </div>
        </TaskWrapper>
    );
}
