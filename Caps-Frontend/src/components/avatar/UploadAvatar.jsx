'use-client'
import { usePathname } from "next/navigation";
import { useState } from 'react';
import ImageUploadZone from './ImageUploadZone'
import AvatarGrid from "./AvatarGrid";
import PreviewModal from "./PreviewModal";
import ScriptModal from "./ScriptModal"


const HIDE_NAVBAR_ROUTES = [
  "/avatar",
];

const UploadAvatar=()=>{
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedAvatar, setSelectedAvatar] = useState(null);
    const [showPreview, setShowPreview] = useState(false);
    const [showScript, setShowScript] = useState(false);
    const [uploadedImage, setUploadedImage] = useState(null);




    const categories = [
    { id: 'all', label: 'All' },
    { id: 'professional', label: 'Professional' },
    { id: 'animals', label: 'Animals' },
    { id: 'baby', label: 'Baby' },
    { id: 'robots', label: 'Robots' }
    ];



    const pathname = usePathname();
    const hideBar = HIDE_NAVBAR_ROUTES.includes(pathname);




    const handleImageUpload = (imageUrl) => {
        setUploadedImage(imageUrl);
        
        const uploadedAvatar = {
            id: 'uploaded',
            image: imageUrl,
            category: 'all'
        };

        setSelectedAvatar(uploadedAvatar);
        setShowScript(true);
    };

    const handlePreview = (avatar) => {
        setSelectedAvatar(avatar);
        setShowPreview(true);
    };


    const handleApply = (avatar) => {
        setSelectedAvatar(avatar);
        setShowScript(true);
    };


    if(showScript && selectedAvatar){
        return (
            <ScriptModal 
                    avatar={selectedAvatar}
                    onClose={() => setShowScript(false)}
            />
        );
    }



    return (
            <div className="container max-w-6xl px-4 py-8 mx-auto">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0 mb-[32px] text-center sm:text-left">
                    
                    {/* Back Button */}
                    <button
                    onClick={() => window.history.back()}
                    className="items-center hidden gap-2 p-1 text-gray-600 transition border border-gray-100 rounded-md md:flex hover:text-gray-800 hover:bg-gray-100"
                    >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    back
                    </button>

                    {/* Heading */}
                    <h1 className="text-2xl sm:text-3xl text-center text-gray-900 font-[Anton]">Create Avatar Video</h1>

                    {/* Spacer to match the back button width */}
                    <div className="hidden w-20 sm:block"></div>
                </div>



                {/* Upload Zone */}
                <ImageUploadZone onImageUpload={handleImageUpload} />



                {/* Category-Tabs */}
                <div className="mt-5 mb-8">
                    <h2 className="text-lg sm:text-xl mb-4 text font-[900] text-gray-900">Choose Premade Avatar</h2>
                    <div className="flex flex-wrap sm:flex-nowrap">
                    {categories.map((category) => (
                        <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`px-3 py-1.5 text-sm rounded-md font-black transition-all ${
                            selectedCategory === category.id
                            ? 'bg-blue-50 bg-opacity-[30%] text-blue-600 shadow-md'
                            : 'text-gray-600 hover:text-gray-800 text-opacity'
                        }`}
                        >
                        {category.label}
                        </button>
                    ))}
                    </div>
                </div>



                {/* Avatar Grid */}
                <AvatarGrid 
                    category={selectedCategory} 
                    onPreview={handlePreview}
                    onApply={handleApply}
                />


                {/* Modals */}
                {showPreview && selectedAvatar && (
                    <PreviewModal 
                    avatar={selectedAvatar}
                    onClose={() => setShowPreview(false)}
                    onGenerate={() => {
                        setShowPreview(false);
                        setShowScript(true);
                    }}
                    />
                )}
            </div>
);
}

export default UploadAvatar