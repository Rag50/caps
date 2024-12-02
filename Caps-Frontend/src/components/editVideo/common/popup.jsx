import Image from "next/image";
import { IoClose } from "react-icons/io5";

const Popup = ({ title, description, buttons, onClose }) => (
  <div className="flex justify-center items-center absolute inset-0 w-full h-full z-50">
    <div className="fixed inset-0 w-full h-full bg-black bg-opacity-50 z-40"></div>
    <div className="w-[346px] h-auto rounded-[14px] bg-white dark:bg-[#1D1C20] shadow-md p-5 z-50">
      <div className="flex flex-col items-center">
        <div className="flex justify-between items-center text-sm font-semibold">
          <div className="flex items-center text-[20px]">
            <Image src="/icons/foldericon.png" width={22} height={22} alt="Folder Icon" />
            <h1 className="ml-[10px]">{title}</h1>
          </div>
          <button onClick={onClose}>
            <IoClose className="ml-[70px] w-[33px] h-[33px]" />
          </button>
        </div>
        <div className="flex flex-col items-center text-[14px] mt-2 mb-1 w-full">
          <div className="flex flex-col justify-center dark:text-[#DEDEE0] items-center w-full min-h-[73px] text-[#757575]">
            {description}
          </div>
        </div>
        <div className="border-b-[2px] dark:border-[#29292B] border-[#ECECEC] mx-[10px] w-full"></div>
        <div className="flex justify-between items-center gap-[20px] mt-3 text-sm">
          {buttons.map(({ label, action, style }, idx) => (
            <button key={idx} onClick={action}>
              <div className={`self-stretch px-4 py-2.5 font-medium rounded-[32px] w-[140px] ${style}`}>
                {label}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const SaveVideoPopup = ({ isPremium, handleClose, handleExport }) => (
  <Popup
    title="Save Your Video"
    description={`Your video will be stored for ${isPremium ? "24 hours" : "07 days"} so you can make any edits later.`}
    buttons={[
      { label: "Save & Export", action: () => handleExport(true), style: "text-black bg-white border border-[#A8A8A8] dark:bg-[#29292B] dark:text-[#FFFFFF]" },
      { label: "Export Anyway", action: () => handleExport(false), style: "text-white bg-black dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB] dark:bg-[#FFFFFF08]" },
    ]}
    onClose={handleClose}
  />
);

const SignInPopup = ({ handleGoogleSignIn }) => (
  <div className="flex justify-center items-center absolute inset-0 w-full h-full bg-black bg-opacity-50 z-50">
    <div className="p-4 sm:p-6 border-2 shadow-md bg-white dark:bg-[#1D1C20] rounded-[14px] sm:w-[450px] w-[352px]">
      <div className="text-center mt-3 text-[28px] font-bold text-gray-700 dark:text-white">
        One Click Away
      </div>
      <div className="text-center mt-4 md:text-[18px] text-[16px] text-gray-700 dark:text-white">
        Sign in to export your video and enjoy free subtitle customization!
      </div>
      <div className="flex justify-center mt-4">
        <button
          onClick={handleGoogleSignIn}
          className="border border-[#1F87FC] rounded-full flex gap-2 hover:opacity-80 bg-[#1F87FC] text-white font-bold px-8 py-3"
        >
          <Image src="/icons/googleIcon.png" width={22} height={22} alt="Google Icon" />
          Continue with Google
        </button>
      </div>
    </div>
  </div>
);

const FreeUserPopup = ({ handleFree, handlePremium }) => (
  <Popup
    title="Unlock with CapsAI Premium"
    description={
      <>
        Plans starting at just Rs{" "}
        <span className="text-lg font-semibold">29</span>, no monthly subscription burden. Pay as you go!
      </>
    }
    buttons={[
      { label: "Use Free", action: handleFree, style: "text-black bg-white border border-[#A8A8A8]" },
      { label: "Get Premium", action: handlePremium, style: "text-white bg-black" },
    ]}
  />
);

const Popupcomponent = ({
  showRefresh,
  showExportPopup,
  showFreePopup,
  isPremium,
  user,
  handleClose,
  handleExport,
  handleGoogleSignIn,
  handleFree,
  handlePremium,
}) => {
  return (
    <>
      {showRefresh && (
        <SaveVideoPopup
          isPremium={isPremium}
          handleClose={() => handleClose("showRefresh")}
          handleExport={handleExport}
        />
      )}
      {showExportPopup && !user && (
        <SignInPopup handleGoogleSignIn={handleGoogleSignIn} />
      )}
      {showExportPopup && user && (
        <SaveVideoPopup
          isPremium={isPremium}
          handleClose={() => handleClose("showExportPopup")}
          handleExport={handleExport}
        />
      )}
      {showFreePopup && (
        <FreeUserPopup handleFree={handleFree} handlePremium={handlePremium} />
      )}
    </>
  );
};

export default Popupcomponent;
