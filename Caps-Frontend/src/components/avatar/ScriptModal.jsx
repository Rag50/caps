import React, { useState } from 'react';
import { X, ChevronDown, Play,Pause } from 'lucide-react';
import VoiceSelector from './VoiceSelector';
import { useRouter } from "next/navigation";




const ScriptModal = ({ avatar, onClose }) => {
    const [script, setScript] = useState('');
    const [selectedVoice, setSelectedVoice] = useState(null);
    const [showVoiceSelector, setShowVoiceSelector] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const maxChars = 500;
    const router = useRouter();

    const voices = [
        { id: '1', name: 'Liam', accent: 'American', color: 'bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600' },
        { id: '2', name: 'Devi', accent: 'British', color: 'bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600' },
        { id: '3', name: 'Monika', accent: 'Australian', color: 'bg-gradient-to-r from-purple-800 via-indigo-900 to-black'},
        { id: '4', name: 'Branton', accent: 'Canadian', color: 'bg-gradient-to-r from-green-300 via-teal-400 to-blue-500' },
        { id: '5', name: 'Elena', accent: 'Spanish', color: 'bg-gradient-to-r from-yellow-300 via-pink-400 to-red-500'},
    ];

    const handleVoiceSelect = (voice) => {
        setSelectedVoice(voice);
        setShowVoiceSelector(false);
    };

    const playVoice = (voice) => {
        console.log(`Playing voice sample for ${voice.name}`);
        // Implement actual voice playback here if needed
    };





    return (
        <div className="w-full flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-[404px] w-full mx-4 animate-scale-in">


                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2 font-[Anton]">Avatar Video</h2>
                    <p className="text-gray-600">Turn a script into a talking avatar video</p>

                    
                </div>


                <div className="relative flex justify-center mb-8 bg-gray-100 rounded-xl ">
                    <div className="w-24 h-[121px] overflow-hidden bg-gray-50">
                        <img
                        src={avatar.image}
                        alt="Selected avatar"
                        className="w-full h-full object-cover"
                        />
                    </div>
                    <button
                        onClick={onClose}
                        className="absolute top-0.5 font-bold bg-white right-0.5 h-7 w-7 p-0 flex items-center justify-center rounded"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>


                <div className="space-y-6">
                    {/* Audio Transcript */}
                    <div>
                        <label className="block text-md text-black font-semibold text-gray-900 mb-3">
                            Audio Transcript
                        </label>
                        <div className="relative">
                            <textarea
                            value={script}
                            onChange={(e) => {
                                if (e.target.value.length <= maxChars) {
                                setScript(e.target.value);
                                }
                            }}
                            placeholder="Enter the text Audio you want avatar to speak"
                            className="min-h-[120px] w-full resize-none bg-gray-100 rounded-md px-3 py-2 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            maxLength={maxChars}
                            />
                            <div className="absolute bottom-3 right-3 text-sm text-gray-500">
                            {script.length}/{maxChars}
                            </div>
                        </div>
                    </div>


                    {/* Voice Selection */}
                    <div>
                        <label className="block text-md text-bold font-semibold text-gray-900 mb-3">
                            Select Tone
                        </label>

                        <div className="relative flex justify-between items-center">
                            <button
                                onClick={() => setShowVoiceSelector(!showVoiceSelector)}
                                className="w-[85%] h-12 bg-gray-100 rounded-md flex items-center justify-between px-4 text-left font-normal"
                                >
                                <div className="flex items-center gap-3">
                                    <img
                                    src="https://flagcdn.com/24x18/us.png"
                                    alt="US flag"
                                    className="w-6 h-4"
                                    />
                                    <span>{selectedVoice?.name || 'Branton'}</span>
                                </div>

                                <div className="flex items-center gap-2 bg-white p-1 rounded-lg">
                                    <ChevronDown className="w-4 h-4" />
                                </div>
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsPlaying(prev => !prev);
                                    playVoice(selectedVoice || voices[3]);
                                }}
                                className="h-11 w-11 bg-gray-200 hover:bg-gray-100 flex items-center justify-center rounded-md"
                                >
                                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                            </button>

                            {showVoiceSelector && (
                            <VoiceSelector
                                voices={voices}
                                onSelect={handleVoiceSelect}
                                onPlay={playVoice}
                                onClose={() => setShowVoiceSelector(false)}
                            />
                            )}
                        </div>
                    </div>


                    {/* Proceed Button */}
                    <button
                        className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-full font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={!script.trim()}
                        onClick={() => router.push('/onboarding/projects')}
                        >
                        Proceed
                    </button>
                </div>
                
                {/* Footer Links */}
                <div className="flex justify-center gap-6 mt-8 text-sm text-gray-500">
                    <a href="#" className="hover:text-gray-700">Terms & Conditions</a>
                    <a href="#" className="hover:text-gray-700">Privacy policy</a>
                </div>
            </div>
        </div>
  )
}

export default ScriptModal
