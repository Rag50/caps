/**
 * Project Thumbnail Utilities
 * 
 * This module provides functions to:
 * 1. Pick a valid frame from the frames array
 * 2. Convert data URL to Blob
 * 3. Upload project thumbnail to Firebase Storage
 * 4. Update Firestore with the thumbnail URL
 */

import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFirestore, doc, updateDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { app } from "./firebaseConfig";

// Initialize Firebase services
const storage = getStorage(app);
const db = getFirestore(app);

/**
 * Picks the first valid frame from the frames array
 * 
 * @param {Array} frames - Array of frame objects with structure:
 *   {
 *     startTime: number,
 *     endTime: number,
 *     word: string,
 *     src: string,
 *     width: number,
 *     left: number
 *   }
 * @returns {Object} The first frame with a valid data URL src
 * @throws {Error} If no valid frames are found
 */
export function pickValidFrame(frames) {
  if (!frames || frames.length === 0) {
    throw new Error("No frames provided");
  }

  for (const frame of frames) {
    // Check if src exists and is a valid data URL
    if (frame.src && typeof frame.src === "string" && frame.src.startsWith("data:image")) {
      return frame;
    }
  }

  throw new Error("No valid frames found with data:image src");
}

/**
 * Converts a data URL string to a Blob object
 * 
 * @param {string} dataURL - Data URL string (e.g., "data:image/jpeg;base64,...")
 * @returns {Blob} Blob object containing the image data
 * @throws {Error} If dataURL is invalid
 */
export function dataURLToBlob(dataURL) {
  if (!dataURL || typeof dataURL !== "string") {
    throw new Error("Invalid dataURL provided");
  }

  // Split the data URL into parts
  const parts = dataURL.split(",");
  if (parts.length !== 2) {
    throw new Error("Invalid dataURL format");
  }

  const [metadata, base64Data] = parts;

  // Extract MIME type from metadata (e.g., "data:image/jpeg;base64")
  const mimeMatch = metadata.match(/:(.*?);/);
  if (!mimeMatch) {
    throw new Error("Could not extract MIME type from dataURL");
  }
  const mimeType = mimeMatch[1];

  // Decode base64 string to binary
  const binaryString = atob(base64Data);

  // Convert binary string to byte array
  const byteArray = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    byteArray[i] = binaryString.charCodeAt(i);
  }

  // Create and return Blob
  return new Blob([byteArray], { type: mimeType });
}

/**
 * Uploads a project thumbnail to Firebase Storage and updates Firestore
 * 
 * @param {string} projectId - The unique project ID
 * @param {Array} frames - Array of frame objects from video processing
 * @returns {Promise<string>} Promise resolving to the public download URL of the uploaded thumbnail
 * @throws {Error} If upload or Firestore update fails
 */
export async function uploadProjectThumbnail(projectId, frames) {

  console.log(`[Thumbnail] Starting upload for project: ${projectId}`);
  if (!projectId || typeof projectId !== "string") {
    throw new Error("Invalid projectId provided");
  }

  try {
    // Step 1: Pick a valid frame
    console.log(`[Thumbnail] Picking valid frame for project: ${projectId}`);
    const selectedFrame = pickValidFrame(frames);
    console.log(`[Thumbnail] Selected frame for word: "${selectedFrame.word}"`);

    // Step 2: Convert data URL to Blob
    console.log("[Thumbnail] Converting data URL to Blob");
    const blob = dataURLToBlob(selectedFrame.src);
    console.log(`[Thumbnail] Blob created, size: ${blob.size} bytes, type: ${blob.type}`);

    // Step 3: Upload to Firebase Storage
    const storagePath = `projects/${projectId}/thumbnail.jpg`;
    console.log(`[Thumbnail] Uploading to Firebase Storage: ${storagePath}`);

    const storageRef = ref(storage, storagePath);
    console.log("[Thumbnail] Uploading blob to storage reference");

    // Upload with metadata
    try {
      const uploadResult = await uploadBytes(storageRef, blob, {
        contentType: "image/jpeg",
        customMetadata: {
          projectId: projectId,
          generatedAt: new Date().toISOString(),
          frameWord: selectedFrame.word,
        },
      });
      console.log("upload REsult:", uploadResult);
    } catch (uploadError) {
      console.error("[Thumbnail] Upload failed:", uploadError);
      throw uploadError;
    }

    console.log("[Thumbnail] Upload successful");

    // Step 4: Get public download URL
    console.log("[Thumbnail] Retrieving download URL");
    const downloadURL = await getDownloadURL(uploadResult.ref);
    console.log(`[Thumbnail] Download URL: ${downloadURL}`);

    // Step 5: Update Firestore document
    console.log("[Thumbnail] Updating Firestore document");
    const projectDocRef = doc(db, "projects", projectId);

    await updateDoc(projectDocRef, {
      thumbnailUrl: downloadURL,
      updatedAt: new Date(),
    });

    console.log("[Thumbnail] Firestore document updated successfully");

    return downloadURL;
  } catch (error) {
    console.error(`[Thumbnail] Error uploading thumbnail for project ${projectId}:`, error);
    throw error;
  }
}

/**
 * Optional: Upload thumbnail with retry logic
 * 
 * @param {string} projectId - The unique project ID
 * @param {Array} frames - Array of frame objects
 * @param {number} maxRetries - Maximum number of retry attempts (default: 3)
 * @returns {Promise<string>} Promise resolving to the download URL
 */
export async function uploadProjectThumbnailWithRetry(
  projectId,
  frames,
  maxRetries = 3
) {
  let lastError = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`[Thumbnail] Upload attempt ${attempt}/${maxRetries}`);
      return await uploadProjectThumbnail(projectId, frames);
    } catch (error) {
      lastError = error;
      console.warn(`[Thumbnail] Attempt ${attempt} failed:`, error);

      // Don't retry on certain errors
      if (error instanceof Error) {
        if (
          error.message.includes("No valid frames") ||
          error.message.includes("Invalid projectId")
        ) {
          throw error; // Don't retry validation errors
        }
      }

      // Wait before retrying (exponential backoff)
      if (attempt < maxRetries) {
        const waitTime = Math.pow(2, attempt) * 1000; // 2s, 4s, 8s
        console.log(`[Thumbnail] Waiting ${waitTime}ms before retry...`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      }
    }
  }

  throw new Error(
    `Failed to upload thumbnail after ${maxRetries} attempts: ${lastError?.message}`
  );
}

/**
 * Example usage:
 * 
 * import { uploadProjectThumbnail } from '@/utils/projectThumbnail';
 * 
 * // After generating frames
 * try {
 *   const thumbnailUrl = await uploadProjectThumbnail(projectId, frames);
 *   console.log('Thumbnail uploaded:', thumbnailUrl);
 * } catch (error) {
 *   console.error('Failed to upload thumbnail:', error);
 * }
 */
