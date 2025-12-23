'use client' ;
import React from 'react';

/**
 * EditLoading component
 * Recreates the UI skeleton shown in the reference image.
 * Uses Tailwind CSS for responsiveness and animations.
 */
const EditLoading = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-200 font-sans">
      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-4xl mx-auto w-full">
        {/* Outer Container mimicking the slightly inset rounded white panel */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 min-h-[80vh]">
          
          {/* Top Row: Two equal width blocks */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="h-16 md:h-20 bg-gray-100 rounded-xl animate-pulse"></div>
            <div className="h-16 md:h-20 bg-gray-100 rounded-xl animate-pulse"></div>
          </div>

          {/* Sequential Full-Width Blocks */}
          <div className="space-y-4">
            {/* Array mapping for cleaner repetition of skeleton rows */}
            {[...Array(6)].map((_, idx) => (
              <div 
                key={idx} 
                className="h-24 md:h-32 bg-gray-100 rounded-2xl animate-pulse w-full"
                style={{
                  // Subtle staggering of animation delay can feel more organic
                  animationDelay: `${idx * 100}ms`
                }}
              ></div>
            ))}
          </div>

          {/* Optional: Add a bottom padding block if needed to match visual height */}
          <div className="mt-4 h-12 bg-gray-50/50 rounded-xl w-3/4 animate-pulse"></div>
        </div>
      </main>
      
      {/* Footer Area / Bottom spacing */}
      <footer className="h-8 bg-transparent"></footer>
    </div>
  );
};

export default EditLoading;
