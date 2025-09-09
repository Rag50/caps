"use client"

import React, { useState } from 'react';

// This component encapsulates the entire verification UI and logic.
// In a real React application, you would place the Google Fonts <link> tag 
// in your main public/index.html file or a layout component.
// The body styles would typically be in a global CSS file (e.g., index.css or globals.css).

const VerificationForm = ({ onVerify }) => {
    // State to hold the input value and any error message
    const [docId, setDocId] = useState('');
    const [error, setError] = useState('');

    // Handles the form submission
    const handleSubmit = (event) => {
        event.preventDefault();
        const success = onVerify(docId);
        if (!success) {
            setError('Invalid verification code. Please try again.');
        } else {
            setError(''); // Clear error on success
        }
    };

    return (
        <div className="p-8 transition-opacity duration-500 bg-gray-100 shadow-lg rounded-xl">
            <h1 className="mb-6 text-2xl font-bold text-center text-gray-800">Document Verification System</h1>
            
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="doc-id" className="block mb-2 text-sm font-medium text-gray-600">Docs ID:</label>
                    <input 
                        type="text" 
                        id="doc-id" 
                        name="doc-id" 
                        value={docId}
                        onChange={(e) => setDocId(e.target.value)}
                        placeholder="Enter your verification code" 
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${error ? 'border-red-500' : 'border-gray-300'}`}
                    />
                </div>

                {/* Error message container */}
                <p className="h-5 mb-4 text-sm text-center text-red-500">{error}</p>

                <button type="submit" className="w-full px-4 py-2 font-semibold text-white transition-transform transform bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 hover:scale-105">
                    Verify Now
                </button>
            </form>
        </div>
    );
};

const VerificationResult = ({ onReset }) => {
    return (
        <div className="p-8 text-center transition-opacity duration-500 bg-gray-100 shadow-lg rounded-xl">
            <h1 className="mb-4 text-2xl font-bold text-green-600">Document Verification Successful</h1>
            
            {/* Success Icon */}
            <div className="flex justify-center mb-6">
                 <svg className="w-20 h-20 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>

            <div className="p-6 text-left border border-gray-200 rounded-lg bg-gray-50">
                <h2 className="mb-4 text-lg font-semibold text-gray-800">Verified Credentials</h2>
                <div className="space-y-3 text-gray-700">
                    <p><strong className="font-medium text-gray-900">Name:</strong> Uttam</p>
                    <p><strong className="font-medium text-gray-900">Role:</strong> Frontend Developer (Remote)</p>
                    <p><strong className="font-medium text-gray-900">Duration:</strong> 10 weeks</p>
                </div>
            </div>
             <button onClick={onReset} className="w-full px-4 py-2 mt-8 font-semibold text-white transition-transform transform bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 hover:scale-105">
                    Verify Another
            </button>
        </div>
    );
};

const page = () => {
    // State to track whether the code has been successfully verified
    const [isVerified, setIsVerified] = useState(false);
    
    // The correct verification code
    const CORRECT_CODE = 'BEENFD762';

    // This function is passed to the form to handle the verification logic
    const handleVerification = (enteredCode) => {
        if (enteredCode.trim().toUpperCase() === CORRECT_CODE) {
            setIsVerified(true);
            return true; // Indicate success
        }
        return false; // Indicate failure
    };

    // This function resets the state to show the form again
    const resetVerification = () => {
        setIsVerified(false);
    };

    return (
        // This main div simulates the <body> tag from the original HTML
        <div className="flex items-center justify-center min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
            <div className="w-full max-w-md p-4 mx-auto">
                {/* Conditionally render the form or the result based on the isVerified state */}
                {isVerified ? (
                    <VerificationResult onReset={resetVerification} />
                ) : (
                    <VerificationForm onVerify={handleVerification} />
                )}
            </div>
        </div>
    );
}

export default page