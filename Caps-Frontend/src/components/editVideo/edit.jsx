"use client";

import React, { useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import { useRouter } from "next/navigation";
import Editor from "./editor";
import transcriptionData from './transcription.jsx'

export default function Edit() {
  const { videoData } = useAppContext();
  const router = useRouter();

  // If no videoData, redirect to /workspace/projects
  useEffect(() => {[]
    if (!videoData) {
      router.push("/workspace/projects");
    }
  }, [videoData, router]);

//   const videoData = {
//     inputVideo: "blob:http://localhost:3004/688a3225-6e6f-4346-812c-4de7469e9ae2",
//     videourl: "gs://subtitlegen-input/1761557741_f7ed57dda36b4ed98912b0596d5093d4.mp4",
//     srt: "gs://subtitlegen-input/1761557741_f7ed57dda36b4ed98912b0596d5093d4.srt",
//     textPosition: "Clean layout",
//     transcriptions: "1\n00:00:00,000 --> 00:00:01,920\nJust give me under a minute and\n\n2\n00:00:01,920 --> 00:00:03,660\nI'll change the way you look at\n\n3\n00:00:03,660 --> 00:00:04,080\nyour life.\n\n4\n00:00:04,280 --> 00:00:05,200\nJust listen.\n\n5\n00:00:05,820 --> 00:00:07,260\nMotivation isn't given.\n\n6\n00:00:07,400 --> 00:00:09,620\nIt's built through consistent action.\n\n7\n00:00:10,080 --> 00:00:12,200\nIt's not something you're born with.\n\n8\n00:00:12,380 --> 00:00:14,800\nIt's the reward you get from making\n\n9\n00:00:14,800 --> 00:00:17,000\nconsistent progress over time.\n\n10\n00:00:17,240 --> 00:00:19,620\nYou don't get inspired without first doing\n\n11\n00:00:19,620 --> 00:00:20,140\nthe work.\n\n12\n00:00:20,360 --> 00:00:23,260\nEvery single second you waste waiting for\n\n13\n00:00:23,260 --> 00:00:25,720\nmotivation to strike, you lose the opportunity\n\n14\n00:00:25,720 --> 00:00:26,500\nto build your dream.\n\n15\n00:00:26,620 --> 00:00:28,340\nYou don't need motivation.\n\n16\n00:00:28,640 --> 00:00:30,460\nWhat you need is discipline.\n\n17\n00:00:30,660 --> 00:00:34,320\nThe truth is motion always beats motivation.\n\n18\n00:00:34,860 --> 00:00:37,000\nStop waiting to feel ready for a\n\n19\n00:00:37,000 --> 00:00:39,740\nmoment that'll never arrive because you've never\n\n20\n00:00:39,740 --> 00:00:41,720\nleveled up while you were drifting on\n\n21\n00:00:41,720 --> 00:00:42,320\nautopilot.\n\n22\n00:00:42,440 --> 00:00:45,000\nSo stop waiting to make the right\n\n23\n00:00:45,000 --> 00:00:45,400\ndecision.\n\n24\n00:00:45,540 --> 00:00:48,480\nInstead, make the decision, then make it\n\n25\n00:00:48,480 --> 00:00:48,700\nright.\n\n26\n00:00:49,120 --> 00:00:50,280\nThat's how you get motivated.\n",
//     raw: [
//         {
//             "id": 1,
//             "start": 0,
//             "end": 4.08,
//             "text": " Just give me under a minute and I'll change the way you look at your life.",
//             "words": [
//                 {
//                     "word": " Just",
//                     "start": 0,
//                     "end": 0.18,
//                     "probability": 0.8671875
//                 },
//                 
//     ],
//     key:"1761557741_f7ed57dda36b4ed98912b0596d5093d4.mp4",
//     isOneword:"true"
//   }


  // If videoData is still null (before redirect fires), return nothing
  if (!videoData) return null;

  // Render the editor if video data is available
  return (
    <div>
      <Editor
        inputVideo={videoData.inputFile}
        videourl={videoData.inputFileExport}
        textPosition={videoData.textPosition}
        transcriptions={transcriptionData}
        srt={videoData.srt}
        raw={videoData.raw}
        keyS3={videoData.key}
        isOneword={videoData.isOneword}
      />
    </div>  
  );
}
