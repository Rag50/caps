"use client";
import React, { useContext, useEffect, useState } from "react";
import Button from "../common/Button";
import Image from "next/image";
import Link from "next/link";
import Projects from "./Projects";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import videoIcon from "../../assets/video/video-icon.png";
import deleteIcon from "../../assets/icon/deleteIcon.png";
import heroImg from "../../assets/home/heroImage1.png";
import UseInput from "@/hooks/search";
import serachIcon from "../../assets/Search2.png";
import filterIcons from "../../assets/filter.png";
import imagebg from "../../assets/imagebg.png";
import { Settings } from "@mui/icons-material";
import settingIcon from "../../assets/SettingsButton.png";


import { sidebarContext } from "@/app/layout";
import { collection, doc, getDocs, getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { app } from "../../utils/firebaseConfig";
import Project from "./Projects";
import Skeleton from "react-loading-skeleton";
import folderIcon from "../../assets/FolderIcon.png";
import Illustration from "../../assets/Illustration.png";
import animationData from "../../assets/exportanimation.json";
import Lottie from "react-lottie";
const db = getFirestore(app);
const auth = getAuth(app);

const ProjectContainer = () => {
  const [videos, setVideos] = useState([]);
  const [projects, setProjects] = useState([
    {
      heroImage: heroImg,
      title: "Focus on the present Future will be good",
    },
    {
      heroImage: heroImg,
      title: "Focus on the present Future will be good",
    },
    {
      heroImage: heroImg,
      title: "Focus on the present Future will be good",
    },
  ]);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [underCons, setunderCons] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const user = auth.currentUser;

        if (user) {
          const userRef = doc(db, "users", user.uid);
          const videosCollectionRef = collection(userRef, "videos");
          const videosSnapshot = await getDocs(videosCollectionRef);
          const videosList = videosSnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

          setVideos(videosList);
        }
      } catch (error) {
        console.error("Error fetching videos: ", error);
      } finally {
        setLoading(false);
      }
    };

    // Show skeleton loader for 2 seconds before starting API call
    const timer = setTimeout(() => {
      setShowSkeleton(false);
      fetchVideos();
    }, 2000);

    // Clear the timer if the component is unmounted
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    console.log(videos, "user vids");
  }, [videos]);

  const deleteProject = (index) => {
    const updatedProjects = [...projects];
    updatedProjects.splice(index, 1);
    setProjects(updatedProjects);

    setShowDeleteSuccess(true);
    setTimeout(() => {
      setShowDeleteSuccess(false);
    }, 2000);
  };

  useEffect(() => {
    if (underCons) {
      // Prevent body from scrolling
      document.body.style.overflow = "hidden";
    } else {
      // Re-enable scrolling
      document.body.style.overflow = "unset";
    }

    // Cleanup function to reset the overflow style when the component is unmounted
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [underCons]);

  return (
    <>
      {underCons && (
        <div>
          <div class="flex justify-center items-center  inset-0 w-full h-full z-50 mt-20 fixed ">
            <div class="inset-0 w-full h-full bg-slate-100 bg-opacity-50 backdrop-blur-lg z-40 mt-20 fixed"></div>
            <div class="w-[346px] h-[330px] rounded-[14px] bg-white shadow-md  z-50">
              <div className=" flex flex-col items-center space-y-2">
                <div className="flex gap-3.5 items-center mt-5 text-sm"></div>
                <Image src={Illustration} className="w-fit h-28 mx-auto mb-4" />
                <div className="flex flex-col justify-center items-center text-gray-600">
                  <p className="text-lg font-medium">
                    Feature Under Development
                  </p>
                  <p className="text-lg font-medium">will introduce soon!</p>
                </div>
                <Link
                  // className="bg-black text-white rounded-full py-3 px-5 text-sm font-bold"
                  href="/upload-video"
                >
                  <div
                    className="flex w-[255px] h-[56px] justify-center items-center py-4 px-9 bg-[#1F1F1F] rounded-full"
                    style={{
                      background: "#1F1F1F",
                      boxShadow: "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
                    }}
                  >
                    <div className="">
                      <Lottie
                        options={{
                          loop: true,
                          autoplay: true,
                          animationData: animationData,
                          rendererSettings: {
                            preserveAspectRatio: "xMidYMid slice",
                          },
                        }}
                        height={24}
                        width={24}
                      />
                    </div>

                    <h1 className="text-white ml-2">Start Creating Now</h1>
                  </div>
                </Link>
                <Link href="/">
                  <h1 className="text-[16px] font-semibold">Back to Home</h1>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col md:items-start  items-center min-h-full md:mt-[65px] sm:ml-[165px] sm:mr-[164px] ">
        <div className="  justify-start items-center">
          {/* search bar  */}
          <div className="flex justify-between items-center min-w-[280px]">
            <div className="flex justify-start sm:justify-start items-center gap-2 ">
              <input
                className="md:w-[457px] w-full h-[44px] bg-[#FFFFFF] border-2 border-[#D4D4D4] text-gray-700 p-2 rounded-lg focus:border-[#D4D4D4] focus:outline-none"
                placeholder="Search..."
              />

              <div className="rounded bg-[#F0F0F0] py-2 px-2">
                <Image className="w-8" src={serachIcon} alt="search" />
              </div>
              <div className="rounded bg-[#F0F0F0] ">
                <Image className="w-12" src={filterIcons} alt="search" />
              </div>
            </div>
            <div
              className="hidden md:flex w-[313px] h-[51px] justify-center items-center py-4 px-12 bg-[#1F1F1F] rounded-full "
              style={{
                background: "#1F1F1F",
                boxShadow: "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
              }}
            >
              <Lottie
                options={{
                  loop: true,
                  autoplay: true,
                  animationData: animationData,
                  rendererSettings: {
                    preserveAspectRatio: "xMidYMid slice",
                  },
                }}
                height={24}
                width={24}
              />

              <h1 className="text-white ml-2">Upload New video</h1>
            </div>
          </div>

          {/* start */}

          {videos === null ? (
            <>
              <div class="w-[332px] h-[308px] rounded-[14px] border-[1px] border-[#D5D5D5] bg-white shadow-md p-5 z-50 mt-[10px]">
                <div className=" flex flex-col items-center">
                  <Image src={folderIcon} width={100} height={90} />
                  <div className="flex flex-col items-center mt-5 w-full">
                    <div className="flex flex-col justify-center items-center self-stretch w-full min-h-[73px]">
                      {/* <div className="self-stretch w-full text-xl font-semibold text-zinc-800">
                      Unlock with CapsAI Premium
                    </div> */}
                      <div className="mt-4 text-center text-[#6B6B6B] font-[20px]">
                        Seems like you have no videos in your folder
                        <br />
                      </div>
                    </div>
                  </div>
                  <div
                    className="flex w-[313px] h-[51px] justify-center items-center py-4 px-12 bg-[#1F1F1F] rounded-full"
                    style={{
                      background: "#1F1F1F",
                      boxShadow: "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
                    }}
                  >
                    <div className="">
                      <Lottie
                        options={{
                          loop: true,
                          autoplay: true,
                          animationData: animationData,
                          rendererSettings: {
                            preserveAspectRatio: "xMidYMid slice",
                          },
                        }}
                        height={24}
                        width={24}
                      />
                    </div>

                    <h1 className="text-white ml-2">Upload New video</h1>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {" "}
              <div className="mt-[10px]">
                <h1 className="font-semibold pt-[20px]"> Latest Edits</h1>

                <div className="grid grid-cols-2 gap-4 mt-[20px] rounded-full md:flex md:gap-4 md:flex-wrap">
                  {showSkeleton
                    ? [1, 2].map((_, index) => (
                        <div key={index} className="w-[165px] h-[136px]">
                          <Skeleton
                            height="100%"
                            style={{
                              width: "100%",
                              height: "100%",
                              background:
                                "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
                            }}
                          />
                        </div>
                      ))
                    : videos.slice(0, 2).map((video) => (
                        <div key={video.id}>
                          <Project videoUrl={video.videoUrl} />
                        </div>
                      ))}
                </div>
                <h1 className="font-semibold pt-[40px]"> Previous Edits</h1>
                <div className="grid grid-cols-2 gap-4 mt-[20px] rounded-full md:flex md:gap-4 md:flex-wrap">
                  {showSkeleton
                    ? [1, 2].map((_, index) => (
                        <div key={index} className="w-[165px] h-[136px]">
                          <Skeleton
                            height="100%"
                            style={{
                              width: "100%",
                              height: "100%",
                              background:
                                "linear-gradient(270.3deg, #ECEDF1 0.07%, rgba(236, 237, 241, 0.1) 118.55%)",
                            }}
                          />
                        </div>
                      ))
                    : videos.slice(0).map((video) => (
                        <div key={video.id} className="mt-[20px]">
                          <Project videoUrl={video.videoUrl} />
                        </div>
                      ))}
                </div>
                <div className="fixed flex md:hidden bottom-0 left-0 right-0 h-17 bg-white justify-around items-center shadow-lg py-4">
                  <div
                    className="flex w-[313px] h-[51px] justify-center items-center py-4 px-12 bg-[#1F1F1F] rounded-full"
                    style={{
                      background: "#1F1F1F",
                      boxShadow: "inset 4px 6px 8px rgba(255, 255, 255, 0.16)",
                    }}
                  >
                    <div className="">
                      <Lottie
                        options={{
                          loop: true,
                          autoplay: true,
                          animationData: animationData,
                          rendererSettings: {
                            preserveAspectRatio: "xMidYMid slice",
                          },
                        }}
                        height={24}
                        width={24}
                      />
                    </div>

                    <h1 className="text-white ml-2">Upload New video</h1>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        {/* ENd */}
        <div className="flex justify-center items-center place-items-end h-full mt-10 gap-5 text-sm font-light">
          <Link
            href={"/terms-and-conditions"}
            className="hover:text-secondary duration-300"
          >
            Terms & Conditions
          </Link>
          <div className="h-[6px] w-[6px] rounded-full bg-[#727272]"></div>
          <Link
            href={"/privacy-and-policy"}
            className="hover:text-secondary duration-300"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </>
  );
};

export default ProjectContainer;
