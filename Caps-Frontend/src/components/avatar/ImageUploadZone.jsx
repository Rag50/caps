import React, { useCallback, useState } from 'react';

const ImageUploadZone = ({ onImageUpload }) => {
    const [isDragOver, setIsDragOver] = useState(false);



    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragOver(false);
        const files = Array.from(e.dataTransfer.files);
        const imageFile = files.find((file) => file.type.startsWith('image/'));
        if (imageFile) {
            const reader = new FileReader();
            reader.onload = () => {
                if (reader.result) {
                    onImageUpload(reader.result);
                }
            };
        reader.readAsDataURL(imageFile);
        }
    }, [onImageUpload]);


    const handleFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = () => {
            if (reader.result) {
            onImageUpload(reader.result);
            }
        };
        reader.readAsDataURL(file);
        }
  };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };



  return (
    <div className="md:mb-[42px]">
      <div
        className={`border-2 border-dashed bg-gray-50 rounded-xl md:w-[1122px] md:h-[209px] p-3 text-center transition-all duration-200 ${
          isDragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
      >
        <div className="relative flex flex-col items-center">
            <div className="relative flex items-center justify-center w-16 h-16">
                <img
                    src="../../assets/Vector.png"
                    alt="upload icon"
                    className="object-contain w-10 h-10"
                />
            </div>
            <div>
                <p className="text-lg font-[900] text-gray-900">
                Drag and drop photos to <span className="text-blue-600 font-[900]">upload</span>
                </p>
                <p className="mb-4 text-gray-500">
                Upload PNG, JPG, HEIC, or WebP file up to 20MB
                </p>

                <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
                />
                <button
                type="button"
                onClick={() => document.getElementById('file-upload')?.click()}
                className="px-4 py-2 text-sm text-gray-700 transition border border-gray-300 rounded-md hover:bg-gray-50"
                >
                Select file
                </button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default ImageUploadZone
