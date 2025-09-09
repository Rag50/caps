import React from 'react';
import { X } from 'lucide-react';

const PreviewModal = ({ avatar, onClose, onGenerate }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="relative bg-white rounded-2xl p-8 max-w-lg w-full mx-4 animate-scale-in">
            
            {/* Close Button (top right) */}
            <div className="absolute right-8 mb-4">
            <button
                onClick={onClose}
                className="h-7 w-7 p-0 text-white bg-black flex items-center justify-center rounded"
            >
                <X className="w-4 h-4" />
            </button>
            </div>

            {/* Image Preview */}
            <div className="text-center">
                <div className="h-48 flex items-center justify-center mx-auto mb-6 rounded-xl overflow-hidden bg-gray-100">
                    <img
                    src={avatar.image}
                    alt="Avatar preview"
                    className="h-full object-contain"
                    />
                </div>

                {/* Generate Button */}
                <button
                    onClick={onGenerate}
                    className="w-[250px] bg-black hover:bg-gray-800 text-white py-3 rounded-full font-medium"
                >
                    Generate video with this avatar
                </button>
            </div>

        </div>
    </div>
  );
};

export default PreviewModal;
