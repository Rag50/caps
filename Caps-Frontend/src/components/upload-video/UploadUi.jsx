import React, { useState } from 'react';

const UplooadUi = ({ handleFileChange, handleUpload, file }) => {

  return (
    <div className="upload-container">
      <h2>Upload your video</h2>
      <p>Upload size limit 2min or less, ensure that video you upload shall match the selected language</p>
      <div className="upload-box">
        <input
          type="file"
          accept="video/mp4,video/mov"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          id="video-upload"
        />
        <label htmlFor="video-upload">
          <div className="upload-icon">📹</div>
          <p>Click to <span className="browse">browse</span></p>
        </label>
        {file && <p>{file.name}</p>}
      </div>
      <button onClick={handleUpload} className="upload-button">Upload</button>
      <style jsx>{`
        .upload-container {
          text-align: center;
          padding: 20px;
        }
        .upload-box {
          border: 2px dashed #ccc;
          border-radius: 10px;
          padding: 50px;
          margin-top: 20px;
          cursor: pointer;
        }
        .upload-icon {
          font-size: 50px;
        }
        .browse {
          color: orange;
        }
        .upload-button {
          margin-top: 20px;
          padding: 10px 20px;
          font-size: 16px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default UplooadUi;
