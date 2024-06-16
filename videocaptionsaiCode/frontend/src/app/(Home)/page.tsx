"use client";
import React, { useEffect } from "react";
import {  styled } from "styled-components";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import DefaultVideo from "@/components/HomePageSteps/DefaultVideo";
import CTASection from "@/components/HomePageSteps/CTASection";



const Main = styled.div<{ isMobile: boolean, isTablet: boolean }>`
background:#fefcfe;
margin:auto;
display: flex;
flex-direction: ${(props)=>(props.isMobile||props.isTablet?'column':'row')};
justify-content: ${(props) => (props.isMobile || props.isTablet ? 'center' : 'space-evenly')};
align-items:  ${(props) => (props.isMobile || props.isTablet ? 'center' : 'end')};
  width: ${(props) => (props.isMobile ? "100%" : props.isTablet ? "90%" : "100%")};
  /* border:1px solid black; */
`;



const Page = () => {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
   
  useEffect(() => {
    console.log(process.env)
    console.log(process.env)
  }, [])
  
  return (
      <Main isMobile={isMobile} isTablet={isTablet} >
        <DefaultVideo />
        <CTASection />
      
      </Main>
  );
};

export default Page;
