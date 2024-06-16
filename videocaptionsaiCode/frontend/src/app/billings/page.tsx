"use client";
import {
  activeSubscription,
  getAllTransactions,
  getPreviousSubscription,
  stripeCheckout,
  stripeValidate,
} from "@/apis/paymentsApis";
import BillingsTable from "../../components/BillingsTable/BillingsTable";
import Header from "@/components/Header/Header";
import { Button, Text, Loading, Container } from "@nextui-org/react";
import React, { useEffect, useState } from "react";
import { styled } from "styled-components";
import toast, { Toaster } from "react-hot-toast";
import { useSearchParams, useRouter } from "next/navigation";
import GreenTick from "@/icons/GreenTick";
import SubscriptionDetails from "@/components/SubscriptionDetails/SubscriptionDetails";
import Footer from "@/components/Footer/Footer";
import LoadingScreen from "@/components/EmptyStates/LoadingScreen";
import PriceSlider from "@/components/PriceSlider/PriceSlider";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import { CONSTS } from "@/constants";

const MainDiv = styled.div`
  /* margin-left: 90px; */
  
  @media only screen and (max-width: 768px) {
   margin:10px;
  }
`;

const BillingsTablediv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 62px;
  margin-top: 40px;
`;

const SubscriptionStatus = styled.div`
  
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffe8e8;
  height: 64px;
  gap: 10px;
padding: 0px 10px;
box-sizing: border-box;
`;
const SubscriptionStatusText = styled.div<{ isMobile: boolean }>`
  margin: 0;
  color: #f15555;
  font-size:${(props) => (props.isMobile ? '12px' : 'auto')};
  font-weight: 400;
  line-height: 20px;
`;

const BlackText = styled.div`
  color: #000;
`;
const page = () => {
  const [ready, isReady] = useState(false);
  const [loading, setloading] = useState(true);
  const [transactionLoading, setTransactionloading] = useState(true);
  const [subscriptionStatus, setSubscriptionStatus] = useState(null);
  const [subscriptiondata, setSubscriptiondata] = useState<any>(null);
  const [firstSubscription, setFirstSubscription] = useState(false);
  const [transactions, setTransactions] = useState(null);
  const searchParams = useSearchParams();
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  useEffect(() => {
    (async () => {
      try {
        const response = await activeSubscription();
        setSubscriptiondata(response?.data);
        if (response?.data?.status) {
          setSubscriptionStatus(response?.data?.status);
        }
        setloading(false);
      } catch (error: any) {
        if (!error.status) {
          try {
            const response = await getPreviousSubscription();
          } catch (error: any) {
            if (!error?.status) {
              console.log("handle error state");
              setFirstSubscription(true);
              // window.location.replace('/pricing')
            }
          }
        }
        console.error(error);
        setloading(false);
      }
    })();

    (async () => {
      try {
        const response = await getAllTransactions();
        setTransactions(response?.data);
      } catch (error) {
        console.error(error);
      } finally {
        setTransactionloading(false);
      }
    })();
  }, []);

  // useEffect(() => {
  //   if (
  //     (searchParams.get("canceled") || searchParams.get("success")) &&
  //     ready
  //   ) {
  //     (async () => {
  //       try {
  //         const success = searchParams.get("success");
  //         const canceled = searchParams.get("canceled");
  //         const session_id = searchParams.get("session_id");
  //         console.log(
  //           "success:" + success,
  //           "canceled" + canceled,
  //           "session_id:" + session_id
  //         );
  //         const res = await stripeValidate({ success, canceled, session_id });
  //         toast("Payment Success", {
  //           position: "top-right",
  //           style: {
  //             width: "200px",
  //             borderRadius: "16px",
  //             fontSize: "16px",
  //             color: "#016A1C",
  //             backgroundColor: "#E1FCDE",
  //           },
  //         });
  //       } catch (error) {

  //         toast("Payment Failed", {
  //           position: "top-right",
  //           style: {
  //             width: "15vw",
  //             borderRadius: "16px",
  //             fontSize: "16px",
  //             color: "#B1000F",
  //             backgroundColor: "#FFD4D8",
  //           },
  //         }
  //         );
  //         console.error(error);
  //       }
  //       finally {
  //         //removing params
  //         window.history.replaceState({}, document.title, window.location.pathname);
  //       }
  //     })();
  //   }
  // }, [ready]);

  useEffect(() => {
    isReady(true);
  }, []);
  const handleClick = async () => {
    try {
      const res = await stripeCheckout({ path: "billings" });
      //@ts-ignore
      window.location.href = res.url;
    } catch (error) {
      toast("Payment Failed", {
        position: "top-right",
        style: {
          width: "15vw",
          borderRadius: "16px",
          fontSize: "16px",
          color: "#B1000F",
          backgroundColor: "#FFD4D8",
        },
      });
      console.error("Payment false:", error);
    }
  };
  const formatTimestamp = (timestamp: any) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString();
  };

  return (
    <>
      {ready && !loading ? (
        <>
          {!subscriptionStatus && !firstSubscription && !loading && (
            <>
              <SubscriptionStatus>
                <SubscriptionStatusText isMobile={isMobile}>
                  Your Subscription has ended Renew Subscription today
                </SubscriptionStatusText>
                <SubscriptionStatusText
                  isMobile={isMobile}
                  onClick={handleClick}
                  style={{
                    color: "#000",
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  {" "}
                  Renew Subscription
                </SubscriptionStatusText>
              </SubscriptionStatus>
            </>
          )}

          {subscriptiondata?.cancel_at_period_end && !loading && subscriptionStatus && (
            <>
              <SubscriptionStatus style={{ background: "#fef0d3" }}>
                <SubscriptionStatusText isMobile={isMobile} style={{ color: "#FA0", display: 'flex' }}>
                  Subscription will be cancelled on&nbsp;
                  <BlackText>

                    {formatTimestamp(subscriptiondata.current_period_end)}
                  </BlackText>
                </SubscriptionStatusText>
              </SubscriptionStatus>
            </>
          )}
          <MainDiv>
            {firstSubscription && (
              <>
                <div>
                  <Text h1 css={{
                    textAlign: 'center', gap: '10px', fontSize: isMobile ? '20px' : '40px', marginTop: "20px",
                  }}>Boost your video views today with <span style={{ textDecoration: 'underline', color: CONSTS.BRAND_COLORS.PRIMARY }}>stunning captions</span></Text>
                  <Text css={{ textAlign: 'center', fontWeight: '$light', fontSize: isMobile ? '12px' : '24px', color: '$gray700' }}>No hidden fees. Cancel anytime.</Text>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', margin: 'auto', marginTop: isMobile ? '40px' : '60px' }}>

                    <PriceSlider />

                  </div>
                </div>
              </>
            )}



            {!firstSubscription && (
              <>
                <BillingsTablediv>
                  <div style={{
                    display: 'flex',
                    flexDirection: isMobile ? "column-reverse" : "row",
                    justifyContent: 'center', alignItems: 'start', gap: isMobile ? '50px' : isTablet ? '10px' : '50px'
                  }}>

                    <SubscriptionDetails subscriptiondata={subscriptiondata} />
                    <PriceSlider />
                  </div>

                  <BillingsTable
                    transactions={transactions}
                    loading={transactionLoading}
                  />
                </BillingsTablediv>
              </>
            )}
          </MainDiv>

          <Toaster />
        </>
      ) : (
        <LoadingScreen />
      )}
    </>
  );
};

export default page;
