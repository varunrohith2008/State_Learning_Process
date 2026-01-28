import React, { useState } from 'react';
import TaskWrapper from '../components/TaskWrapper';

export default function Task3_MultiInput() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        // One handler for all inputs using Computed Property Names
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    return (
        <TaskWrapper
            title="Task 3: Multiple Inputs"
            goal="Handle multiple form fields with a single change handler using the 'name' attribute."
            mentalModel={
                <>
                    <p className="mb-4">
                        <strong>Computed Property Names.</strong> You don't need separate functions like <code>handleNameChange</code>, <code>handleEmailChange</code>, etc.
                    </p>
                    <pre className="bg-slate-800 p-2 rounded text-xs mb-4 text-blue-200">
                        {`setFormData(prev => ({
  ...prev,
  [e.target.name]: e.target.value
}));`}
                    </pre>
                    <p>
                        The <code>[name]</code> syntax uses the string value of `name` (e.g., "email") as the key. This scales to forms with dozens of fields easily.
                    </p>
                </>
            }
        >
            <div className="max-w-md mx-auto space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="John"
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Doe"
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                </div>

                <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 mt-4">
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Live State Preview</p>
                    <pre className="text-sm font-mono text-slate-700">
                        {JSON.stringify(formData, null, 2)}
                    </pre>
                </div>
            </div>
        </TaskWrapper>
    );
}
