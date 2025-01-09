// Update BottomSheet.jsx
import React from "react";
import { motion } from "framer-motion";

const BottomSheet = ({ isOpen, onClose, children }) => {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        ></div>
      )}

      {/* Bottom Sheet */}
      <motion.div
        className="fixed bottom-0 left-0 h-[70%] w-full bg-white dark:bg-[#1D1C20] rounded-t-lg  z-40 flex flex-col"
        initial={{ y: "100%" }}
        animate={{ y: isOpen ? "0%" : "100%" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{ maxHeight: "85vh" }}
      >
        {/* Header */}
        <div className="flex-shrink-0 items-center justify-between p-4 border-b dark:border-gray-700 mb-[10px]">
          <div className="w-full flex justify-center">
            <span className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-lg"></span>
          </div>
        </div>

        {/* Content - Make it scrollable */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {children}
        </div>
      </motion.div>
    </>
  );
};

export default BottomSheet;
