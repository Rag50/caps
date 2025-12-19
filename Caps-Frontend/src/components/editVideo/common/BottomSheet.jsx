// Update BottomSheet.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const BottomSheet = ({ isOpen, onClose, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Scrim with fade animation */}
          <motion.div
            className="fixed inset-0 z-[45] bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={onClose}
            onTouchEnd={(e) => {
              e.preventDefault();
              onClose();
            }}
          />

          {/* Bottom Sheet with spring animation */}
          <motion.div
            className="fixed bottom-0 left-0 h-[70%] w-full bg-white dark:bg-[#1D1C20] rounded-t-2xl z-50 flex flex-col"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{
              type: "spring",
              damping: 30,
              stiffness: 300,
              mass: 0.8,
            }}
            style={{ maxHeight: "85vh" }}
          >
            {/* Header */}
            <div className="flex-shrink-0 items-center justify-between p-4 border-b dark:border-gray-700 mb-[10px]">
              <div className="flex justify-center w-full">
                <span className="w-10 h-1 bg-gray-300 rounded-lg dark:bg-gray-600"></span>
              </div>
            </div>

            {/* Content - Make it scrollable */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BottomSheet;
