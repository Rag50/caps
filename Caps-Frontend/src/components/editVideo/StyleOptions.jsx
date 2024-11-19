import styled from "styled-components";
import Image from "next/image";

const Slider = styled.input`
  width: 90%;
`;
const StyleOptions = ({
  styleoption,
  handleOptionchangeforstyle,
  PositionsliderValue,
  FontSizesliderValue,
  handleSliderChange,
  handleFontSizeSliderChange,
  fonts,
  handleFontClick,
}) => {
  return (
    <div className="w-full">
      <div className="flex gap-2 ml-2 py-1 bg-[#F0F0F0] dark:bg-black mb-3 rounded-full  justify-center md:w-[180px] w-[150px] item-center md:text-[16px] text-[13px]">
        {addoptionsStyle.map((item, index) => (
          <div
            key={index}
            onClick={() => handleOptionchangeforstyle(item)}
            className={`rounded-full justify-center py-0.5 font-semibold cursor-pointer ${
              item === styleoption
                ? "bg-white dark:bg-[#FFFFFF12] dark:border-[#373739] shadow dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29] px-2 py-2 rounded-full font-semibold text-stone-900 dark:text-white"
                : "font-medium py-2 px-2 text-stone-800 dark:text-[#9898A8]"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
      <div className="ml-2  w-full mb-2">
        {styleoption === "Position" ? (
          <>
            <Slider
              type="range"
              min="30"
              max="100"
              value={PositionsliderValue}
              onChange={(e) => handleSliderChange("y", e)}
            />
            {/* <SliderNew
                                value={PositionsliderValue}
                                onChange={(newValue) =>
                                  handleSliderChange("y", newValue)
                                } // Use the new value directly
                                min={30}
                                max={100}
                              /> */}
          </>
        ) : (
          <>
            <Slider
              type="range"
              min="40"
              max="100"
              value={FontSizesliderValue}
              onChange={(e) => handleFontSizeSliderChange(e)}
            />
            {/* <SliderNew
                                value={FontSizesliderValue}
                                onChange={(newValue) =>
                                  handleFontSizeSliderChange(newValue)
                                }
                                min="40"
                                max="100"
                              /> */}
          </>
        )}
      </div>

      <div className="grid sm:grid-cols-2 grid-cols-3  gap-2">
        {fonts.map((font, index) => (
          <div key={index} onClick={() => handleFontClick(index)}>
            <Image
              src={font}
              alt={`font${index}`}
              className="w-28 h-12 sm:w-36 sm:h-16 object-cover  md:ml-2"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default StyleOptions;
const addoptionsStyle = ["Position", "Font Size"];
