

import { useIsMobile, useIsTablet } from '@/hooks/useMediaQuery';
import useAppStore from '@/store';
import { Text } from '@nextui-org/react';
import React, { useRef, useState } from 'react';
import styled from 'styled-components';



const TemplatesDiv = styled.div<{ isMobile?: boolean, isTablet?: boolean }>`
  width:${(props) => (props.isMobile ? '200%' : props.isTablet ? '100%' : '100%')};
  //border:1px solid black;
  display: flex;
  flex-wrap: ${(props) => (props.isMobile ? 'wrap' : props.isTablet ? 'wrap' : 'wrap')};
  justify-content: ${(props) => (props.isMobile ? 'left' : props.isTablet ? 'left' : 'left')};
  padding-left: ${(props) => (props.isMobile ? '25px' : props.isTablet ? '10px' : '10px')};
  margin:auto;
  background: transparent;
  
  
  
  `;
const TemplateContainer = styled.div`
margin: auto;
padding-bottom:10px;
width: 100%;
overflow-x: scroll;
&::-webkit-scrollbar {
  display: none; /* For Chrome, Safari and Opera */
};

`

const ColorTemplate = styled.div<{ isSelected?: boolean, isMobile?: boolean }>`
    height: 50px;
    width: 50px;
    min-width: 40px;
    margin:5px;
    cursor:pointer;
    border: 3px solid transparent;
    border-color:${(props) => (props.isSelected ? '#756dff' : '#f5f4f4')};
      transition: border-color 0.3s ease;
border-radius: 10px;
background: #ffffff;

     @media (max-width: 600px) {
        height: 40px;
        width: 40px;
        margin-bottom: 0px;
        box-shadow: none;
        
    }  

`

const CaptionColors = () => {
    const captionColors = useAppStore((state: any) => state.captionColors);
    const setInputVideo = useAppStore((state: any) => state.setInputVideo);
    const inputVideo = useAppStore(({ inputVideo }: any) => inputVideo);
    const isMobile = useIsMobile();
    const isTablet = useIsTablet();

    const onVideoSelectHanlder = (color: string) => {
        const payload = {
            ...inputVideo,
            captionColor: color,
        }
        setInputVideo(payload);
        localStorage.setItem("previousVideo",JSON.stringify(payload))
    }

    return (<>
            <h3 style={{
                margin: 'auto', color: '#737373',
                fontSize: isMobile ? '14px' : 'auto',
                position: 'relative', marginTop: isMobile ? 'auto' : '-30px',
                paddingTop: '0px', textAlign: 'center', paddingBottom: isMobile ? '10px' : "20px"
            }}>
                Select caption color</h3>
                <TemplateContainer>
            <TemplatesDiv isMobile={isMobile} isTablet={isTablet}>
                <ColorTemplate style={{
                    backgroundImage: `url('/assets/colorpick.png')`,
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                }}>
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            position: 'absolute',
                            width: '40px', height: '40px',
                            borderRadius: '10px',
                            background:'transparent'
                        }}>
                        </div>
                        <input
                            type="color"
                            name="hexBackgroundColor"
                            onChange={(e: any) => {
                                const { value } = e.target
                                onVideoSelectHanlder(value)
                            }}
                            value={inputVideo.captionColor}
                            //   rounded
                            style={{
                                opacity: 0,
                                padding: "0px",
                                border: 'none',
                                borderRadius: '10px',
                                cursor: "pointer",
                                width: "40px",
                                height: "40px",
                            }}
                            />
                    </div>
                </ColorTemplate>
                {
                    captionColors.map(({ color }: { color: string, }, index: any) => {
                        
                        return <ColorTemplate
                        style={{ backgroundColor: color }}
                        key={index}
                        className={`gtag_caption_color_${index}_${color}`}
                        isSelected={inputVideo?.captionColor === color}
                        onClick={() => onVideoSelectHanlder(color)}
                        isMobile={isMobile}
                        />
                    })}


            </TemplatesDiv>
        </TemplateContainer>
                    </>
    );
};

export default CaptionColors;