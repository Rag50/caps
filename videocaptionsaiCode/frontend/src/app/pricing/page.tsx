'use client'
import PriceSlider from '@/components/PriceSlider/PriceSlider';
import { CONSTS } from '@/constants';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { Text } from '@nextui-org/react';
import React from 'react';




const page = () => {
    const isMobile = useIsMobile();

    const priceData = [
        {
            title: 'Basic', border: 'gray', amount: '$10', description: 'Ideal if your are just starting in content creation',
            features: ['Credits: 20 videos/month', 'Upload: 200MB/video', 'Download speed: Normal', 'Video length: 90s max',]
        },
        {
            title: 'Pro', border: CONSTS.BRAND_COLORS.PRIMARY, amount: '$30', description: 'Skyrocket your audience and increase retention',
            features: ['Credits: Unlimited videos', 'Upload: 400MB/video', 'Download speed: Fast',
                'Video length: 180s max', 'AI-Powered auto description with hashtags']
        },
    ]

    return (
        <div>
            <Text h1 css={{
                textAlign: 'center', gap: '10px', fontSize: isMobile ? '20px' : '40px',marginTop:"20px",
            }}>Boost your video views today with <span style={{ textDecoration: 'underline', color: CONSTS.BRAND_COLORS.PRIMARY }}>stunning captions</span></Text>
            <Text css={{ textAlign: 'center', fontWeight: '$light', fontSize: isMobile ? '12px' : '24px', color: '$gray700' }}>No hidden fees. Cancel anytime.</Text>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', margin: 'auto', marginTop: isMobile ? '40px' : '60px' }}>


                <PriceSlider />

                {/* {
           priceData.map((data,index)=>{
               return <PriceCard key={index}  pricing={data} />
            })
        } */}
            </div>
        </div>
    );
};

export default page;