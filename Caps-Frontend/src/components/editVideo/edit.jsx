"use client";

import React, { useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import { useRouter } from "next/navigation";
import Editor from "./editor";

export default function Edit() {
  const { videoData } = useAppContext();
  const router = useRouter();

  // If no videoData, redirect to /workspace/projects
  useEffect(() => {
    if (!videoData) {
      router.push("/workspace/projects");
    }
  }, [videoData, router]);

  // If videoData is still null (before redirect fires), return nothing
  if (!videoData) return null;

  // Render the editor if video data is available
  return (
    <div>
      <Editor
        inputVideo={videoData.inputFile}
        videourl={videoData.inputFileExport}
        textPosition={videoData.textPosition}
        transcriptions={videoData.transcription}
        srt={videoData.srt}
        raw={videoData.raw}
        keyS3={videoData.key}
        isOneword={videoData.isOneword}
      />
    </div>
  );
}
