import { useIsMobile, useIsTablet } from '@/hooks/useMediaQuery';
import useAppStore from '@/store';
import { Text } from '@nextui-org/react';
import React, { useRef, useState } from 'react';
import styled from 'styled-components';



const TemplatesDiv = styled.div<{ isMobile?: boolean, isTablet?: boolean }>`
  max-width: 200%;
  width:${(props) => (props.isMobile ? '120%' : props.isTablet ? '100%' : '100%')};
  /* border:1px solid black; */
  display: flex;
  flex-wrap: ${(props) => (props.isMobile ? 'wrap' : props.isTablet ? 'wrap' : 'wrap')};
  justify-content: ${(props) => (props.isMobile ? 'left' : props.isTablet ? 'left' : 'left')};
  padding-left: ${(props) => (props.isMobile ? '15px' : props.isTablet ? '10px' : '10px')};
  margin:auto;
  background: transparent;
  
  
  
  `;
const TemplateContainer = styled.div`
margin: auto;
padding-bottom:20px;
width: 100%;
overflow-x: scroll;
&::-webkit-scrollbar {
  display: none; /* For Chrome, Safari and Opera */
}
`

const SampleVidImage = styled.img<{ isSelected?: boolean, isMobile?: boolean }>`
    height: 50px;
    width: 150px;
    object-fit: fill;
    margin:5px;
    cursor:pointer;
    border: 3px solid transparent;
    border-color:${(props) => (props.isSelected ? '#756dff' : 'transparent')};
    transition: border-color 0.3s ease;
    border-radius: 10px;
    background: #ffffff;

     @media (max-width: 600px) {
        height: 30px;
        width: 80px;
        box-shadow: none;
        margin-bottom: 0px;
        
    }  

`

const CaptionTemplates = () => {
    const templateVideos = useAppStore((state: any) => state.templateVideos);
    const setInputVideo = useAppStore((state: any) => state.setInputVideo);
    const inputVideo = useAppStore(({ inputVideo }: any) => inputVideo);
    const isMobile = useIsMobile();
    const isTablet = useIsTablet();

    const onVideoSelectHanlder = (temp: number) => {
        const payload = {
            ...inputVideo,
            template: temp,
        }
        
        setInputVideo(payload);
        localStorage.setItem("previousVideo",JSON.stringify(payload))
    }

    return (<>
        <h3 style={{ margin: 'auto', color: '#737373', fontSize: isMobile ? '14px' : 'auto', position: 'relative', marginTop: isMobile ? 'auto' : '-30px', paddingTop: '0px', textAlign: 'center', paddingBottom: isMobile ? '10px' : "20px" }}>
            Select caption style</h3>
        <TemplateContainer>
            <TemplatesDiv isMobile={isMobile} isTablet={isTablet}>
                {
                    templateVideos?.map(({ poster, temp }: { poster: string, temp: number, }, index: any) => {

                        return <SampleVidImage
                            src={poster}
                            key={index}
                            className={`gtag_caption_template_${temp}`}
                            isSelected={inputVideo?.template === temp}
                            onClick={() => onVideoSelectHanlder(temp)}
                            isMobile={isMobile}
                        />
                    })}


            </TemplatesDiv>
        </TemplateContainer>
    </>
    );
};

export default CaptionTemplates;

