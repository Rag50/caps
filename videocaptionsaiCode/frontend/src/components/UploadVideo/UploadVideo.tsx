"use client";
import { CONSTS } from "@/constants";
import UploadArrow from "@/icons/UploadArrow";
import { Button, Input, Modal, Spacer, Text, Loading } from "@nextui-org/react";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";
import { styled } from "styled-components";
import { useSession } from "next-auth/react";
import Select from "react-select";
import {  GetVideoStatus, MergeCaptionsToVideo } from "@/apis/processApis";
import Image from "next/image";
import Loader from "../Loader/Loader";
import useAppStore from "@/store";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";

const UploadDiv = styled.div<{ hasFile: boolean,isMobile:boolean,isTablet:boolean }>`
  display: flex;
  width: ${(props) => (props.isMobile ? '220px' : props.isTablet ? '512px' : '512px')};
  max-height: 71px;
  padding: 10px 51px;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 10px;
  flex-shrink: 0;
  border-radius: 20.813px;
  background: #fff;
  border: 2px solid #fff;
  /* lg */
  box-shadow: 0px 8px 11px -4px rgba(45, 54, 67, 0.1),
    0px 20px 24px -4px rgba(45, 54, 67, 0.1);
  border: ${(props) =>
    props.hasFile ? "2px solid var(--light, #756dff)" : ""};
  cursor: pointer;
  transition: border-color 0.3s ease;
  &:hover {
    border: 2px solid #756dff;
  }

  /* @media (max-width: 768px) {
    width:420px;
   
  }
  @media (max-width: 512px) {
    width:220px;
   
  } */
`;

const LineBreak = styled.span`
  
`

const UploadVideo = () => {
  const sampleNumber = useAppStore((state: any) => state.sampleNumber);
  const visible = useAppStore(({ isModalVisible }: any) => isModalVisible as boolean)
  const setVisible = useAppStore((state: any) => state.setIsModalVisible)
  const startProcessing = useAppStore((state: any) => state.isProcessing as boolean)
  const templateNumber = useAppStore((state: any) => state.templateNumber)
  const isSelectOpen = useAppStore((state: any) => state.isSelectOpen)
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const inputVideo = useAppStore((state: any) => state.inputVideo);
  const [videoURL, setVideoURL] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [videoStatus, setVideoStatus] = useState<null | string>(
    "Ai is Creating Video"
  );
  const [displayedVideoStatus, setDisplayedVideoStatus] = useState<null | string>("");

  const router = useRouter();
  const session = useSession();
  console.log(session.data?.user?.email);

  const closeHandler = () => {
    setVisible(false);
    console.log("closed");
  };

  console.log("closed");

  async function checkVideoStatus() {
    try {
      const response = await GetVideoStatus();
      setVideoStatus(response.data.status);

      console.log(response);
    } catch (error) {
      console.error("Error checking video status:", error);
    }
  }

  useEffect(() => {
    if (loading) {
      const statusCheckInterval = setInterval(async () => {
        await checkVideoStatus();
      }, 2000);

      return () => {
        clearInterval(statusCheckInterval);
      };
    }
  }, [loading]);

  useEffect(() => {
    if (startProcessing) {
      DownloadVideo();
    }
  }, [startProcessing]);

  useEffect(() => {
    if (videoStatus) {

      let currentIndex = 0;
      const interval = setInterval(() => {
        if (videoStatus && currentIndex < videoStatus.length) {
          setDisplayedVideoStatus((prev) => prev + videoStatus[currentIndex]);
          currentIndex++;
        } else {
          clearInterval(interval);
        }
      }, 100);

      return () => {
        clearInterval(interval);
      };
    }
  }, [videoStatus]);

  async function DownloadVideo() {
    try {
      setLoading(true);
      const formData = new FormData();
      //@ts-ignore
      formData.append("video", selectedFile);
      try {

        const response = await MergeCaptionsToVideo(formData, templateNumber,inputVideo.captionColor);
        //@ts-ignore
        if (response) {
          //@ts-ignore
          console.log(response.url);
          const link = document.createElement("a");
          //@ts-ignore
          link.href = response.url;
          link.download = "output.mp4";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setLoading(false);
          setVisible(false);
        } else {
          throw new Error("Invalid response format");
        }
      } catch (error) {
        console.error("Error in API response:", error);
        // Handle error
        setLoading(false);
      }
    } catch (error) {
      // Handle error
      setLoading(false);
      console.error("Error generating video:", error);
    }
  }
  return (
    <div style={{ width: 'fit-content', 
    //border: '1px solid black', 
    paddingLeft: isMobile ? '0px' : isTablet ? '10px' : '30px' }}>
      <div >

        <label htmlFor="videoUpload">
          <UploadDiv isMobile={isMobile} isTablet={isTablet} hasFile={selectedFile !== null}>
            {/* Your existing content */}
            <UploadArrow />
            <Text weight={"normal"} css={{ color: "#737373" }} size={isMobile ? 11 : 14}>
              Max 90s, MP4, MOV formats & <LineBreak><br /></LineBreak>
              1:1, 4:5, 9:16 ratio accepted
            </Text>
          </UploadDiv>
        </label>
      </div>
      <input
        type="file"
        name="videoUpload"
        id="videoUpload"
        accept="video/*"
        style={{ display: "none" }}
        onChange={(e) => {
          //@ts-ignore
          const file = e.target.files[0];
          console.log("Selected File:", file.name);
          if (file) {
            const videoURL = URL.createObjectURL(file);
            console.log("Video URL:", videoURL);
            setVideoURL(videoURL);
            setSelectedFile(file);
          }
        }}
      />

      <Modal
        blur
        preventClose
        aria-labelledby="modal-title"
        open={visible}
        onClose={closeHandler}
        css={{ height: isSelectOpen ? "70vh" : "auto" }}
      >
        <Modal.Header
          css={{ display: "flex", flexDirection: "column" }}
        ></Modal.Header>
        <Modal.Body
          css={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Loader />
          {loading && <div style={{ textAlign: "center" }}>{videoStatus}</div>}
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>
      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
};

export default UploadVideo;
