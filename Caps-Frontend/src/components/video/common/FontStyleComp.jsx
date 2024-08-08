// import React, { useState, useRef, useEffect } from "react";

// const FontStyleComponent = ({}) => {
//   const [styleoption, setstyleoption] = useState(
//     sessionStorage.getItem("styleoption") || adoptionsStyle[0]
//   );
//   return (
//     <>
//       <div>
//         <div className="flex gap-2 bg-[#F6F6F6] rounded-full py-2 px-2 w-42 item-center">
//           {adoptionsStyle.map((item, index) => (
//             <div
//               key={index}
//               onClick={() => handleOptionchangeforstyle(item)}
//               className={`rounded-full justify-center font-semibold cursor-pointer ${
//                 item === styleoption
//                   ? "bg-white shadow px-2 rounded-full font-semibold text-stone-900"
//                   : "font-medium text-stone-800"
//               }`}
//             >
//               {item}
//             </div>
//           ))}
//         </div>

//         {styleoption === "Position" ? (
//           <label>
//             <Slider
//               type="range"
//               min="10"
//               max="100"
//               value={PositionsliderValue}
//               onChange={(e) => handleSliderChange("y", e)}
//             />
//           </label>
//         ) : (
//           <div>
//             <label>
//               <Slider
//                 type="range"
//                 min="40"
//                 max="100"
//                 value={FontSizesliderValue}
//                 onChange={(e) => handleFontSizeSliderChange(e)}
//               />
//             </label>
//           </div>
//         )}

//         <div className="grid sm:grid-cols-2 gap-1 grid-cols-3">
//           {fonts.map((font, index) => (
//             <div
//               key={index}
//               className={`w-26 cursor-pointer border-4 p-0.5 rounded-md ${
//                 selectedFont === index ? "border-stone-900" : "border-white"
//               }`}
//               onClick={() => handleFontClick(index)}
//             >
//               <Image src={font} alt={`font${index}`} />
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default FontStyleComponent;

// const adoptionsStyle = ["Position", "Font Size"];
