import React, { createContext, useContext, useState } from "react";

const FrameContext = createContext({ frames: [], setFrames: () => {} });

export const FrameProvider = ({ children }) => {
  const [frames, setFrames] = useState([]);

  return (
    <FrameContext.Provider value={{ frames, setFrames }}>
      {children}
    </FrameContext.Provider>
  );
};

export const useFrames = () => {
  const context = useContext(FrameContext);
  if (!context) {
    console.warn("useFrames must be used within a FrameProvider");
    return { frames: [], setFrames: () => {} };
  }
  return context;
};
