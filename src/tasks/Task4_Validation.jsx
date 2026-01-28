import React, { useState } from 'react';
import TaskWrapper from '../components/TaskWrapper';

export default function Task4_Validation() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setSuccess(false);

        // Validation Logic (Fail Fast)
        if (password.length < 5) {
            setError('Password must be at least 5 characters long');
            return; // Stop execution here
        }

        // Only runs if validation passes
        setSuccess(true);
        // Simulate API call
        console.log('Submitting:', password);
    };

    return (
        <TaskWrapper
            title="Task 4: Form Validation"
            goal="Use early returns to handle validation logic cleanly."
            mentalModel={
                <>
                    <p className="mb-4">
                        <strong>Fail Fast Pattern.</strong> Instead of nesting <code>if/else</code> blocks, check for failure conditions first and <code>return</code> immediately.
                    </p>
                    <pre className="bg-slate-800 p-2 rounded text-xs mb-4 text-purple-200">
                        {`if (password.length < 5) {
  setError("Too short");
  return; // Stop!
}

// Code below only runs if valid
submitData();`}
                    </pre>
                    <p>
                        This keeps your "happy path" code at the bottom level of indentation, making it easier to read and maintain.
                    </p>
                </>
            }
        >
            <div className="max-w-xs mx-auto">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 outline-none transition-all ${error
                                    ? 'border-red-300 focus:ring-red-200 focus:border-red-500'
                                    : 'border-slate-300 focus:ring-blue-500 focus:border-blue-500'
                                }`}
                            placeholder="••••••"
                        />
                        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors shadow-lg shadow-blue-500/30"
                    >
                        Sign Up
                    </button>

                    {success && (
                        <div className="p-3 bg-green-100 text-green-700 text-center rounded-lg animate-pulse">
                            ✅ Validated & Submitted!
                        </div>
                    )}
                </form>
            </div>
        </TaskWrapper>
    );
}
