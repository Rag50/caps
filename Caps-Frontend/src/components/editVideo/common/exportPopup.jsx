import foldericon from "../../../assets/icon/folderImage.png";
const ExportPopup = () => {
    const [showExportpopup, setshowExportpopup] = useState(false);
  return (
    <div>
      <div class="flex justify-center items-center absolute inset-0 w-full h-full z-50">
        <div class="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
        <div class="w-[346px] h-[306px] rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50 py-5">
          <div className=" flex flex-col items-center">
            <div className="flex items-center justify-center text-sm font-semibold ">
              <div className="flex items-center text-[20px]">
                <Image src={foldericon} width={22} height={22} />
                <h1 className="ml-[10px]">Save Your Video</h1>
              </div>
              <button onClick={() => setshowExportpopup(false)}>
                <IoClose className="ml-[70px] w-[33px] h-[33px]" />
              </button>
            </div>
            <div className="flex flex-col items-center text-[14px] mt-2 w-full">
              <div className="flex flex-col justify-center items-center self-stretch w-full min-h-[73px] text-[#757575]">
                Your video will be stored for 24 hours in your folders so you
                can make any edits later.
              </div>
            </div>
            <div className="border-b-[2px] border-[#ECECEC] mx-[10px] w-full"></div>
            <div className="flex gap-3.5 items-center mt-3 text-sm">
              <button onClick={() => handelExportType(true)}>
                <div className="self-stretch px-4 py-3 my-auto font-medium bg-white dark:bg-[#1D1C20] border border-[#A8A8A8] rounded-[32px]">
                  Save & Export
                </div>
              </button>
              <button onClick={() => handelExportType(false)}>
                <div className="self-stretch px-4 py-3 my-auto font-semibold text-center text-white bg-black rounded-[32px] w-[135px]">
                  Export Anyway
                </div>
              </button>
            </div>
            <div class="flex mt-[18px] gap-2 p-3 items-center justify-center bg-[#D9EBFF] text-blue-900 text-[14px] rounded-lg p-1 mt-1 text-[#276EF1] ">
              <Image src={iIcon} width={30} height={30} />
              <span>
                This video includes a watermark. To remove it, switch to{" "}
                <a href="#" class="text-blue-500 font-semibold hover:underline">
                  CapsAI Premium
                </a>
                .
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportPopup;