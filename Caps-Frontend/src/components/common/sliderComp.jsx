import * as React from "react";
import Slider, { SliderThumb } from "@mui/material/Slider";
import { styled } from "@mui/material/styles";

const PrettoSlider = styled(Slider)({
  color: "#000000",
  height: 20,
  "& .MuiSlider-track": {
    border: "none",
  },
  "& .MuiSlider-thumb": {
    height: 24,
    width: 24,
    backgroundColor: "#000000",
    border: "4px solid white",
    "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
      boxShadow: "inherit",
    },
    "&::before": {
      display: "none",
    },
  },
  "& .MuiSlider-valueLabel": {
    lineHeight: 1.2,
    fontSize: 12,
    background: "unset",
    padding: 0,
    width: 32,
    height: 32,
    borderRadius: "50% 50% 50% 0",
    backgroundColor: "#52af77",
    transformOrigin: "bottom left",
    transform: "translate(50%, -100%) rotate(-45deg) scale(0)",
    "&::before": { display: "none" },
    "&.MuiSlider-valueLabelOpen": {
      transform: "translate(50%, -100%) rotate(-45deg) scale(1)",
    },
    "& > *": {
      transform: "rotate(45deg)",
    },
  },
  "& .MuiSlider-mark": {
    display: "none", // Hide the marks
  },
  "& .MuiSlider-markLabel": {
    display: "none", // Hide the labels of the marks
  },
  "& .MuiSlider-rail": {
    backgroundColor: "#d3d3d3", // Change the background color of the unselected track
  },
});

const CustomizedSlider = ({ marks, onChange }) => {
  return (
    <PrettoSlider
      valueLabelDisplay="off"
      aria-label="pretto slider"
      defaultValue={49}
      step={null}
      marks={marks}
      min={0}
      max={1299}
      onChange={(event, newValue) => {
        // console.log(newValue);
        onChange(newValue);
      }}
    />
  );
};
export default CustomizedSlider;
