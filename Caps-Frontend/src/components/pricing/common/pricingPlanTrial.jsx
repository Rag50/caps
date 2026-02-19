import Image from "next/image";

import { useAppContext } from '@/context/AppContext';
import { useRouter } from "next/navigation";
const PricingPlanTrialBussiness = ({
  plan,
  price,
  delay,
  features,
  isCreator,
  isbuissness,
}) => {
  const marks = [
    { value: 29 },
    { value: 49 },
    { value: 99 },
    { value: 149 },
    { value: 199 },
    { value: 299 },
    { value: 499 },
    { value: 999 },
    { value: 1299 },
  ];
  const router = useRouter(); 
  const {loggedIn } =
    useAppContext();
  const handleClick = () => {
    if (loggedIn) {
      router.push('/upload-video');
    } else {
      router.push('/login');
    }
  };
  return (
    <div className=" relative w-full min-w-[300px] md:w-fit ">
      <div className={`rounded-xl px-[3px] py-[2px] flex relative w-full`}>
        <div className="rounded-xl py-6 px-6 bg-white dark:bg-[#1C1D1F] border-[#EDEDED] dark:border-[#262729] border-2  flex flex-col gap-3 w-full">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-3 ">
              <div className="text-xl font-bold ">Go Free </div>
              <div className="flex flex-col text-[#6B6B6B] dark:text-[#9898A8]">
                <span className=" font-semibold text-[14px]">
                  Rs{" "}
                  <span className="text-3xl font-extrabold text-black dark:text-white">
                    {price}
                  </span>
                </span>
                <span className="text-sm font-medium">
                  180 seconds or less each
                </span>
              </div>
            </div>
            <div className="py-2 ">
              <hr />
            </div>
          </div>

          <div className="w-full">
            <button
              onClick={handleClick}
              className={`w-full h-[40px] p-[10px]  border-2 border-[#EDEDED] dark:border-black bg-[#F6F6F6] dark:bg-[#FFFFFF08] dark:shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]
               font-semibold  rounded-[20px] py-1`}
              style={{
                fontFamily: "Gilroy",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
             Get started
            </button>
          </div>

          <div className="">
            {features.map(({ feature, typeImage, type }, index) => {
              return (
                <div key={index} className="flex items-center gap-[10px] ">
                  <div>
                    <Image src={typeImage} width={14} height={14} alt={type} />
                  </div>
                  <div>
                    <span
                      className={` text-base text-[#6B6B6B]`}
                    >
                      {feature}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <style jsx>{`
        .div {
          border-radius: 14.802px;
          background-color: #000;
          width: 79px;
          height: 20px;
        }
        .div-2 {
          border-radius: 50%;
          box-shadow: 0px 5px 27px -5px rgba(0, 0, 0, 0.34);
          background-color: #000;
          align: right;
          width: 21px;
          height: 21px;
          border: 4px solid rgba(255, 255, 255, 1);
        }
      `}</style>
    </div>
  );
};

export default PricingPlanTrialBussiness;
