import Image from "next/image";
import DownloadIconAsset from "../../assets/icon/Download.png";
//../../../assets/icon/Download.png
const BottomAppBar = ({
  isMobile,
  videoOptionSession,
  handleOptionClick,
  handleExportPopup,
  theme,
}) => {
  return (
    <div className="fixed  flex flex-col md:hidden bottom-0 left-0 right-0">
      {/* Gradient */}
      <div className="h-20 fixed bottom-0 left-0 w-full -z-10">
        <div
          style={{
            opacity: "32%",
            content: '""',
            position: "absolute",
            top: "-10px",
            left: "-10px",
            right: "-10px",
            bottom: "-10px",
            background:
              "linear-gradient(90deg, rgba(255, 205, 131, 0.65) 24.07%, rgba(0, 255, 209, 0.66) 46.29%, #A9A4FF 96.44%)",
            borderRadius: "12px",
            filter: "blur(4px)",
          }}
        />
      </div>

      <div className="bg-white  dark:bg-[#121214] h-17 flex justify-center items-center shadow-lg py-4">
        <div className="w-[350px] flex gap-4">
          <div
            className="flex justify-center items-center gap-1 bg-[#F0F0F0] dark:bg-[#1D1C20] rounded-full py-2 px-2"
            style={{ width: "258px" }}
          >
            {addOptions?.map((item, index) => (
              <div
                key={index}
                onClick={() => handleOptionClick(item)}
                className={`w-32 h-10 flex justify-center items-center rounded-full font-semibold cursor-pointer ${
                  item === videoOptionSession
                    ? "bg-white shadow py-1.5 px-4 rounded-full font-semibold text-[#007BFF] dark:text-white dark:bg-[#FFFFFF29] dark:shadow-[inset_-13px_8px_18px_0px_#FFFFFF29]"
                    : "font-normal text-[#757575]"
                }`}
              >
                {item}
              </div>
            ))}
          </div>

          {/* <div className="flex justify-center items-center m-1 py-2 px-7 bg-[#000000] rounded-[22px]">
                        <button onClick={handleExportPopup}>
                          <Image
                            src={DownloadIconAsset}
                            width={10}
                            height={10}
                          />
                        </button>
                      </div> */}
          <button onClick={handleExportPopup}>
            <div
              className="flex justify-center items-center py-3 px-6 bg-black rounded-[30px]"
              style={{
                filter: theme === "dark" ? "invert(1)" : "",
              }}
            >
              <Image
                src={DownloadIconAsset}
                className="w-[26px] h-[26px] object-fill"
              />
            </div>{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BottomAppBar;
const addOptions = ["Captions", "Style", "Shade"];