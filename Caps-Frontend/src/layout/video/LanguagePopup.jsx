import * as React from "react";
import List from "@mui/joy/List";
import ListItem from "@mui/joy/ListItem";
import ListItemDecorator from "@mui/joy/ListItemDecorator";
import Radio from "@mui/joy/Radio";
import RadioGroup from "@mui/joy/RadioGroup";
import videoIcon from "../../assets/Group1.png";
import Inflag from "../../assets/Ind.png";
import Usflag from "../../assets/Usflag.png";
import Image from "next/image";
import Lottie from "react-lottie";
import animationData from "../../assets/exportanimation.json";
import { useTheme } from "next-themes";

export default function RadioPositionEnd({ onRadioChange }) {
  const handleChange = (event) => {
    onRadioChange(event.target.value);
  };

  const { theme } = useTheme();

  return (
    <RadioGroup
      aria-label="Your plan"
      name="people"
      defaultValue="Hinglish"
      onChange={handleChange}
      sx={{
        position: "relative",
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "40px", // Height of the blur effect at the bottom
          background:
            "linear-gradient(to bottom, rgba(255, 255, 255, 0), rgba(255, 255, 255, 1))", // White gradient effect
          filter: "blur(8px)", // Add a blur effect to the gradient
          pointerEvents: "none", // Ensure it doesn't block scrolling or interaction
          zIndex: 2, // Ensure it appears above the scrollable content
        },
      }}
    >
      <List
        sx={{
          maxHeight: 300,
          overflowY: "auto", // Allow vertical scrolling
          overflowX: "hidden", // Prevent horizontal scrolling
          "--List-gap": "0.5rem",
          "--ListItem-paddingY": "1rem",
          "--ListItem-radius": "8px",
          "--ListItemDecorator-size": "20px",
          paddingRight: "10px",
          position: "relative",
          zIndex: 1,
          borderBottom: "2px solid", // Add a solid bottom border
          borderColor: theme === "dark" ? "#29292B" : "#F4F4F4", // Border color based on theme

          /* Custom scrollbar styles for WebKit-based browsers */
          "&::-webkit-scrollbar": {
            width: "6px", // Width of the scrollbar
            backgroundColor: theme === "dark" ? "#29292B" : "#F4F4F4", // Track color
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: theme === "dark" ? "#505050" : "#C0C0C0", // Thumb color
            borderRadius: "4px", // Rounded edges on the thumb
          },
          "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor: theme === "dark" ? "#686868" : "#A0A0A0", // Hover effect on the thumb
          },
        }}
      >
        {languages.map((item, index) => (
          <ListItem
            variant=""
            key={item}
            sx={{
              backgroundColor: theme === "dark" ? "#29292B" : "#F4F4F4",
              fontSize: "10px",
              borderRadius: "44px",
            }}
          >
            <ListItemDecorator sx={{ marginRight: "0.5rem" }}>
              {
                [
                  <Lottie
                    options={{
                      loop: true,
                      autoplay: true,
                      animationData: animationData,
                      rendererSettings: {
                        preserveAspectRatio: "xMidYMid slice",
                      },
                    }}
                    height={24}
                    width={24}
                  />,
                  <Image src={Usflag} className="w-6" alt="video" />,
                  <Image src={Inflag} className="w-6" alt="video" />,
                  <h1 className="text-[18px]">🐅</h1>,
                  <h1 className="text-[18px]">🛕</h1>,
                  <h1 className="text-[18px]">🚩</h1>,
                  <h1 className="text-[18px]">🌴</h1>,
                  <h1 className="text-[18px]">🕌</h1>,
                  <h1 className="text-[18px]">🦁</h1>,
                  <h1 className="text-[18px]">🐘</h1>,
                  <h1 className="text-[18px]">🌻</h1>,
                ][index]
              }
            </ListItemDecorator>
            <Radio
              overlay
              value={item}
              label={item}
              sx={{
                flexGrow: 1,
                flexDirection: "row-reverse",
                color: theme === "dark" ? "#FFFFFF" : "#000000",
                fontSize: "18px",
                fontWeight: "semibold",
              }}
              slotProps={{
                action: ({ checked }) => ({
                  sx: (theme) => ({
                    ...(checked && {
                      inset: -1,
                      borderColor: "#F4F4F4",
                      backgroundColor: theme.vars.palette.background,
                    }),
                  }),
                }),
              }}
            />
          </ListItem>
        ))}
      </List>
    </RadioGroup>
  );
}

const languages = [
  "Hinglish",
  "English",
  "Hindi",
  "Bengali",
  "Telugu",
  "Marathi",
  "Tamil",
  "Urdu",
  "Gujarati",
  "Kannada",
  "Punjabi",
];
