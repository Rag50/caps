import Image from "next/image";
import videoIcon from "../../assets/video/video-icon-black.png"; ///video/video-icon-black.png
const MagicClipUpload = ({}) => {
  return (
    <div className="flex flex-col  items-center mt-20 ">
      <div className="w-[600px]">
        <div className="text-center space-y-3 px-3 ">
          <h1
            className="font-semibold text-3xl"
            style={{ fontFamily: "Anton, sans-serif" }}
          >
            CREATE AI CLIPS
          </h1>
          <p className="text-secondary dark:text-[#9898A8]">
            Turn longer videos into perfect Shorts, Reels, or Tiktoks
          </p>
        </div>
        <div className=" w-full mt-12">
          <div className="flex w-full items-center justify-between p-2 bg-[#F7F7F7] border-[#F0F0F0] ">
            <div className="flex gap-2 w-full items-center">
              <Image
                src={
                  "https://capsaistore.blob.core.windows.net/capsaiassets/icons/ytIcon.png"
                }
                width={28}
                height={28}
              />
              <input
                placeholder="Drop or Youtube Link "
                className=" bg-[#F7F7F7] w-full focus:outline-none"
              />
            </div>
            <div className="p-2 bg-black text-white rounded-md w-24">
              Get Clips
            </div>
          </div>
        </div>
        <div className=" w-full mt-12">
          <input
            type="file"
            accept="video/mp4,video/mov"
            //onChange={checklimit}
            style={{ display: "none" }}
            id="video-upload"
          />
          <label htmlFor="video-upload" className="w-full cursor-pointer">
            <div
              className={`flex justify-center rounded-lg border ${"border-dashed border-gray-900/25"} px-3 sm:px-6 py-8 bg-slate-50 dark:bg-[#1D1C20] w-full sm:m-0 m-5 mobile-only-styles`}
              // style={(theme === "dark") ? { border: "3.06px solid", borderImageSource: "linear-gradient(180deg, #343236 0%, #38343F 100%)" } : {}}
            >
              <div className="text-center  flex flex-col items-center">
                <div className="mt-4 flex leading-6 text-gray-800 dark:text-white font-semibold text-lg sm:text-xl">
                  <label htmlFor="video-upload">
                    <div className="flex items-center justify-center">
                      <Image src={videoIcon} className="w-12" alt="video" />
                    </div>
                    <p className="mt-3">
                      Drag and drop video or{" "}
                      <span className="browse">browse</span>
                    </p>
                  </label>
                </div>
                <p className="md:text-4 text-[14px] mt-1 md:px-14 text-gray-600 dark:text-[#9898A8]">
                  Upload a long form video via locally stored
                </p>
                <div
                  className="mt-4 md:mt-2 dark:bg-[#29292B]"
                  style={{
                    display: "inline",
                    padding: "10px",
                    justifyContent: "center",
                    borderRadius: "6px",
                    border: "1px solid #DCDFE5",
                    width: "108px",
                    marginInline: "10px",
                  }}
                >
                  Select
                </div>
              </div>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default MagicClipUpload;
