// import React, { useState } from "react";
// import Dialog from "@mui/material/Dialog";
// import Select from "react-select";
// import Button from "../../components/common/Button";
// import { SvgIcon } from "@mui/material";
// const LanguagePopup = ({ formData, setFormData }) => {
//   const [selectedLanguage, setSelectedLanguage] = useState(null);
//   const [open, setOpen] = useState(true);
//   const handleChangeOption = (selectedOption) => {
//     setSelectedLanguage(selectedOption);
//   };
//   const handleClose = () => {
//     setOpen(false);
//   };

//   const onSubmit = (e) => {
//     e.preventDefault();
//     if (selectedLanguage) {
//       setFormData({
//         ...formData,
//         language: selectedLanguage.value,
//       });
//       handleClose(); // Close the dialog after updating the formData
//     }
//   };

//   return (
//     <React.Fragment>
//       <Dialog
//         open={open}
//         // onClose={handleClose}
//         aria-labelledby="alert-dialog-title"
//         aria-describedby="alert-dialog-description"
//       >
//         <form
//           onSubmit={onSubmit}
//           className=" flex flex-col gap-4 bg-white rounded-xl py-2 px-6"
//         >
//           <div className=" w-full mt-2">
//             <h1 className=" text-stone-800 font-bold mb-1">Select Language</h1>
//             <Select
//               id="language"
//               name="language"
//               className=" w-full"
//               value={selectedLanguage}
//               onChange={handleChangeOption}
//               options={language}
//               required
//             />
//           </div>
//           {/* <button
//             type="submit"
//             className=" py-2 rounded-full bg-stone-900 text-white font-medium hover:opacity-80 duration-300"
//           >
//             Proceed
//           </button> */}
//           <Button
//             name={"Proceed"}
//             onClick={onSubmit}
//             wfull={true}
//             buttonType={1}
//             disabled={!selectedLanguage}
//           />
//           <div className="mb-2 text-sm sm:text-base">
//             <span className="text-black font-medium"> </span>
//             <span className="text-stone-700"></span>
//           </div>
//           <div className="mb-2 text-sm sm:text-base">
//             <span className="text-black text-1xl font-extrabold">Note:- </span>
//             <span className="text-stone-700">
//               the language which you will select will apply on captions choose
//               it correctly according to the video you have uploaded
//             </span>
//           </div>
//         </form>
//       </Dialog>
//     </React.Fragment>
//   );
// };

// export default LanguagePopup;

// export const language = [
//   { value: "Hindi", label: "🇮🇳 Hindi" },
//   { value: "English", label: "🇺🇸 English" },
// ];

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
export default function RadioPositionEnd() {
  return (
    <RadioGroup
      aria-label="Your plan"
      name="people"
      defaultValue="Autodetect Eng"
    >
      <List
        sx={{
          minWidth: 240,
          "--List-gap": "0.5rem",
          "--ListItem-paddingY": "1rem",
          "--ListItem-radius": "8px",
          "--ListItemDecorator-size": "20px",
        }}
      >
        {["Autodetect Eng", "English", " Hindi"].map((item, index) => (
          <ListItem variant="" key={item} sx={{ backgroundColor: "#F9F9F9" }}>
            <ListItemDecorator sx={{ marginRight: "0.5rem" }}>
              {
                [
                  <Image src={videoIcon} className="w-5" alt="video" />,
                  <Image src={Usflag} className="w-5" alt="video" />,
                  <Image src={Inflag} className="w-5" alt="video" />,
                ][index]
              }
            </ListItemDecorator>
            <Radio
              overlay
              value={item}
              label={item}
              sx={{ flexGrow: 1, flexDirection: "row-reverse" }}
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
