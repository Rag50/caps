import Image from "next/image";
import Link from "next/link";
import videoIcon from "../../assets/video/video-icon.png";
const TopOptionsBar = ({inputVideo,videoOptionSession,handleOptionClick,reloadPage,handleExportPopup,theme}) => {
  return (
    <div
      className={`md:pb-5 ${
        inputVideo ? "flex" : "hidden"
      } items-center justify-center md:gap-10 text-sm sm:text-base`}
    >
      <div className="hidden md:flex justify-around items-center gap-3 bg-stone-200 dark:bg-[#1D1C20] rounded-full py-2 px-2 md:min-w-52">
        {addOptions?.map((item, index) => (
          <div
            key={index}
            onClick={() => handleOptionClick(item)}
            className={`w-32 h-10 flex justify-center items-center rounded-full font-semibold  cursor-pointer ${
              item === videoOptionSession
                ? "bg-white dark:bg-[#FFFFFF08] shadow dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] py-1.5 px-4 rounded-full font-semibold text-[#007BFF] dark:text-white"
                : "font-semibold text-[#757575] dark:text-[#9898A8]"
            } `}
          >
            {item}
          </div>
        ))}
      </div>
      <div className=" hidden md:flex items-center gap-2">
        <button
          onClick={reloadPage}
          className=" py-2 px-4 rounded-full text-stone-700 dark:text-white bg-white dark:bg-[#1D1C20] border border-stone-300 dark:border-[#1D1C20] font-medium"
        >
          Upload new
        </button>
        <Link
          href=""
          onClick={handleExportPopup}
          className=" flex items-center gap-1.5 py-2 px-4 rounded-full text-white dark:text-black bg-stone-900 dark:bg-white border border-stone-800 font-semibold"
        >
          <Image
            src={videoIcon}
            alt="video"
            className=" w-4"
            style={{ filter: theme === "dark" ? "invert(1)" : "" }}
          />
          <span>Export</span>
        </Link>
      </div>
    </div>
  );
};
export default TopOptionsBar;
const addOptions = ["Captions", "Style", "Shade"];