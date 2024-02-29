import React, { useEffect, useState } from 'react';
// import CaptionTemplates from './CaptionTemplates';
import VideoPreview from './VideoPreview';
import CaptionControls from './CaptionControls';
import { useIsMobile, useIsTablet } from '../../hooks/useMediaQuery';
import ProcessingModal from '../HomePageSteps/ProcessingModal';
import { GenerateCaptionsFromVideoInput } from '../../apis/processApis';
import useAppStore from '../../store';
import LoadingModal from '../LoadingModal/LoadingModal';
// import CaptionColors from './CaptionColors';
// import EditTranscript from './EditTranscript';
import CaptionControlView from './CaptionControlView';

const EditVideo = () => {
    const setInputVideo = useAppStore((state: any) => state.setInputVideo)
    const inputVideo = useAppStore(({ inputVideo }: any) => inputVideo);
    const editControls = useAppStore((state: any) => state.editControls);
    const isMoblie = useIsMobile();
    const isTablet = useIsTablet();
    const [progress, setProgress] = useState(0);
    const [loading, setLoading] = useState(false);
    const getTranscript = async () => {

        try {
            setLoading(true);
            let transcript = await GenerateCaptionsFromVideoInput(inputVideo?.file,"en")
            let payload = {
                ...inputVideo,
                url: transcript?.data?.videoUrl,
                transcript: transcript?.data?.transcript,
                ec2FilePath:transcript?.data?.fileUrl,
            }
            localStorage.setItem("previousVideo",JSON.stringify(payload))
            setInputVideo(payload)
            setProgress(100)
        } catch (e) {
            console.log(e)
            setProgress(100)
            setLoading(false)
        } finally {
            setLoading(false);
        }

    }

    useEffect(() => {
        if (inputVideo?.file&&!inputVideo?.transcript.length) {
            getTranscript();
        }
            // eslint-disable-next-line
    }, [inputVideo?.file])

    // useEffect(() => {

    //     if(!inputVideo.isSampleVideo)
    //    { 
     
    //     const previousPayload = localStorage.getItem('previousVideo');
    //     if(previousPayload)
    //     {//@ts-ignore
    //     const parsedPayload=JSON.parse(previousPayload)
    
    //     const payload = {
    //         ...inputVideo,
    //         url:parsedPayload?.url,
    //         template:parsedPayload?.template,
    //         ec2FilePath:parsedPayload?.ec2FilePath,
    //         transcript: parsedPayload?.transcript,
    //         captionColor: parsedPayload?.captionColor,
    //     }
        
    //     setInputVideo(payload)
    // }
    //    }
    // }, [])

    return (
        <div style={{
            // border:'1px solid black',
            margin: 'auto',

            width: '100%',
        }}>
            <div style={{
                display: 'flex',
                marginTop:'20px',
                position:'relative',
                //  border:'1px solid black',
                flexDirection: isMoblie ? 'column' : 'row',
                justifyContent: 'center', alignItems: 'center',
                gap: isMoblie ? '10px' : '50px'
            }}>
                <VideoPreview />
                {editControls?.selectedControl!==(''||'downloadVideo') ? <CaptionControlView /> : <CaptionControls />
}

            </div>
            <LoadingModal
                loading={loading}
                progress={progress}
                setProgress={setProgress}
                burnVideo={false}
            />
            <ProcessingModal />
        </div>
    );
};

export default EditVideo;