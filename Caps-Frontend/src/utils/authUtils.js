import { getAuth, signOut } from "firebase/auth";
import { signOut as nextAuthSignOut } from "next-auth/react";
import { app } from "./firebaseConfig";
import { deleteCookie } from "./cookieUtil";

const auth = getAuth(app);

/**
 * Centralized logout function that handles both Firebase and NextAuth sessions
 * This ensures consistent logout behavior across the entire application
 */
export const performLogout = async () => {
  try {
    // Clear access token cookie
    deleteCookie("accessToken");
    
    // Sign out from both Firebase and NextAuth simultaneously
    await Promise.all([
      signOut(auth),
      nextAuthSignOut({ redirect: false })
    ]);
    
    // Clear any session storage
    sessionStorage.removeItem("redirected");
    
    // Clear any local storage that might contain auth data
    localStorage.removeItem("nextauth.message");
    
    // Force redirect to home page to ensure clean state
    window.location.href = "/";
  } catch (error) {
    console.error("Logout error:", error);
    // Fallback: still redirect even if there's an error
    window.location.href = "/";
  }
};

/**
 * Hook-friendly logout function that can be used in React components
 */
export const useLogout = () => {
  return performLogout;
};
