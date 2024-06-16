import { GetSampleVideoOnDownload, MergeCaptionsToVideo } from "@/apis/processApis";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import useAppStore from "@/store";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import LoadingModal from "../LoadingModal/LoadingModal";
import {
  IconColorPicker,
  IconColorSwatch,
  IconCursorText,
  IconDownload,
  IconFileDownload,
  IconFileText,
  IconTextCaption,
  IconTypography,
} from "@tabler/icons";
import { SampleLinks } from "@/constants/sampleTranscript";
import { getCookie } from "@/utils/cookieUtil";
import SubscribeModal from "../SubscribeModal/SubscribeModal";
import { Button } from "@nextui-org/react";

const CustomButton = styled.button<{
  isMobile?: boolean;
  isTablet?: boolean;
  isSelected?: boolean;
}>`
  display: flex;
  width: ${(props) =>
    props.isMobile ? "auto" : props.isTablet ? "auto" : "auto"};
  height: ${(props) =>
    props.isMobile ? "auto" : props.isTablet ? "auto" : "auto"};
  font-weight: bold;
  padding:${(props) =>
    props.isMobile ? "10px" : props.isTablet ? "10px" : "10px"};;
  justify-content: ${(props) =>
    props.isMobile ? "left" : props.isTablet ? "left" : "left"};
  align-items: center;
  gap: ${(props) =>
    props.isMobile ? "5px" : props.isTablet ? "10px" : "10px"};
  flex-shrink: 0;
  font-size: ${(props) =>
    props.isMobile ? "12px" : props.isTablet ? "16px" : "16px"};
  color: white;
  border-radius: ${(props) =>
    props.isMobile ? "50px" : props.isTablet ? "20px" : "20px"};
  background: ${(props) =>
    props.isSelected ? "#756dff" : "#e1e0fa"};
    color:${(props) =>
    props.isSelected ? "#ffffff" : "#0b0b0b"};
 border: 2px solid transparent;
;
/* lg */
  /* &:hover {
    box-shadow: 0px 8px 11px -4px rgba(45, 54, 67, 0.1),
      0px 20px 24px -4px rgba(45, 54, 67, 0.1);
  } */
  cursor: pointer;
  transition: border-color 0.3s ease;
  transition: box-shadow 0.3s ease;
  &:hover {
    border: 2px solid #756dff;
  }
`;

const ControlsContainer = styled.div<{ isMobile: boolean; isTablet: boolean }>`
position:${(props) => props.isMobile ? 'fixed' : 'auto'};
bottom:${(props) => (props.isMobile ? '15px' : 'auto')};
display:flex;
flex-direction: ${(props) => props.isMobile ? "row" : props.isTablet ? "column" : "column"};
gap: 5px;
background-color: white;
justify-content: center;
padding:${(props) => props.isMobile ? "5px" : props.isTablet ? "20px" : "20px"};
width:${(props) => props.isMobile ? "95%" : props.isTablet ? "auto" : "auto"};
overflow-x: scroll;
  &::-webkit-scrollbar {
    display: none; /* For Chrome, Safari and Opera */
  };
        //border:1px solid black
`

const CaptionControls = () => {
  const inputVideoData = useAppStore((state: any) => state.inputVideo);
  const editControls = useAppStore((state: any) => state.editControls);
  const setEditControls = useAppStore((state: any) => state.setEditControls);
  const setLoginState = useAppStore((state: any) => state.setLoginState);
  const setInputVideo = useAppStore((state: any) => state.setInputVideo)
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const [downloadurl, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscriptionMessage, setSubscriptionMessage] = useState({})
  const [progress, setProgress] = useState(0);
  const accessToken = getCookie("accessToken");
  const router = useRouter();


  const downloadHandlerfn = async () => {
    console.log('downloading...');
    let outputUrl;
    setEditControls('downloadVideo')
    setLoading(true);
    //  @ts-ignore
    const existingVideo = JSON.parse(localStorage.getItem('inputVideo'));
    const inputVideo = existingVideo ? existingVideo : inputVideoData
    console.log('from localstorage:', inputVideo);

    const formData = new FormData();
    formData.append("video", inputVideo?.file);
    const payload = {
      videourl: inputVideo?.ec2FilePath,
      transcript: inputVideo?.transcript,
      file: formData,
    };
    try {
      console.log(inputVideo.sampleNumber)
      if (inputVideo?.isSampleVideo) {
        console.log(inputVideo.sampleNumber)
        outputUrl = await GetSampleVideoOnDownload(payload, inputVideo.sampleNumber, inputVideo?.template)
      } else {
        setProgress(0)
        console.log(inputVideo)
        outputUrl = await MergeCaptionsToVideo(
          payload,
          inputVideo?.template,
          inputVideo?.captionColor,
        );
      }
    } catch (e: any) {
      console.error(e);
      setIsSubscribed(true);
      setSubscriptionMessage(e)
    } finally {
      setLoading(false);
      localStorage.removeItem("inputVideo");
    }
    //@ts-ignore
    setUrl(outputUrl?.data?.url);
    //@ts-ignore
    console.log(outputUrl?.data?.url)
    setProgress(100);
    const link = document.createElement("a");
    //@ts-ignore
    link.href = outputUrl?.data?.url;
    link.download = "output.mp4";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // router.push(outputUrl.data.url)
  };

  const sendDownloadRequest = async () => {

    if (!accessToken) {
      localStorage.setItem("inputVideo", JSON.stringify(inputVideoData));

      setLoginState({ loginModalVisible: true });
    } else {
      downloadHandlerfn()
    }
  };

  const onClickHandle = (value: string) => {
    setEditControls(value)
  }


  useEffect(() => {

    //  @ts-ignore
    const existingVideo = JSON.parse(localStorage.getItem('inputVideo'));

    if (existingVideo != undefined) {
      console.log('from localstorage:', existingVideo);
      setInputVideo(existingVideo)
      accessToken ? downloadHandlerfn() : setTimeout(downloadHandlerfn, 1000);
    } else {

      //@ts-ignore
      const previousPayload = JSON.parse(localStorage.getItem('previousVideo'))

      setInputVideo(previousPayload)
    }

  }, [])


  return (
    <ControlsContainer
      isMobile={isMobile}
      isTablet={isTablet}
    >
      <CustomButton
      className="gtag_download_video_button"
        isMobile={isMobile}
        isTablet={isTablet}
        isSelected={editControls.selectedControl === 'downloadVideo'}
        // style={{ backgroundColor:'#756dff',color:'#FFFFFF'}}
        onClick={sendDownloadRequest}
      >
        {!isMobile && <IconDownload size={'16px'} />}
        <span >Download {!isMobile && 'Video'}</span>
      </CustomButton>
      <CustomButton
        className="gtag_caption_style_button"
        isMobile={isMobile}
        isTablet={isTablet}
        isSelected={editControls.selectedControl === 'captionStyle'}
        onClick={() => { onClickHandle('captionStyle') }}
      >
        {!isMobile && <IconTypography size={'16px'} />}
        <span >{!isMobile && 'Caption'} Style</span>
      </CustomButton>
      <CustomButton
        className="gtag_edit_transcript_button"

        isMobile={isMobile}
        isTablet={isTablet}
        isSelected={editControls.selectedControl === 'editTranscript'}

        onClick={() => { onClickHandle('editTranscript') }}
      >
        {!isMobile && <IconFileText size={'16px'} />}
        <span >{!isMobile && 'Edit'} Transcript</span>
      </CustomButton>
      <CustomButton
        className="gtag_caption_color_button"

        isMobile={isMobile}
        isTablet={isTablet}
        isSelected={editControls.selectedControl === 'captionColor'}

        onClick={() => { onClickHandle('captionColor') }}
      >
        {!isMobile && <IconColorSwatch size={'16px'} />}
        <span >{!isMobile && 'Caption'} Color</span>
      </CustomButton>

      <LoadingModal
        loading={loading}
        progress={progress}
        setProgress={setProgress}
        burnVideo={true}
      />
      <SubscribeModal message={subscriptionMessage} subscribeAlert={isSubscribed} setSubscribeAlert={setIsSubscribed} />
    </ControlsContainer>
  );
};

export default CaptionControls;
