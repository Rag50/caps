import { activeSubscription, stripeCheckout, stripeValidate } from '@/apis/paymentsApis';
import { useIsMobile } from '@/hooks/useMediaQuery';
import React, { useEffect, useState } from 'react';
import ReactSlider from 'react-slider';
import styled from 'styled-components';
import toast, { Toaster } from "react-hot-toast";
import SusbscribeModal from '../SubscribeModal/SubscribeModal';
import { CONSTS } from '@/constants';
import CancelSubscriptionModal from './CancelSubscriptionModal';
import UpdateSubModal from './UpdateSubModal';
import { Loading } from '@nextui-org/react';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import Routes from '../../../routes';





const Slider = styled.div<{ isMobile?: boolean }>`
    .horizontal-slider{
        height: 20px;
        border-radius: 10px;
    };
    .example-mark{
        background-color: #d6d6e7;
        height: 15px;
        width: 15px;
        margin: auto;
        border-radius: 50%;
        
    };
    .example-thumb{
        background-color:#ddd;
        height: 20px;
        width: 20px;
        border-radius: 50%;
        border:none;
    };
    .example-track{
        background-color: #ddd;
        height: 20px;
        border-radius: 10px;

    };

    .example-thumb {
  cursor: pointer;
  position: absolute;
  z-index: 100;
  background-color:rgb(255, 255, 255);
  border: 8px solid #FFC043;
  top:-.7px;
  border-radius: 100%;
  display: block;
  font-size: 0.9em;

    }
    .example-thumb.active {
  background-color: grey;
    }
    .example-track {
  position: relative;
  background: #5353ee;
    }
    .example-track.example-track-0 {
  background: #FFC043;
  top:-1.1px;
  height: 22px;
    }

    .horizontal-slider .example-thumb {
  width: 5px;
  height: 5px;
  outline: none;
  line-height:48px;
  color:#646161;
  margin:auto;
    };
    .example-mark {
  width: 5px;
  height: 5px;
  border: none;
  background-color: rgb(255, 255, 255);
  cursor: pointer;
  border-radius: 50%;
  vertical-align: middle;
  margin: 0px calc(8px);
  bottom: calc(50% - 3px);
    };

    .steps-container {
  display: flex;
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
    }

    .steps-item {
  padding-left: 10px;
  min-height: 20px;
  font-size: 12px;
    }
`

const PricingBox = styled.div<{ isMobile?: boolean }>`
    height: 250px;
    width:${(props) => (props.isMobile ? '85%' : '300px')};
    border-radius:20px;
    padding:20px;
    display: flex;
    flex-direction: column;
    background-color: #3535c6;
`




const PriceSlider = () => {
    const isMobile = useIsMobile();
    const [message, setMessage] = useState({})
    const [isOpen, setIsOpen] = useState(false)
    const [isCancelSub, setIsCancelSub] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isUpdateSucess, setUpdateSuccess] = useState(false)
    const [sliderValue, setSliderValue] = useState<any>(1);
    const pricing = CONSTS.PRICING;
    const [currentsub, setCurrentSub] = useState(0)
    const searchParams = useSearchParams();
    const [ready, isReady] = useState(false);
    const router=useRouter();
    const handleSliderChange = (value: any) => {
        setSliderValue(value);
    };

    const onSubscribeHandler = async () => {

        setIsLoading(true);
        try {
            const res = await stripeCheckout({ path: 'pricing', price: pricing?.pricing[sliderValue] })
            if (currentsub === 0) {
                //@ts-ignore
                if(res.url){
                    
                    //@ts-ignore
                    window.location.href = res.url;
                }else{
                    window.location.reload();
                // router.push(Routes.billings.path)
                }
            } else {
                const status = res.data.status;
                setUpdateSuccess(status);
                setIsLoading(false);
            }
        } catch (error: any) {
            setIsOpen(true);
            setMessage(error);
            toast("Payment Failed", {
                position: "top-right",
                style: {
                    width: "150px",
                    borderRadius: "16px",
                    fontSize: "16px",
                    color: "#B1000F",
                    backgroundColor: "#FFD4D8",
                },
            });
            console.error("Payment false:", error);
        }
    }

    const getCurrnetSub = async () => {
        let res = await activeSubscription();
        setSliderValue(pricing?.sliderPos[res?.data?.plan?.amount/100])
        console.log()
        if (!res.data?.cancel_at_period_end) {

            setCurrentSub(res.data.plan.amount / 100)
            console.log(res.data.plan.amount / 100)
        } else {
            console.log('subscription cancelled')
        }
    }

    const onCancelSubscripton = () => {
        setIsCancelSub(true);
    }

    

    useEffect(() => {
        getCurrnetSub();
        isReady(true);

    }, [])


    useEffect(() => {
        if (
            (searchParams.get("canceled") || searchParams.get("success")) &&
            ready
        ) {
            (async () => {
                try {
                    const success = searchParams.get("success");
                    const canceled = searchParams.get("canceled");
                    const session_id = searchParams.get("session_id");
                    console.log(
                        "success:" + success,
                        "canceled" + canceled,
                        "session_id:" + session_id
                    );
                    const res = await stripeValidate({ success, canceled, session_id });
                    toast("Payment Success", {
                        position: "top-right",
                        className:'gtag_payment_success',
                        style: {
                            width: "200px",
                            borderRadius: "16px",
                            fontSize: "16px",
                            color: "#016A1C",
                            backgroundColor: "#E1FCDE",
                        },
                    });
                } catch (error) {

                    toast("Payment Failed", {
                        position: "top-right",
                        className: 'gtag_payment_failed',

                        style: {
                            width: "15vw",
                            borderRadius: "16px",
                            fontSize: "16px",
                            color: "#B1000F",
                            backgroundColor: "#FFD4D8",
                        },
                    }
                    );
                    console.error(error);
                }
                finally {
                    //removing params
                    window.history.replaceState({}, document.title, window.location.pathname);
                }
            })();
        }
    }, [ready]);



    return (
        <PricingBox isMobile={isMobile}>
            <div style={{
                color: 'white',
                background: '#e7e5e5',
                fontSize: '12px',
                width: 'fit-content',
                padding: '2px 10px',
                borderRadius: '20px',
            }}><span style={{
                background: 'linear-gradient(45deg, #c289fc, #ef3893)',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                display: 'inline-block',
            }}>
                    Monthly
                </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'left', alignItems: 'end', color: 'white' }}>
                <span style={{ fontSize: '40px', fontWeight: 'bold', padding: '0px' }}> ${pricing?.pricing[sliderValue]}</span>
                <h2 style={{ margin: '0px', }}>  /month</h2>
            </div>
            <div style={{ color: '#e7e5e5', fontSize: '14px' }}>
                {`${pricing.noOfvideos[sliderValue]} videos - ${Number(pricing.noOfvideos[sliderValue]) === 20 ? '60' : '90'}secs each`}
            </div>
            <span style={{ color: '#e7e5e5', fontSize: '10px' }}>Credits expire monthly</span>
            <Slider style={{ width: '100%', margin: 'auto' }}>
                <ReactSlider
                    className="horizontal-slider"
                    marks
                    markClassName="example-mark"
                    min={0}
                    max={2}
                    step={1}
                    defaultValue={sliderValue}
                    value={sliderValue}
                    thumbClassName="example-thumb"
                    thumbActiveClassName="example-thumb-active"
                    withTracks={true}
                    onChange={handleSliderChange}
                    trackClassName="example-track"
                    renderThumb={(props: any, state: any) => <div className={`gtag_pricing_slider_thumb_${sliderValue}`} {...props}></div>}
                />
                <div className="steps-container">
                    {pricing.noOfvideos.map((step, index) => {
                        let color = sliderValue === index ? "#FFC043" : "#bcbcbc";
                        let size = sliderValue === index ? "14px" : "12px";
                        return (
                            <div className="steps-item">
                                <p
                                    style={{
                                        margin: 0,
                                        color: color,
                                        fontSize: size,
                                    }}
                                >
                                    {step + ' videos'}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </Slider>
            <button
                className={`gtag_pricing_button_${currentsub === 0 ? `subscribe_now` :
                    currentsub === Number(pricing.pricing[sliderValue]) ? 'cancel_subscription' :
                        currentsub > Number(pricing.pricing[sliderValue]) ? 'downgrade_subscription' : 'upgrade_subscription'}_${currentsub}`}
                style={{
                    borderRadius: '10px', padding: '10px',
                    borderColor: currentsub === Number(pricing.pricing[sliderValue])
                    ? '#abacac' : 'white',
                    border: currentsub === Number(pricing.pricing[sliderValue]) ?'1px solid #5454d0':'auto',
                    background: currentsub === Number(pricing.pricing[sliderValue])
                        ? '#3535c6' :
                        '#3535c6',
                    color: currentsub === Number(pricing.pricing[sliderValue])
                        ? '#9494ca' : 'white', fontSize: '18px',
                }}
                onClick={currentsub === Number(pricing.pricing[sliderValue]) ? onCancelSubscripton : onSubscribeHandler}
            >
                {isLoading ? <Loading type="spinner" color={'white'} /> : currentsub === 0 ? `Subscribe now` :
                    currentsub === Number(pricing.pricing[sliderValue]) ? 'Cancel Subscription' :
                        currentsub > Number(pricing.pricing[sliderValue]) ? 'Downgrade Subscription' : 'Upgrade Subscription'
                }
            </button>
            <Toaster  />
            <SusbscribeModal message={message} subscribeAlert={isOpen} setSubscribeAlert={setIsOpen} />
            <CancelSubscriptionModal visible={isCancelSub} setVisible={setIsCancelSub} />
            <UpdateSubModal visible={isUpdateSucess} setVisible={setUpdateSuccess} />
        </PricingBox>
    );
};

export default PriceSlider;