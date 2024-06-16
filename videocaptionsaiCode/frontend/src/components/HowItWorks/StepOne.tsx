import React from 'react';
import { StepCounter, StepDescription, StepMainDiv, StepTitle } from './CommonElements';

const StepOne = () => {
    //TODO: need to change the contents
    return (
        <StepMainDiv>
            <StepCounter>1</StepCounter>
            <StepTitle>Upload Your Video (Max 90 seconds): </StepTitle>
            <StepDescription> Quickly enhance your content by uploading a video, limited to 90 seconds. Our platform ensures efficiency without compromising quality.</StepDescription>
        </StepMainDiv>
    );
};

export default StepOne;