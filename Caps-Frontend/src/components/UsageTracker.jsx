import React from "react";
import Link from "next/link";
import { FiInfo } from "react-icons/fi";

const UsageTracker = ({ userData, theme, variant = "default" }) => {
  // Helper function to format time
  const formatTime = (mins) => {
    if (mins === null || mins === undefined) return "0 min left";
    const num = Number(mins);
    if (Number.isNaN(num)) return "0 min left";
    
    if (num >= 60) {
      const hours = Math.floor(num / 60);
      const minutes = Math.floor(num % 60);
      if (minutes === 0) {
        return `${hours} hr left`;
      }
      return `${hours} hr ${minutes} min left`;
    }
    return `${Math.floor(num)} min left`;
  };

  // Calculate progress percentage
  const getProgressPercentage = (current, max) => {
    if (!current || current <= 0) return 0;
    const capped = Math.min(current, max);
    return (capped / max) * 100;
  };

  const subtitlesProgress = getProgressPercentage(userData?.videomins || 0, 3);
  const smartClipsProgress = getProgressPercentage(userData?.magicmins || 0, 60);

  const isPremium = userData?.usertype !== "free";

  // Variant styles for mobile (no border, transparent bg)
  const containerClasses = variant === "mobile" 
    ? "w-full" 
    : "w-full max-w-[280px]";

  // Text color adjustments for mobile variant
  const textColorClass = variant === "mobile" 
    ? "text-gray-900" 
    : theme === "dark" ? "text-white" : "text-gray-900";
  
  const secondaryTextClass = variant === "mobile"
    ? "text-gray-700"
    : theme === "dark" ? "text-gray-300" : "text-gray-600";

  return (
    <div className={containerClasses}>
      {/* Plan Badge */}
      <div className="mb-4">
        <span
          className={`inline-block px-3 py-1 text-xs font-bold rounded-md ${
            isPremium
              ? "bg-[#F3E8FF] text-[#A855F7]"
              : "bg-[#DCFCE7] text-[#16A34A]"
          }`}
        >
          {isPremium ? "PREMIUM" : "FREE"}
        </span>
      </div>

      {/* Usage Items */}
      <div className="space-y-4 mb-4">
        {/* Subtitles */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-base">🎬</span>
              <span className={`text-sm font-medium ${textColorClass}`}>
                Subtitles
              </span>
            </div>
            <span className={`text-sm ${secondaryTextClass}`}>
              {formatTime(userData?.videomins)}
            </span>
          </div>
          <div className="w-full bg-[#E5E7EB] rounded-full h-2">
            <div
              className="h-2 rounded-full bg-[#22C55E] transition-all duration-300"
              style={{ width: `${subtitlesProgress}%` }}
            />
          </div>
        </div>

        {/* Smart Clips */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-base">⚡</span>
              <span className={`text-sm font-medium ${textColorClass}`}>
                Smart Clips
              </span>
            </div>
            <span className={`text-sm ${secondaryTextClass}`}>
              {formatTime(userData?.magicmins)}
            </span>
          </div>
          <div className="w-full bg-[#E5E7EB] rounded-full h-2">
            <div
              className="h-2 rounded-full bg-[#22C55E] transition-all duration-300"
              style={{ width: `${smartClipsProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Info Message */}
      {!isPremium && (
        <div className="flex items-start gap-2 p-3 bg-[#EFF6FF] dark:bg-[#1E293B] rounded-lg">
          <FiInfo className="flex-shrink-0 w-5 h-5 text-[#3B82F6] mt-0.5" />
          <p className="text-xs text-[#1E40AF] dark:text-[#93C5FD]">
            Never run out of mins switch to{" "}
            <Link
              href="/workspace/pricing"
              className="font-bold underline hover:no-underline"
            >
              Premium
            </Link>
          </p>
        </div>
      )}
    </div>
  );
};

export default UsageTracker;
