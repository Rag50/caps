import React from 'react'
import LottieAnimation from '../../common/LottieAnimation'

const Loader = ({isCounting,count}) => {
  return (
    <>
        <div className="overlay-container">
            <div className="overlay"></div>
            <div className="absolute flex items-center justify-center w-full h-full loader-dialog top-20">
            <div className="flex flex-col items-center ">
                <div className="absolute inset-0 dark:bg-[#1D1C20] flex items-center justify-center">
                <LottieAnimation wh={240} vb={160} cx={80} r={70} sw={3.5} sd={10}/>
                </div>
                {isCounting ? (
                <p
                    className="relative"
                    style={{
                    fontFamily: "Gilroy",
                    fontSize: "32px",
                    fontWeight: 600,
                    lineHeight: "58.08px",
                    textAlign: "center",
                    }}
                >
                    {count}
                </p>
                ) : (
                <>
                    <p
                    className="relative"
                    style={{
                        fontFamily: "Gilroy",
                        fontSize: "32px",
                        fontWeight: 600,
                        lineHeight: "58.08px",
                        textAlign: "center",
                    }}
                    >
                    {" "}
                    90 %
                    </p>
                    <p
                    className="relative"
                    style={{
                        fontFamily: "Gilroy",
                        fontSize: "14px",
                        fontWeight: 500,
                        lineHeight: "58.08px",
                        textAlign: "center",
                    }}
                    >
                    Almost there...
                    </p>
                </>
                )}
                {isCounting && (
                <p
                    className="relative"
                    style={{
                    fontFamily: "Gilroy",
                    fontSize: "14px",
                    fontWeight: 500,
                    lineHeight: "58.08px",
                    textAlign: "center",
                    }}
                >
                    Uploading... Please wait.
                </p>
                )}
            </div>
            </div>
        </div>
        <style jsx>{`
        .loader-dialog {
            width: 278px;
            height: 278px;
            border-radius: 18px;
            background-color: white;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            padding: 20px;
            z-index: 1000;
            top: 30%;
          }

          .overlay-container {
            display: flex;
            justify-content: center;
            align-items: center;
            position: absolute;
            width: 100vw;
            height: 100vh;
            top: 0;
            left: 0;
            z-index: 999;
          }
          .overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 999;
          }
        `}</style>
    </>
  )
}

export default Loader