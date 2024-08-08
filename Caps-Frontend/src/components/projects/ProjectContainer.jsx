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
import Lottie from "react-lottie";
import animationData from "../../assets/exportanimation.json";
import { sidebarContext } from "@/app/layout";
import { collection, doc, getDocs, getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { app } from "../../utils/firebaseConfig";
import Project from "./Projects";
import Skeleton from "react-loading-skeleton";
import folderIcon from "../../assets/FolderIcon.png";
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

  return (
    <div className="flex flex-col items-center min-h-full">
      {/* <div className=" min-h-20">
        {showDeleteSuccess && (
          <div className="flex items-center justify-center px-3">
            <div className="text-stone-900 flex gap-4 items-center font-bold py-3 px-4 rounded-lg shadow-xl">
              <Image src={deleteIcon} className=" mb-1" alt="delete" />
              <p>Project Deleted successfully</p>
            </div>
          </div>
        )}
      </div> */}
      <div>
        <div className="flex justify-between pt-2 mt-[10px]">
          <div className="md:hidden flex justify-between sm:justify-start items-center gap-2 min-w-[280px]">
            <div className="w-full h-[44px]">
              <UseInput />
            </div>
            <div className="rounded bg-[#F0F0F0] py-2 px-2">
              <Image className="w-8" src={serachIcon} alt="search" />
            </div>
            <div className="rounded bg-[#F0F0F0] ">
              <Image className="w-12" src={filterIcons} alt="search" />
            </div>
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
              <div className="pt-[20px]">
                <h1 className="font-semibold"> Latest Edits</h1>
              </div>

              <div className="flex gap-4 mt-[20px] grid grid-cols-2 rounded-full">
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
              <div className="pt-[20px] mb-[20px]">
                <h1 className="font-semibold">Previous Edits</h1>
              </div>
              <div className="grid mt-[20px] grid-cols-2 pt-[14px]">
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
                  : videos.slice(2).map((video) => (
                      <div key={video.id}>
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

        {/* ENd */}
      </div>
      <div className="flex justify-center items-center place-items-end h-full mt-5 gap-5 text-sm font-light">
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
  );
};

export default ProjectContainer;
