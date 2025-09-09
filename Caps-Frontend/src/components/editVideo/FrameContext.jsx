import React, { createContext, useContext, useState } from "react";

const FrameContext = createContext();

export const FrameProvider = ({ children }) => {
  const [frames, setFrames] = useState([]);

  return (
    <FrameContext.Provider value={{ frames, setFrames }}>
      {children}
    </FrameContext.Provider>
  );
};

export const useFrames = () => useContext(FrameContext);
