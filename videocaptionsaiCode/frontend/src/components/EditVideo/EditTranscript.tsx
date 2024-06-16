import React, { useState, useEffect } from 'react'
import { Button, Input } from "@nextui-org/react";
import useAppStore from '@/store';
import { useIsMobile, useIsTablet } from '@/hooks/useMediaQuery';
import styled from 'styled-components';


const TemplatesDiv = styled.div<{ isMobile?: boolean, isTablet?: boolean }>`
  width:${(props) => (props.isMobile ? '100%' : props.isTablet ? '100%' : '100%')};
  height:450px;
  /* border:1px solid black; */
  display: flex;
  flex-direction: column;
  padding-left: 0px;
  margin:auto;
  overflow-y: scroll;
              padding-bottom: 20px;

  &::-webkit-scrollbar {
    display: none; /* For Chrome, Safari and Opera */
  }
  background: transparent;

  

`;
const TemplateContainer = styled.div`
            margin: auto;
            box-sizing: border-box;
            width:100%;
            height:85%;
            display: flex;
            flex-direction: column;
            padding:10px;
            /* border:1px solid black; */

`




const EditTranscript = () => {
    const editControls = useAppStore((state: any) => state.editControls);
    const setEditControls = useAppStore((state: any) => state.setEditControls);
    const inputVideo = useAppStore(({ inputVideo }: any) => inputVideo);
    const setInputVideo = useAppStore((state: any) => state.setInputVideo);
    const isMobile = useIsMobile();
    const isTablet = useIsTablet();

    //{ number: 2, startTime: '00:00:04,370', endTime: '00:00:05,902', text: 'We never tried to' },

    const onTranscriptEditHandler = (e: any) => {
        const { name, value } = e.target;
        const updatedArray = inputVideo.transcript.map((item: any) =>
            item.startTime === name ? { ...item, text: value } : item
        ); const payload = {
            ...inputVideo,
            transcript: updatedArray,

        }
        setInputVideo(payload)
        localStorage.setItem("previousVideo",JSON.stringify(payload))
        console.log(value)
    }

    const convertTimeToSeconds = (timeString: string) => {
        // Split the time string into hours, minutes, seconds, and milliseconds
        let [hours, minutes, secondsWithMillis] = timeString.split(':');

        // Split seconds and milliseconds
        let [seconds, milliseconds] = secondsWithMillis.split(',');

        // Calculate total seconds
        let totalSeconds = parseInt(hours) * 3600 + parseInt(minutes) * 60 + parseInt(seconds) + parseFloat(`0.${milliseconds}`);

        return totalSeconds.toFixed(2); // Round to two decimal places
    }

    const getLabel = (startTime: string, endTime:string) => {
        const text = (
            <span style={{ color: '#737373',fontSize:'12px' }} >
                {`${convertTimeToSeconds(startTime)}s - ${convertTimeToSeconds(endTime)}s`}
            </span>
        );
        return text as any
            
    }

    return (

        <TemplateContainer>
            <h3 style={{ margin: 'auto', color: '#737373', fontSize: isMobile ? '14px' : 'auto', position: 'relative', marginTop: isMobile ? 'auto' : '-30px', paddingTop: '0px', textAlign: 'center', paddingBottom: isMobile ? '10px' : "20px" }}>
                Edit Transcript
            </h3>
            <TemplatesDiv isMobile={isMobile} isTablet={isTablet}>
                {
                    inputVideo?.transcript?.map(({ number, startTime, endTime, text }:
                        { number: number, startTime: string, endTime: string, text: string },
                        index: any) => {
                        return <Input key={index}
                            css={{ width: isMobile ? '100%' : '80%', margin: 'auto',mb:'10px',pt:'0px' }}
                            value={text}
                            name={startTime}
                            label={getLabel(startTime,endTime)}
                            onChange={onTranscriptEditHandler} />

                    })
                }


            </TemplatesDiv>
            {!isMobile && <Button style={{ background: '#756dff' }} onPress={() => { setEditControls('') }} className='gtag_edit_transcript_done'>Done</Button>
            }
        </TemplateContainer>

    );
};

export default EditTranscript;