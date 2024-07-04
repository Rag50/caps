import React, { useState } from 'react';

const captionsData = [
  { start: '0.00', end: '0.15', value: 'Success is everywhere' },
  { start: '0.16', end: '0.31', value: 'Success is everywhere' },
  { start: '0.32', end: '0.47', value: 'Success is everywhere' },
  { start: '0.48', end: '1.03', value: 'Success is everywhere' },
  { start: '1.04', end: '1.19', value: 'Success is everywhere' },
  { start: '1.20', end: '1.35', value: 'Success is everywhere' },
];

const Player = ({ transcriptions , video }) => {
  const [captions, setCaptions] = useState(transcriptions || captionsData);

  const handleEdit = (index) => {
    const newvalue = prompt('Edit caption value:', captions[index].value);
    if (newvalue !== null) {
      const updatedCaptions = captions.map((caption, i) =>
        i === index ? { ...caption, value: newvalue } : caption
      );
      setCaptions(updatedCaptions);
    }
  };

  const handleDelete = (index) => {
    const updatedCaptions = captions.filter((_, i) => i !== index);
    setCaptions(updatedCaptions);
  };

  const handleAdd = () => {
    const start = prompt('Enter start time (e.g., 1.36):');
    const end = prompt('Enter end time (e.g., 1.51):');
    const value = prompt('Enter caption value:');
    if (start && end && value) {
      const newCaption = { start, end, value };
      setCaptions([...captions, newCaption]);
    }
  };

  return (
    <div className="video-player-with-captions">
      <div className="video-player">
        <video controls width="400">
          <source src={video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="captions-list">
        {captions.map((caption, index) => (
          <div key={index} className="caption-item">
            <div className="caption-time">
              {caption.start} - {caption.end}
            </div>
            <div className="caption-value">{caption.value}</div>
            <div className="caption-actions">
              <button onClick={() => handleEdit(index)}>✏️</button>
              <button onClick={() => handleDelete(index)}>🗑️</button>
              <button onClick={handleAdd}>➕</button>
            </div>
          </div>
        ))}
      </div>
      <style jsx>{`
        .video-player-with-captions {
          display: flex;
        }
        .video-player {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .captions-list {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
        }
        .caption-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px;
          margin-bottom: 10px;
          border: 1px solid #ccc;
          border-radius: 5px;
        }
        .caption-time {
          font-weight: bold;
        }
        .caption-value {
          flex: 1;
          margin-left: 10px;
        }
        .caption-actions button {
          margin-left: 5px;
        }
      `}</style>
    </div>
  );
};

export default Player;
