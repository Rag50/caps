"use client";
import React from 'react';
import Login from '../auth/Login';
import { X } from 'lucide-react';

const LoginPopup = ({ onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    {/* Backdrop */}
    <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
    />

    {/* Modal Content */}
    <div className="relative z-50 w-full max-w-[453px]">
        {/* Close Button */}
        <button
            onClick={onClose}
            className="absolute right-2 top-11 sm:-top-[6.4rem] z-10 p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
            <X className="w-8 h-8 text-gray-700" />
        </button>

        <Login
            onLoginSuccess={onClose}
            className="mt-0"
            isPopup={true}
        />
    </div>
</div>
    );
};

export default LoginPopup;
