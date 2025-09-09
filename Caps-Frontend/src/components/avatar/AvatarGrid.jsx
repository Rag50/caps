import React, { useState } from 'react';
import { Play, Pen } from 'lucide-react';


const AvatarGrid = ({ category, onPreview, onApply }) => {
    const [hoveredId, setHoveredId] = useState(null);


    const avatars = [
        { id: '1', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face', category: 'professional' },
        { id: '2', image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop&crop=face', category: 'animals' },
        { id: '3', image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&h=400&fit=crop&crop=center', category: 'animals' },
        { id: '4', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face', category: 'baby' },
        { id: '5', image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=400&fit=crop&crop=center', category: 'robots' }
    ];

    const filteredAvatars = category === 'all' ? avatars : avatars.filter(avatar => avatar.category === category);


  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {filteredAvatars.map((avatar) => (
        <div
          key={avatar.id}
          className="relative group cursor-pointer"
          onMouseEnter={() => setHoveredId(avatar.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <img
            src={avatar.image}
            alt={`Avatar ${avatar.id}`}
            className="rounded-xl w-[227px] h-[313px] mx-auto object-cover"
          />

            {hoveredId === avatar.id && (
                <div className="absolute inset-0 bg-white/40 flex items-center justify-center rounded-xl">
                    <div className="flex gap-2 pb-3 w-[100%] items-center justify-end absolute bottom-0 -left-3">
                        <button
                            onClick={() => onPreview(avatar)}
                            className="bg-black/50 text-white px-1 md:px-3 py-1 rounded flex items-center gap-1 md:gap-2 text-xs md:text-sm"
                        >
                            <Play className="w-3 h-3 md:w-4 md:h-4" /> Preview
                        </button>
                        <button
                            onClick={() => onApply(avatar)}
                            className="bg-black/50 text-white px-3 py-1 rounded flex items-center gap-1 md:gap-2 text-xs md:text-sm"
                        >
                            <Pen className="w-3 h-3 md:w-4 md:h-4" /> Apply
                        </button>
                    </div>
                </div>
            )}

        </div>
      ))}
    </div>
  );
}

export default AvatarGrid
