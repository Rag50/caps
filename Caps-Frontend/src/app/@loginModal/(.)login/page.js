"use client";
import Login from "@/components/auth/Login";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginModal() {
    const router = useRouter();

    useEffect(() => {
        // Prevent scrolling on mount
        document.body.style.overflow = 'hidden';
        return () => {
            // Re-enable scrolling on unmount
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="relative w-full max-w-lg">
                {/* Close area - clicking outside closes the modal */}
                <div
                    className="absolute inset-0"
                    onClick={() => router.back()}
                ></div>

                <div className="relative z-10 w-full">
                    <Login 
                        type="login" 
                        api={""} 
                        isPopup={true} 
                        onLoginSuccess={() => router.back()}
                    />
                </div>
            </div>
        </div>
    );
}
