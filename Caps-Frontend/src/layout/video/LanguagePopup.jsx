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
    >
      <List
        sx={{
          maxHeight: 250,
          overflowY: "auto",
          overflowX: "none",
          "--List-gap": "0.5rem",
          "--ListItem-paddingY": "1rem",
          "--ListItem-radius": "8px",
          "--ListItemDecorator-size": "20px",
          // position: "relative",
          // "&::after": {
          //   content: '""',
          //   position: "absolute",
          //   bottom: 0,
          //   left: 0,
          //   right: 0,

          //   background: `linear-gradient(to bottom, rgba(255, 255, 255, 0), ${
          //     theme === "dark" ? "#29292B" : "#F9F9F9"
          //   })`,
          //   pointerEvents: "none", // Ensure it doesn't block scrolling
          // },
        }}
      >
        {languages.map((item, index) => (
          <ListItem
            variant=""
            key={item}
            sx={{
              backgroundColor: theme === "dark" ? "#29292B" : "#F9F9F9",
              fontSize: "10px",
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
                    height={19}
                    width={19}
                  />,
                  <Image src={Usflag} className="w-5" alt="video" />,
                  <Image src={Inflag} className="w-5" alt="video" />,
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
  // "Bengali",
  // "Telugu",
  // "Marathi",
  // "Tamil",
  // "Urdu",
  // "Gujarati",
  // "Kannada",
  // "Punjabi",
];
