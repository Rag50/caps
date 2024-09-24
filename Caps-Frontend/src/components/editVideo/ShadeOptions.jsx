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
      <div
        className="hidden md:flex  h-14 w-full rounded-md bg-white  items-center justify-center"
        style={{
          cursor: "pointer",
          backgroundColor: "#ffffff",
        }}
        onClick={handleClickd}
      >
        <Image src={rgbImage} alt="rgbImage" className="w-full object-cover" />
      </div>
      <div className=" pt-1 grid sm:grid-cols-2 gap-2  grid-cols-3">
        {captionColors
          .slice(0, isMobile ? 9 : captionColors.length)
          .map(({ color }, index) => (
            <div
              key={color}
              className={`w-[105px] md:w-[140px] h-[30px] md:h-[50px] rounded-md cursor-pointer`}
              style={{ backgroundColor: color }}
              onClick={() => handleColorChange(color)}
            ></div>
          ))}
      </div>
      <div
        className="flex h-14 w-full rounded-md bg-transperant items-center justify-center cursor-pointer lg:hidden  md:hidden"
        onClick={handleClickd}
      >
        <Image src={rgbImage} alt="rgbImage" width={340} />
      </div>
    </div>
  );
};

export default ShadeOptions;
