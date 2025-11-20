/**
 * Utility script to generate thumbnails for existing videos in Firebase
 * This can be run manually to backfill thumbnails for videos that don't have them
 */

import { getFirestore, collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { app } from "./firebaseConfig";
import { captureAndUploadVideoThumbnail } from "./videoThumbnail";

const db = getFirestore(app);

/**
 * Generate thumbnails for all videos of a specific user
 * @param {string} userId - Firebase user ID
 */
export const generateThumbnailsForUser = async (userId) => {
  try {
    console.log(`Starting thumbnail generation for user: ${userId}`);
    
    const userRef = doc(db, "users", userId);
    const videosCollectionRef = collection(userRef, "videos");
    const videosSnapshot = await getDocs(videosCollectionRef);
    
    const results = {
      total: 0,
      success: 0,
      failed: 0,
      skipped: 0,
    };
    
    for (const videoDoc of videosSnapshot.docs) {
      results.total++;
      const videoData = videoDoc.data();
      const videoId = videoDoc.id;
      
      // Skip if thumbnail already exists
      if (videoData.thumbnailUrl) {
        console.log(`Skipping ${videoId} - thumbnail already exists`);
        results.skipped++;
        continue;
      }
      
      // Skip if no video URL
      if (!videoData.videoUrl) {
        console.log(`Skipping ${videoId} - no video URL`);
        results.skipped++;
        continue;
      }
      
      try {
        console.log(`Generating thumbnail for video: ${videoId}`);
        
        const thumbnailUrl = await captureAndUploadVideoThumbnail(
          videoData.videoUrl,
          userId,
          videoId,
          1 // Capture at 1 second
        );
        
        // Update the video document with thumbnail URL
        const videoDocRef = doc(db, "users", userId, "videos", videoId);
        await updateDoc(videoDocRef, {
          thumbnailUrl: thumbnailUrl,
        });
        
        console.log(`✓ Successfully generated thumbnail for ${videoId}`);
        results.success++;
      } catch (error) {
        console.error(`✗ Failed to generate thumbnail for ${videoId}:`, error);
        results.failed++;
      }
    }
    
    console.log("\n=== Thumbnail Generation Summary ===");
    console.log(`Total videos: ${results.total}`);
    console.log(`Success: ${results.success}`);
    console.log(`Failed: ${results.failed}`);
    console.log(`Skipped: ${results.skipped}`);
    
    return results;
  } catch (error) {
    console.error("Error generating thumbnails:", error);
    throw error;
  }
};

/**
 * Generate thumbnail for a single video
 * @param {string} userId - Firebase user ID
 * @param {string} videoId - Video document ID
 * @param {boolean} force - Force regeneration even if thumbnail exists
 */
export const generateThumbnailForVideo = async (userId, videoId, force = false) => {
  try {
    const videoDocRef = doc(db, "users", userId, "videos", videoId);
    const videoDoc = await getDocs(videoDocRef);
    
    if (!videoDoc.exists()) {
      throw new Error(`Video ${videoId} not found`);
    }
    
    const videoData = videoDoc.data();
    
    if (videoData.thumbnailUrl && !force) {
      console.log("Thumbnail already exists. Use force=true to regenerate.");
      return videoData.thumbnailUrl;
    }
    
    if (!videoData.videoUrl) {
      throw new Error("No video URL found");
    }
    
    const thumbnailUrl = await captureAndUploadVideoThumbnail(
      videoData.videoUrl,
      userId,
      videoId,
      1
    );
    
    await updateDoc(videoDocRef, {
      thumbnailUrl: thumbnailUrl,
    });
    
    console.log("✓ Thumbnail generated successfully");
    return thumbnailUrl;
  } catch (error) {
    console.error("Error generating thumbnail:", error);
    throw error;
  }
};

// Example usage (can be called from browser console):
// import { generateThumbnailsForUser } from '@/utils/generateThumbnails';
// await generateThumbnailsForUser('user-id-here');
