"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import videoIcon from "../../assets/video/video-icon.png";
import Image from "next/image";
import VideoCaptionComponents from "../../components/video/common/VideoCaptionComponents";
import fontDella from "../../assets/video/font_della.png";
import fontGilroy from "../../assets/video/font_gilroy.png";
import fontClashD from "../../assets/video/font_clashD.png";
import fontClashG from "../../assets/video/font_clashG.png";
import fontWorksans from "../../assets/video/font_worksans.png";
import fontThiccboi from "../../assets/video/font_thiccboi.png";
import rgbImage from "../../assets/video/rgb.png";
const captionsData = [
  { start: "0.00", end: "0.15", value: "Success is everywhere" },
  { start: "0.16", end: "0.31", value: "Success is everywhere" },
  { start: "0.32", end: "0.47", value: "Success is everywhere" },
  { start: "0.48", end: "1.03", value: "Success is everywhere" },
  { start: "1.04", end: "1.19", value: "Success is everywhere" },
  { start: "1.20", end: "1.35", value: "Success is everywhere" },
];

const Player = ({ transcriptions, video, formData, openPercentage }) => {
  const [captions, setCaptions] = useState(transcriptions || captionsData);
  const [currentCaption, setCurrentCaption] = useState(0);
  const videoStyle = {
    maxWidth: "100%",
    height: "363px",
    width: "204px",
  };
  const videoStyleDesktop = {
    height: "564px",
    width: "317px",
  };
  const [videoOptionSession, setVideoOptionSession] = useState(
    sessionStorage.getItem("videoOption") || addOptions[0]
  );
  const handleEdit = (index) => {
    const newvalue = prompt("Edit caption value:", captions[index].value);
    if (newvalue !== null) {
      const updatedCaptions = captions.map((caption, i) =>
        i === index ? { ...caption, value: newvalue } : caption
      );
      setCaptions(updatedCaptions);
    }
  };
  const [selectedFont, setSelectedFont] = useState("della");
  const handleSelectFont = (item) => {
    setSelectedFont(item);
  };
  const handleDelete = (index) => {
    const updatedCaptions = captions.filter((_, i) => i !== index);
    setCaptions(updatedCaptions);
  };

  const handleAdd = () => {
    const start = prompt("Enter start time (e.g., 1.36):");
    const end = prompt("Enter end time (e.g., 1.51):");
    const value = prompt("Enter caption value:");
    if (start && end && value) {
      const newCaption = { start, end, value };
      setCaptions([...captions, newCaption]);
    }
  };
  const handleOptionClick = (item) => {
    setVideoOptionSession(item);
    sessionStorage.setItem("videoOption", item);
  };
  const handleClick = () => {
    const colorInput = document.createElement("input");
    colorInput.type = "color";
    colorInput.style.display = "none"; // Hide the input visually
    colorInput.addEventListener("input", handleColorChange);
    document.body.appendChild(colorInput);
    colorInput.click(); // Trigger click on the hidden color input
  };
  const handleColorChange = (event) => {
    const newColor = event.target.value;
    setColor(newColor); // Update state with the selected color
  };
  const [color, setColor] = useState("");
  return (
    <div className="flex relative w-full h-full justify-center  items-center">
      <div className=" w-80 sm:w-[600px] md:w-[650px] lg:w-[900px]">
        <div
          className={`md:pb-5 ${
            video ? "flex" : "hidden"
          } items-center justify-center md:gap-10 text-sm sm:text-base`}
        >
          {/* { (
            <> */}
          <div className=" hidden md:flex justify-around items-center gap-3 bg-stone-200 rounded-full py-2 px-2 md:min-w-52">
            {addOptions?.map((item, index) => (
              <div
                key={index}
                onClick={() => handleOptionClick(item)}
                className={`w-32 h-10 flex justify-center items-center rounded-full font-semibold  cursor-pointer ${
                  item === videoOptionSession
                    ? "bg-white shadow py-1.5 px-4 rounded-full font-semibold text-stone-900"
                    : "font-medium text-stone-800"
                } `}
              >
                {item}
              </div>
            ))}
          </div>
          <div className=" hidden md:flex items-center gap-2">
            <Link
              href=""
              className=" py-2 px-4 rounded-full text-stone-700 bg-white border border-stone-300 font-medium"
            >
              Upload new
            </Link>
            <Link
              href=""
              className=" flex items-center gap-1.5 py-2 px-4 rounded-full text-white bg-stone-900 border border-stone-800 font-semibold"
            >
              <Image src={videoIcon} alt="video" className=" w-4" />
              <span>Export</span>
            </Link>
          </div>
          {/* </>
          )} */}
        </div>
        {/* made */}
        <div className={`grid ${" md:grid-cols-2"} gap-3 items-center`}>
          <div className="inline-flex justify-center md:justify-center">
            {/* <div className={`relative w-fit `}> */}
            <video
              style={{
                ...videoStyle,
                ...(window.innerWidth >= 768 ? videoStyleDesktop : {}),
              }}
              className="px-1 object-cover rounded-3xl"
              controls
            >
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {/* </div> */}
          </div>
          {
            <>
              <div className="flex md:hidden justify-around items-center gap-3 bg-stone-200 rounded-full py-2 px-2">
                {addOptions?.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleOptionClick(item)}
                    className={`w-24 flex justify-center rounded-full font-semibold cursor-pointer ${
                      item === videoOptionSession
                        ? "bg-white shadow py-1.5 px-3 rounded-full font-semibold text-stone-900"
                        : "font-medium text-stone-800"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="gap-2 overflow-y-scroll border border-stone-300 rounded-3xl max-h-96 sm:max-h-[564px] p-3">
                {videoOptionSession === "Style" ? (
                  <>
                    <div className="grid grid-cols-2 gap-5">
                      <div
                        className={`w-26 cursor-pointer border-4 p-0.5 rounded-md ${
                          selectedFont === 0
                            ? " border-stone-900 "
                            : " border-white "
                        }`}
                        onClick={() => handleSelectFont(0)}
                      >
                        <Image src={fontDella} alt="fontDella" />
                      </div>
                      <div
                        className={` cursor-pointer border-4 p-0.5 rounded-md ${
                          selectedFont === 1
                            ? " border-stone-900 "
                            : " border-white "
                        }`}
                        onClick={() => handleSelectFont(1)}
                      >
                        <Image src={fontGilroy} alt="fontGilroy" />
                      </div>
                      <div
                        className={` cursor-pointer border-4 p-0.5 rounded-md ${
                          selectedFont === 2
                            ? " border-stone-900 "
                            : " border-white "
                        }`}
                        onClick={() => handleSelectFont(2)}
                      >
                        <Image src={fontClashD} alt="fontClashD" />
                      </div>
                      <div
                        className={` cursor-pointer border-4 p-0.5 rounded-md ${
                          selectedFont === 3
                            ? " border-stone-900 "
                            : " border-white "
                        }`}
                        onClick={() => handleSelectFont(3)}
                      >
                        <Image src={fontClashG} alt="fontClashG" />
                      </div>
                      <div
                        className={` cursor-pointer border-4 p-0.5 rounded-md ${
                          selectedFont === 4
                            ? " border-stone-900 "
                            : " border-white "
                        }`}
                        onClick={() => handleSelectFont(4)}
                      >
                        <Image src={fontWorksans} alt="fontWorksans" />
                      </div>
                      <div
                        className={` cursor-pointer border-4 p-0.5 rounded-md ${
                          selectedFont === 5
                            ? " border-stone-900 "
                            : " border-white "
                        }`}
                        onClick={() => handleSelectFont(5)}
                      >
                        <Image src={fontThiccboi} alt="fontThiccboi" />
                      </div>
                    </div>
                  </>
                ) : videoOptionSession === "Shade" ? (
                  <div className=" space-y-3">
                    {/* <div
                    className="h-14 w-full rounded-md bg-white flex items-center justify-center"
                    style={{
                      backgroundImage: `url(${rgbImage})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      cursor: "pointer",
                      position: "relative",
                    }}
                  >
                    <input
                      type="color"
                      id="colorInput"
                      className="h-14 w-full rounded-xl bg-white flex items-center justify-center"
                      onChange={(e) => setColor(e.target.value)}
                    />
                  </div> */}
                    <div
                      className="h-14 w-full rounded-md bg-white flex items-center justify-center"
                      style={{
                        position: "relative",
                        cursor: "pointer",
                        backgroundColor: color,
                      }}
                      onClick={handleClick}
                    >
                      <Image
                        src={rgbImage}
                        alt="rgbImage"
                        width={300} // Adjust width as per your design
                        height={200} // Adjust height as per your design
                        layout="responsive"
                      />
                    </div>
                    <div className=" pt-2 grid grid-cols-2 gap-5">
                      <div
                        className={` bg-[#267825] w-full h-14 rounded-md cursor-pointer ${
                          color === "#267825" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#267825")}
                      ></div>
                      <div
                        className={` bg-[#FFD02B] w-full h-14 rounded-md cursor-pointer ${
                          color === "#FFD02B" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#FFD02B")}
                      ></div>
                      <div
                        className={` bg-[#683AB7] w-full h-14 rounded-md cursor-pointer ${
                          color === "#683AB7" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#683AB7")}
                      ></div>
                      <div
                        className={` bg-[#2094F3] w-full h-14 rounded-md cursor-pointer ${
                          color === "#2094F3" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#2094F3")}
                      ></div>
                      <div
                        className={` bg-[#FF5722] w-full h-14 rounded-md cursor-pointer ${
                          color === "#FF5722" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#FF5722")}
                      ></div>
                      <div
                        className={` bg-[#00BCD4] w-full h-14 rounded-md cursor-pointer ${
                          color === "#00BCD4" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#00BCD4")}
                      ></div>
                      <div
                        className={` bg-[#000000] w-full h-14 rounded-md cursor-pointer ${
                          color === "#000000" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#000000")}
                      ></div>
                      <div
                        className={` bg-[#795648] w-full h-14 rounded-md cursor-pointer ${
                          color === "#795648" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#795648")}
                      ></div>
                      <div
                        className={` bg-[#DC372A] w-full h-14 rounded-md cursor-pointer ${
                          color === "#DC372A" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#DC372A")}
                      ></div>
                      <div
                        className={` bg-[#4050B5] w-full h-14 rounded-md cursor-pointer ${
                          color === "#4050B5" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#4050B5")}
                      ></div>
                      <div
                        className={` bg-[#607D8B] w-full h-14 rounded-md cursor-pointer ${
                          color === "#607D8B" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#607D8B")}
                      ></div>
                      <div
                        className={` bg-[#FF9800] w-full h-14 rounded-md cursor-pointer ${
                          color === "#FF9800" && " border-4 border-stone-400 "
                        } `}
                        onClick={() => setColor("#FF9800")}
                      ></div>
                    </div>
                  </div>
                ) : (
                  <>
                    {captions?.map((caption, index) => (
                      <VideoCaptionComponents
                        key={index}
                        indexValue={index}
                        setCurrentCaption={setCurrentCaption}
                        current={currentCaption}
                        item={caption}
                        handleEdit={(newValue) => handleEdit(index, newValue)}
                        addCaption={() => handleAdd(index)}
                        deleteCaption={() => handleDelete(index)} // Pass the deleteCaption function
                      />
                    ))}
                  </>
                )}
              </div>
            </>
          }
          {/* <div className="video-player">
          <video controls width="400">
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="captions-list">
          {captions.map((caption, index) => (
            <div key={index} className="caption-item">
              <div className="caption-time">
                {caption.start} - {caption.end}
              </div>
              <div className="caption-value">{caption.value}</div>
              <div className="caption-actions">
                <button onClick={() => handleEdit(index)}>✏️</button>
                <button onClick={() => handleDelete(index)}>🗑️</button>
                <button onClick={handleAdd}>➕</button>
              </div>
            </div>
          ))}
        </div> */}
        </div>
      </div>
      {/* <style jsx>{`
        .video-player-with-captions {
          display: flex;
        }
        .video-player {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .captions-list {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
        }
        .caption-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px;
          margin-bottom: 10px;
          border: 1px solid #ccc;
          border-radius: 5px;
        }
        .caption-time {
          font-weight: bold;
        }
        .caption-value {
          flex: 1;
          margin-left: 10px;
        }
        .caption-actions button {
          margin-left: 5px;
        }
      `}</style> */}
    </div>
  );
};

export default Player;

const addOptions = ["Captions", "Style", "Shade"];
const templateThemes = {
  0: {
    Theme:
      "Style: Default,Della,18,&H0000ffff,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,1,1.5,2,10,10,60,0",
  },
  1: {
    Theme:
      "Style: Default,Gilroy,18,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,2,10,10,60,0",
  },
  2: {
    Theme:
      "Style: Default,ClashD,20,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,60,0",
  },
  3: {
    Theme:
      "Style: Default,ClashG,18,&H00000000,&H00000000,&H0001DBFF,&H00A805A7,0,0,0,0,100,100,0,0,3,4,0,2,10,10,60,128",
  },
  4: {
    Theme:
      "Style: Default,WorkSans,25,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,28,28,67,0",
  },
  5: {
    Theme:
      "Style: Default,ThiccBoi,120,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0.5,5.5,2,28,28,400,0",
  },
};
