import rgbImage from "../../assets/video/rgb.png";
import Image from "next/image";
const ShadeOptions = ({
  handleClickd,
  captionColors,
  isMobile,
  handleColorChange,
}) => {
  return (
    <div className="space-y-1">
      {/* <div className="md:hidden flex gap-2 py-1 bg-[#F0F0F0] dark:bg-black mb-3 rounded-full  justify-center md:w-[180px] w-[150px] item-center md:text-[16px] text-[13px]">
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
                      </div> */}
      {/* <div className="md:hidden ">
                        {styleoption === "Position" ? (
                          <>
                            <Slider
                              type="range"
                              min="30"
                              max="100"
                              value={PositionsliderValue}
                              onChange={(e) => handleSliderChange("y", e)}
                            />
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
                          </>
                        )}
                      </div> */}
      <div
        className="hidden md:flex mt-[4px] h-14 w-[310px] m-2 rounded-md bg-white  items-center justify-center"
        style={{
          cursor: "pointer",
          backgroundColor: "#ffffff",
        }}
        onClick={handleClickd}
      >
        <Image src={rgbImage} alt="rgbImage" className="w-full object-cover" />
      </div>
      <div className="justify-end items-end ">
        <div className="grid w-full gap-2 mx-auto sm:grid-cols-2 grid-cols-3 ">
          {captionColors
            .slice(0, isMobile ? 3 : captionColors.length)
            .map(({ color }) => (
              <div
                key={color}
                className="w-[105px] md:w-[140px] h-[30px] md:h-[50px] rounded-md md:ml-2"
                style={{ backgroundColor: color }}
                onClick={() => handleColorChange(color)}
              />
            ))}
        </div>
      </div>
      <div
        className="flex h-14 w-full rounded-md bg-white items-center justify-center cursor-pointer lg:hidden  md:hidden"
        style={{
          backgroundColor: "#ffffff",
        }}
        onClick={handleClickd}
      >
        <Image src={rgbImage} alt="rgbImage" />
      </div>
    </div>
  );
};

export default ShadeOptions;
