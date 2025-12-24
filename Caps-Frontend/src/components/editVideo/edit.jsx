"use client";

import React, { useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import { useRouter } from "next/navigation";
import Editor from "./editor";

// Test mode flag - set to true to use test data without uploading
const USE_TEST_DATA = false;

const TEST_VIDEO_DATA = {
  inputFile: "/remotion-assets/test.mp4", // Your test video in public folder
  inputFileExport: "gs://subtitlegen-input/test_video.mp4",
  srt: "/remotion-assets/test.srt", // Test SRT file
  textPosition: "Clean layout",
  transcriptions: `1
00:00:00,000 --> 00:00:02,500
WELCOME TO

2
00:00:02,500 --> 00:00:05,000
THE VIDEO EDITOR

3
00:00:05,000 --> 00:00:07,500
TEST YOUR CAPTIONS HERE`,
  raw: [
    {
      id: 1,
      startTime: "00:00:00,000",
      endTime: "00:00:02,500",
      startSeconds: 0,
      endSeconds: 2.5,
      text: "WELCOME TO",
      value: "WELCOME TO",
    },
    {
      id: 2,
      startTime: "00:00:02,500",
      endTime: "00:00:05,000",
      startSeconds: 2.5,
      endSeconds: 5,
      text: "THE VIDEO EDITOR",
      value: "THE VIDEO EDITOR",
    },
    {
      id: 3,
      startTime: "00:00:05,000",
      endTime: "00:00:07,500",
      startSeconds: 5,
      endSeconds: 7.5,
      text: "TEST YOUR CAPTIONS HERE",
      value: "TEST YOUR CAPTIONS HERE",
    },
  ],
  key: "test_video.mp4",
  isOneword: "false",
};

export default function Edit() {
  const { 
    videoData, 
    navigationSource, 
    setNavigationSource,
    isLoadingFromWorkspace,
    setIsLoadingFromWorkspace 
  } = useAppContext();
  const router = useRouter();

  // console.log("🎬 Edit.jsx - Received videoData from context:", videoData);
  // console.log("🎬 Navigation source:", navigationSource);
  // console.log("🎬 Is loading from workspace:", isLoadingFromWorkspace);

  // If no videoData and not in test mode, redirect to /workspace/projects
  // BUT: Don't redirect if we're loading from workspace (data is being fetched)
  useEffect(() => {
    if (!videoData && !USE_TEST_DATA && !isLoadingFromWorkspace) {
      // console.log("⚠️ No videoData found, redirecting to /workspace/projects");
      router.push("/workspace/projects");
    }
  }, [videoData, router, isLoadingFromWorkspace]);

  // Safety timeout: If loading from workspace takes too long (30 seconds), redirect back
  useEffect(() => {
    if (isLoadingFromWorkspace && !videoData) {
      const timeoutId = setTimeout(() => {
        console.error("⚠️ Loading timeout - redirecting to workspace");
        setIsLoadingFromWorkspace(false);
        router.push("/workspace/projects");
      }, 30000); // 30 second timeout

      return () => clearTimeout(timeoutId);
    }
  }, [isLoadingFromWorkspace, videoData, router, setIsLoadingFromWorkspace]);

  // Use test data if enabled, otherwise use actual videoData
  const dataToUse = USE_TEST_DATA ? TEST_VIDEO_DATA : videoData;

  // console.log("📦 Data being passed to Editor:", {
  //   inputVideo: dataToUse?.inputFile,
  //   videourl: dataToUse?.inputFileExport,
  //   textPosition: dataToUse?.textPosition,
  //   hasSrt: !!dataToUse?.srt,
  //   hasRaw: !!dataToUse?.raw,
  //   projectId: dataToUse?.projectId
  // });

  // If no data available, return nothing
  if (!dataToUse) {
    console.log("❌ No data available for Editor");
    return null;
  }

  // Determine if we should show skeleton UI based on navigation source
  const showSkeletonUI = navigationSource === 'workspace' && isLoadingFromWorkspace;

  // Render the editor with data
  return (
    <div>
      <Editor
        inputVideo={dataToUse.inputFile}
        videourl={dataToUse.inputFileExport}
        textPosition={dataToUse.textPosition}
        transcriptions={dataToUse.transcriptions}
        srt={dataToUse.srt}
        raw={dataToUse.raw}
        keyS3={dataToUse.key}
        isOneword={dataToUse.isOneword}
        showSkeletonUI={showSkeletonUI}
        navigationSource={navigationSource}
      />
    </div>
  );
}
