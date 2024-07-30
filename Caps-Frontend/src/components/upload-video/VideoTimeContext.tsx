// // src/components/upload-video/VideoTimeContext.tsx
// import React, { createContext, useState, useContext, ReactNode } from 'react';

// interface VideoTimeContextProps {
//   currentTime: number;
//   setCurrentTime: (time: number) => void;
// }

// interface VideoTimeProviderProps {
//   children: ReactNode;
// }

// const VideoTimeContext = createContext<VideoTimeContextProps | undefined>(undefined);

// export const VideoTimeProvider: React.FC<VideoTimeProviderProps> = ({ children }) => {
//   const [currentTime, setCurrentTime] = useState<number>(0);
//   return (
//     <VideoTimeContext.Provider value={{ currentTime, setCurrentTime }}>
//       {children}
//     </VideoTimeContext.Provider>
//   );
// };

// export const useVideoTime = (): VideoTimeContextProps => {
//   const context = useContext(VideoTimeContext);
//   if (!context) {
//     throw new Error('useVideoTime must be used within a VideoTimeProvider');
//   }
//   return context;
// };
