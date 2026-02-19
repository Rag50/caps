import React, { useState, useEffect } from 'react';
import { Modal, Text, Button } from "@nextui-org/react";
import { WrenchIcon } from "@heroicons/react/24/outline";
import styles from "./MaintenanceModal.module.css";

const MaintenanceModal = ({ isOpen, onClose }) => {
  const [isVisible, setIsVisible] = useState(isOpen);

  useEffect(() => {
    setIsVisible(isOpen);
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose();
  };

  return (
    <Modal
      aria-labelledby="maintenance-modal-title"
      open={isVisible}
      onClose={handleClose}
      width="min(90vw, 450px)"
      className={styles.modal}
      closeButton={false}
      preventClose={false}
    >
      <div className="p-6 sm:p-8 text-center">
        {/* Icon */}
        <div className="mb-4">
          <div className="inline-flex p-3 bg-gradient-start/10 rounded-full">
            <WrenchIcon className="h-7 w-7 text-gradient-start" />
          </div>
        </div>

        {/* Title */}
        <h2 
          id="maintenance-modal-title" 
          className="text-xl sm:text-2xl font-semibold text-foreground mb-3"
        >
          Under Maintenance
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
          We're currently performing scheduled maintenance to improve your experience. 
          We'll be back shortly.
        </p>

        {/* Status */}
        <div className="bg-secondary/30 rounded-lg p-4 mb-6">
          <p className="text-sm text-muted-foreground">
            Expected completion: <span className="font-medium text-foreground">Within a few hours</span>
          </p>
        </div>

        {/* Button */}
        <Button 
          onClick={handleClose}
          className="bg-gradient-start hover:bg-gradient-start/90 text-white px-8 py-2 rounded-lg font-medium transition-colors mx-auto"
        >
          Got it
        </Button>
      </div>
    </Modal>
  );
};

export default MaintenanceModal; 
