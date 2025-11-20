import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { app } from "./firebaseConfig";

const storage = getStorage(app);

/**
 * Capture a single frame from a video and upload it to Firebase Storage
 * @param {string} videoUrl - URL of the video
 * @param {string} userId - User's Firebase UID
 * @param {string} videoId - Video document ID
 * @param {number} timeInSeconds - Time in video to capture frame (default: 1 second)
 * @returns {Promise<string>} - Download URL of the uploaded thumbnail
 */
export const captureAndUploadVideoThumbnail = async (
  videoUrl,
  userId,
  videoId,
  timeInSeconds = 1
) => {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    video.crossOrigin = "anonymous";
    video.muted = true;
    video.playsInline = true;
    video.src = videoUrl;
    video.preload = "metadata";

    video.onerror = () => {
      reject(new Error("Failed to load video"));
    };

    video.onloadedmetadata = async () => {
      try {
        // Set canvas dimensions to video dimensions
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // Seek to the specified time
        video.currentTime = Math.min(timeInSeconds, video.duration || 1);

        // Wait for seek to complete
        await new Promise((res, rej) => {
          const timeout = setTimeout(() => {
            video.removeEventListener("seeked", handleSeeked);
            rej(new Error("Seek timeout"));
          }, 3000);

          const handleSeeked = () => {
            clearTimeout(timeout);
            video.removeEventListener("seeked", handleSeeked);
            res();
          };

          video.addEventListener("seeked", handleSeeked, { once: true });
        });

        // Draw the video frame to canvas
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Convert canvas to blob
        canvas.toBlob(
          async (blob) => {
            if (!blob) {
              reject(new Error("Failed to create thumbnail blob"));
              return;
            }

            try {
              // Upload to Firebase Storage
              const thumbnailPath = `thumbnails/${userId}/${videoId}.jpg`;
              const storageRef = ref(storage, thumbnailPath);
              
              await uploadBytes(storageRef, blob, {
                contentType: "image/jpeg",
              });

              // Get download URL
              const downloadURL = await getDownloadURL(storageRef);
              resolve(downloadURL);
            } catch (uploadError) {
              reject(uploadError);
            }
          },
          "image/jpeg",
          0.8
        );
      } catch (error) {
        reject(error);
      }
    };
  });
};

/**
 * Capture thumbnail from current video element
 * @param {HTMLVideoElement} videoElement - Video element reference
 * @param {string} userId - User's Firebase UID
 * @param {string} videoId - Video document ID
 * @returns {Promise<string>} - Download URL of the uploaded thumbnail
 */
export const captureFromVideoElement = async (videoElement, userId, videoId) => {
  return new Promise(async (resolve, reject) => {
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = videoElement.videoWidth;
      canvas.height = videoElement.videoHeight;

      // Draw current frame
      ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);

      // Convert to blob and upload
      canvas.toBlob(
        async (blob) => {
          if (!blob) {
            reject(new Error("Failed to create thumbnail blob"));
            return;
          }

          try {
            const thumbnailPath = `thumbnails/${userId}/${videoId}.jpg`;
            const storageRef = ref(storage, thumbnailPath);
            
            await uploadBytes(storageRef, blob, {
              contentType: "image/jpeg",
            });

            const downloadURL = await getDownloadURL(storageRef);
            resolve(downloadURL);
          } catch (uploadError) {
            reject(uploadError);
          }
        },
        "image/jpeg",
        0.8
      );
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Extract a thumbnail frame from a video File object (for upload)
 * @param {File} videoFile - The video file to extract frame from
 * @param {number} seekTime - Time in seconds to capture the frame (default: 1 second)
 * @returns {Promise<{blob: Blob, dataUrl: string}>} - Returns both blob and data URL of the thumbnail
 */
export const extractThumbnailFromFile = (videoFile, seekTime = 1) => {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    video.crossOrigin = 'anonymous';
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    // Create object URL from the file
    const videoUrl = URL.createObjectURL(videoFile);
    video.src = videoUrl;

    video.onerror = (error) => {
      URL.revokeObjectURL(videoUrl);
      reject(new Error('Failed to load video: ' + error));
    };

    video.onloadedmetadata = () => {
      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Seek to the specified time
      video.currentTime = Math.min(seekTime, video.duration);
    };

    video.onseeked = () => {
      try {
        // Draw the current frame to canvas
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Convert canvas to blob and data URL
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              URL.revokeObjectURL(videoUrl);
              reject(new Error('Failed to create blob from canvas'));
              return;
            }

            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            
            // Clean up
            URL.revokeObjectURL(videoUrl);
            
            resolve({
              blob,
              dataUrl,
              width: canvas.width,
              height: canvas.height,
            });
          },
          'image/jpeg',
          0.8 // quality (0-1)
        );
      } catch (error) {
        URL.revokeObjectURL(videoUrl);
        reject(error);
      }
    };
  });
};
