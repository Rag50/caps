import React,{useState} from 'react';
import { Play,Pause } from 'lucide-react';

const VoiceSelector = ({ voices, onSelect, onPlay, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);



  return (
    <>
      {/* Backdrop to close on outside click */}
      <div
        className="fixed inset-0 z-10"
        onClick={onClose}
      />

      {/* Dropdown menu */}
      <div className="absolute left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-20 animate-fade-in">
        <div className="p-2 space-y-1">
          {voices.map((voice) => (
            <div
              key={voice.id}
              onClick={() => onSelect(voice)}
              className="flex items-center justify-between p-3 bg-gray-100 rounded-lg hover:bg-white cursor-pointer group hover:border hover:border-black "
            >
              {/* Voice name + color indicator */}
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full ${voice.color}`} />
                <span className="font-medium text-gray-900">{voice.name}</span>
              </div>

              {/* Play Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation(); // prevent onSelect
                  onPlay(voice);
                  setIsPlaying(prev => !prev);
                }}
                className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-100 rounded flex items-center justify-center"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default VoiceSelector;
