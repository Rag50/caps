import * as React from "react";
import CrossSignIcon from "../../assets/video/crossIcon.png";
import { Icon } from "@mui/material";
export default function Adpopup() {
  return (
    <div className="flex flex-col justify-center  bg-pink-100 ">
      <div className="flex justify-center items-center px-9 py-3 max-md:px-5 gap-4 ">
        <img
          src={require("../../assets/Union.png")}
          className="shrink-0 my-auto aspect-[1.09] w-[26px]"
        />
        <div className="font-medium leading-4 text-blue-800">
          Watermark alert! 🚨Upgrade now to banish it forever.
        </div>
        <div className="justify-center px-2 py-2 font-semibold text-white whitespace-nowrap bg-[#1DAE4E] rounded-[55.54px]">
          Upgrade
        </div>
        
      </div>
      
    </div>
  );
}
