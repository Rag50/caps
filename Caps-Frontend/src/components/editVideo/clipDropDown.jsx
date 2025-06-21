import React from 'react'
import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const ClipDropDown = () => {
    const [clips, setClips] = useState([]);
    const [selected, setSelected] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    // Simulate backend fetch
    useEffect(() => {
        // Replace with real API call
        setClips(["Clip 01", "Clip 02", "Clip 03"]);
        setSelected("Clip 01");
    }, []);

    const toggleDropdown = () => setIsOpen(!isOpen);
    const handleSelect = (clip) => {
        setSelected(clip);
        setIsOpen(false);
    };


  return (
    <div className="relative w-[140px] h-[42px] text-black">
      <button
        onClick={toggleDropdown}
        className="bg-white flex justify-between items-center w-full px-4 py-2 rounded shadow"
      >
        <span>{selected}</span>
        <span
          className={`ml-4 p-1 rounded bg-gray-200 transition-transform ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`}
        >
          <ChevronDown size={18} />
        </span>
      </button>

      {isOpen && (
        <div className="absolute w-full bg-white rounded shadow z-10">
          {clips.map((clip, index) => (
            <div
              key={index}
              onClick={() => handleSelect(clip)}
              className="px-4 py-2 text-bold hover:bg-gray-100 cursor-pointer"
            >
              {clip}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ClipDropDown
