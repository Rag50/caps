import axios from "axios";
import { getAuth } from "firebase/auth";
import { app } from "./firebaseConfig";

const auth = getAuth(app);

/**
 * Convert a GCS (Google Cloud Storage) URL to a signed URL that can be used in the browser
 * @param {string} gcsUrl - The GCS URL (can be gs:// or https://storage.googleapis.com/)
 * @returns {Promise<string>} - The signed URL
 */
export const convertGcsToSignedUrl = async (gcsUrl) => {
  if (!gcsUrl) {
    return null;
  }

  // If it's already a http/https URL and not a GCS bucket URL, return it as is
  if (gcsUrl.startsWith('http') && !gcsUrl.includes('storage.googleapis.com')) {
    return gcsUrl;
  }

  try {
    // Convert gs:// URLs to https://storage.googleapis.com/ format
    let formattedUrl = gcsUrl;
    if (gcsUrl.startsWith('gs://')) {
      // gs://bucket-name/path/to/file.mp4 -> https://storage.googleapis.com/bucket-name/path/to/file.mp4
      formattedUrl = gcsUrl.replace('gs://', 'https://storage.googleapis.com/');
    }

    // Get auth token
    const token = await auth.currentUser?.getIdToken?.();

    // Call the API to get signed URL
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/download-video`,
      {
        params: {
          video_url: formattedUrl,
        },
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );

    const signedUrl = response.data.signed_url;
    return signedUrl;
  } catch (error) {
    console.error('Error converting GCS URL to signed URL:', error);
    throw error;
  }
};

/**
 * Convert multiple GCS URLs to signed URLs
 * @param {string[]} gcsUrls - Array of GCS URLs
 * @returns {Promise<string[]>} - Array of signed URLs
 */
export const convertMultipleGcsToSignedUrls = async (gcsUrls) => {
  const promises = gcsUrls.map(url => convertGcsToSignedUrl(url));
  return Promise.all(promises);
};
