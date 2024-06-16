import { deleteSubscription,stripeCheckout } from "@/apis/paymentsApis";
import { CONSTS } from "@/constants";
import toast from "react-hot-toast";
import {
  Modal,
  Button,
  Text,
  Loading,
} from "@nextui-org/react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { styled } from "styled-components";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";

const SubscriptionDetailsDiv = styled.div<{ isMobile: boolean, isTablet?: boolean }>`
  display: flex;
  align-items: center;
  width:${(props) => (props.isMobile ? '90vw' : '100%')};
  box-sizing: border-box;
  @media only screen and (max-width: 1024px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;
const SubscriptionText = styled.div<{isMobile:boolean}>`
  display: flex;
  padding: 10px;
  box-sizing: border-box;
  justify-content: flex-end;
  width:${(props) => (props.isMobile ? '100%' : 'max-content')};
  gap: ${(props) => (props.isMobile ? '0px' : '20px')};
  border-radius: 20px;
  border: 1px solid #f9f9f9;
  background: #fff;
  box-shadow: 0px 8px 11px -4px rgba(45, 54, 67, 0.04),
  0px 20px 24px -4px rgba(45, 54, 67, 0.04);
  @media only screen and (max-width: 512px) {
    flex-direction: column;
  }
  `;
const SubscriptionTextRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  box-sizing: border-box;
  width: 'max-content';
  padding: 10px;
  gap: 20px;
`;
const SubscriptionTextCell = styled.div<{ isMobile: boolean, isTablet :boolean}>`
  display: flex;
  padding: 12px 10px 12px 12px;
  font-size:${(props) => (props.isMobile ? '16px' :props.isTablet?'14px': 'auto')};
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  border-radius: 10px;
  background: #f8f8f8;
  color: #737373;
  line-height: 20px;
`;
const BlackText = styled.div`
  /* font-size: 16px; */
  color: #000;
`;


const SubscriptionDetails = ({
  subscriptiondata,
}: {
  subscriptiondata: any;
}) => {
  const [canceling, setCanceling] = useState(false);
  const [visible, setVisible] = React.useState(false);
  
  const handler = () => setVisible(true);

  const router = useRouter();
  const isMobile=useIsMobile();
  const isTablet=useIsTablet();
  const closeHandler = () => {
    setVisible(false);
  };
  const formatTimestamp = (timestamp: any) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString();
  };

  const handleSubscriptionDelete = async () => {
    setCanceling(true);
    await deleteSubscription();

  
    setTimeout(() => {
      setVisible(false);
      if (typeof window !== "undefined") {
        window.location.reload();
      }
    }, 6000);
  };
  const handleClick = async () => {
    try {
      const res = await stripeCheckout({path: "billings"});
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
  return (
    <>
      {subscriptiondata && (
        <div >
          <Text size={20} b>
            Subscription Details
          </Text>
          <SubscriptionDetailsDiv isMobile={isMobile}>
            <SubscriptionText isMobile={isMobile}>
              <SubscriptionTextRow>
                {/* <SubscriptionTextCell isMobile={isMobile}>
                Subscription Started On{" "}
                  <BlackText>
                    {formatTimestamp(subscriptiondata.start_date)}
                  </BlackText>{" "}
                </SubscriptionTextCell> */}
                <SubscriptionTextCell isMobile={isMobile} isTablet={isTablet}>
                  Status <BlackText>{subscriptiondata.status}</BlackText>
                </SubscriptionTextCell>
                <SubscriptionTextCell isTablet={isTablet} isMobile={isMobile}>
                  Start date{" "}
                  <BlackText>
                    {formatTimestamp(subscriptiondata.current_period_start)}
                  </BlackText>
                </SubscriptionTextCell>

              </SubscriptionTextRow>
              <SubscriptionTextRow style={{flexDirection:isMobile?'column-reverse':'column'}}>
                <SubscriptionTextCell isTablet={isTablet} isMobile={isMobile}>
                  Amount{" "}
                  <BlackText>${subscriptiondata.plan.amount / 100}/{subscriptiondata.plan.interval}</BlackText>
                </SubscriptionTextCell>
                <SubscriptionTextCell isTablet={isTablet} isMobile={isMobile}>
                  End date{" "}
                  <BlackText>
                    {formatTimestamp(subscriptiondata.current_period_end)}
                  </BlackText>
                </SubscriptionTextCell>
                {/* <SubscriptionTextCell isMobile={isMobile}>
                  Interval{" "}
                  <BlackText>{subscriptiondata.plan.interval}ly</BlackText>
                </SubscriptionTextCell> */}
              </SubscriptionTextRow>
            </SubscriptionText>

     
          </SubscriptionDetailsDiv>
        </div>
      )}
    </>
  );
};

export default SubscriptionDetails;
