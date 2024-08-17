"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { doc, getDoc, getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { app } from "../../utils/firebaseConfig";
import EditVideoPlayer from "./player"
const db = getFirestore(app);
const auth = getAuth(app);
import { Suspense } from 'react';
function EditVideo () {
  const searchParams = useSearchParams(); // Access search parameters
  const videoid = searchParams.get("id"); // Get the `id` parameter

  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(true); // State to track loading
  const [error, setError] = useState(null); // State to track errors
  const fetchvideo = useCallback(async () => {
    try {
      const user = auth.currentUser;
      if (user && videoid) {
        console.log(
          `Fetching video data for user: ${user.uid}, video ID: ${videoid}`
        );
        const videoDocRef = doc(db, "users", user.uid, "videos", videoid);

        // Fetch the document
        const docSnap = await getDoc(videoDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          console.log("Fetched video data:", data); // Debugging log
          setVideoData(data);
        } else {
          console.log("No such document!");
          setError("No such document!");
          setVideoData(null);
        }
      }
    } catch (error) {
      console.error("Error fetching video:", error);
      setError("Error fetching video.");
    } finally {
      setLoading(false); // Stop loading after fetching is done
    }
  }, [videoid]);

  useEffect(() => {
    if (videoid) {
      // Show skeleton loader for 2 seconds before starting API call
      const timer = setTimeout(() => {
        fetchvideo();
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, [videoid, fetchvideo]);

  return (
    <>
      <div>
        {loading ? (
          <h1>loading...</h1> // Show loader while loading
        ) : error ? (
          <p>{error}</p> // Show error if any
        ) : videoData ? (
          <EditVideoPlayer videoData={videoData}/>
        ) : (
          <p>No video data found.</p> // Fallback if no data is found
        )}
      </div>
    </>
  );
};

export default function PageWrapper() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <EditVideo />
    </Suspense>
  );
}
