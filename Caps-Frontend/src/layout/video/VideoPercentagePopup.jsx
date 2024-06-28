import React from "react";
import Dialog from "@mui/material/Dialog";
import LottieAnimation from "../../components/common/LottieAnimation";
const VideoPercentagePopup = ({
  percentage,
  openPercentage,
  handleClosePercentage,
}) => {
  return (
    <Dialog open={openPercentage} onClose={handleClosePercentage}  classes={{ paper: 'rounded-dialog' }} maxWidth="md"   >
      <div className="flex justify-center items-center h-[200px] w-[200px] bg-white">
        <LottieAnimation />
      </div>
    </Dialog>
  );
};

export default VideoPercentagePopup;
