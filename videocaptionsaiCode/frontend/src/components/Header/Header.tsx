"use client";
import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Text, Dropdown, Grid, User, Button } from "@nextui-org/react";
import { getSession, signIn, signOut } from "next-auth/react";
import { useSession } from "next-auth/react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { createAccessToken } from "@/apis/userApis";
import { deleteCookie, getCookie, setCookie } from "@/utils/cookieUtil";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import Routes from "../../../routes";
import LoginModal from "../LoginModal/LoginModal";
import { CONSTS } from "@/constants";
import { IconMenu2 } from "@tabler/icons";
import Link from "next/link";
import useAppStore from "@/store";
import UsageBar from "../UsageBar/UsageBar";
import { stripeValidate } from "@/apis/paymentsApis";
import toast, { Toaster } from "react-hot-toast";

const HeaderDiv = styled.div<{ isMobile: boolean; isTablet: boolean }>`
  height: 62px;
  flex-shrink: 0;
  border-bottom: 1px solid var(--correct-stroke, #eeeeef);
  background: rgba(255, 255, 255, 0.4);
  display: flex;
  justify-content: space-between;
  margin-left: 10px;
  padding: ${(props) =>
    props.isMobile ? "5px 5px" : props.isTablet ? "5px 25px" : "5px 50px"};
`;
const LogoDiv = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
`;

const SigninButton = styled.button`
  display: inline-flex;
  padding: 6px 14px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 10px;
  border: 1px solid ${CONSTS.BRAND_COLORS.PRIMARY};
  color: ${CONSTS.BRAND_COLORS.PRIMARY};
  background: ${CONSTS.BRAND_COLORS.WHITE};
  font-size: 16px;

  font-weight: 500;
  line-height: normal;
  cursor: pointer;
`;

const Wrapper = styled(Grid)`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 9px;
  border: 0.6px solid var(--bobo, #cdd5e1);
  border-radius: 50px;
  padding: 2px;
`;
const dropDownStyle = {
  color: "#475467",
  "&:hover": {
    background: "#ffffff",
  },
};
const CustomUserDropdown = styled(User)`
  cursor: pointer;
`;

const HeaderLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 1vw;

  @media only screen and (max-width: 1024px) {
    gap: 1vw;
  }
  @media only screen and (max-width: 768px) {
    display: none;
  }
`;
const HeaderWrapperLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  /* @media only screen and (max-width: 768px) {
    display: none;
  } */
`;
const TabletWrapperLinks = styled.div`
  align-items: center;
  display: none;

  @media only screen and (max-width: 768px) {
    display: flex;
  }
`;
const SlideoutMenu = styled.div<{ menuVisible: boolean }>`
  display: none;
  position: fixed;

  right: ${(props) => (props.menuVisible ? "0" : "-300px")};
  width: 170px;
  height: 105%;
  background-color: white;
  background: #fff;
  box-shadow: 0px 24px 50px -12px rgba(45, 54, 67, 0.12);
  transition: right 1s ease-in-out;
  z-index: 100;
  padding: 24px 34px 119px 34px;
  flex-direction: column;
  /* Add additional styling as needed */

  @media only screen and (max-width: 768px) {
    display: flex;
  }
`;
const Header = () => {
  const [carouselVisible, setCarouselVisible] = useState(false);
  const [chevronRotation, setChevronRotation] = useState(0);
  const { data: session } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const accessToken = getCookie("accessToken");
  const setInputVideo = useAppStore((state: any) => state.setInputVideo)
  //const [visible, setVisible] = React.useState(false);
  const setLoginState = useAppStore((state: any) => state.setLoginState);
  const loginState = useAppStore((state: any) => state.loginState);
  const [menuVisible, setMenuVisible] = useState(false);
  const searchParams=useSearchParams();

  const handleDropDown = () => {
    setCarouselVisible(!carouselVisible);
    setChevronRotation(chevronRotation === 0 ? 180 : 0);
  };
  const closeHandler = () => {
    setLoginState({ loginModalVisible: false });
    console.log("closed");
  };
  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };
  const handleItemClick = (itemKey: React.Key) => {
    if (itemKey === "billing") {
      router.push(Routes.billings.path);
    } else if (itemKey === "logout") {
      handleSignOut();
    } else if (itemKey === "manage") {
      //@ts-ignore
      router.push(Routes.dashboard.path);
    } else if (itemKey === "examples") {
      handleDropDown();
    } else if (itemKey === "how") {
      router.push(Routes.howItWorks.path);
    } else if (itemKey === "pricing") {
      router.push(Routes.pricing.path);
    }
  };

  const handler = () => setLoginState({ loginModalVisible: true });
(true);

  // const handleSignIn = (provider: string) => {
  //   signIn(provider, { callbackUrl: "/" });
  // };

  const handleSignOut = () => {
    deleteCookie("accessToken");
    console.log("cookie deleted");
    signOut({ callbackUrl: "/" });
  };

  useEffect(() => {
    const fetchData = async () => {
      const accessToken = getCookie("accessToken");
      const sessionId = getCookie("sessionId");
      if ( session && !accessToken) {
        const body = {
          iss: "https://accounts.google.com",
          azp: process.env.NEXT_CLIENT_ID,
          aud: process.env.NEXT_CLIENT_ID,
          email: session.user?.email,
          email_verified: true,
          name: session.user?.name,
          picture: session.user?.image,
          sessionId: sessionId,
          identity: "google",
          ref: "/",
          role: "consumer",
          context: "app",
        };

        console.log("calling api");
        const loginData: any = await createAccessToken(body);

        const accessToken = loginData?.result?.accessToken?.id;

        setCookie("accessToken", accessToken);
        console.log("login token created");
      }
    };

    fetchData();
  }, [pathname, session]);

  const isPathname = pathname === "/" || pathname.includes("edit");


  const limitCharacters = (inputString: any) => {
    if (inputString?.length <= 15) {
      return inputString;
    } else {
      return inputString?.substring(0, 15) + '...';
    }
  }

  useEffect(() => {
    const existingVideo = localStorage.getItem('inputVideo');
    if (existingVideo != undefined ) {
      router.push('/edit')
    }
  }, [])

  useEffect(() => {
    if (
      (searchParams.get("canceled") || searchParams.get("success")) 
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
  }, []);

  return (
    <>
      <HeaderDiv isMobile={isMobile} isTablet={isTablet} style={{}}>
        <LogoDiv onClick={() => router.push("/")}>
          <img
            src={CONSTS.LOGO_PATH}
            alt=""
            height={isMobile ? "20vh" : "20vh"}
          />
        </LogoDiv>

        <HeaderWrapperLinks>
          <HeaderLinks>
            <Link
              style={{ textDecoration: "none" }}
              href={Routes.billings.path}
              className="gtag_billings"
            >
              <Text size={16}>Pricing</Text>
            </Link>
          </HeaderLinks>
          {!session ? (
            <SigninButton className="gtag_signin" onClick={handler}>Sign In</SigninButton>
          ) : (
            <Dropdown placement="bottom-left">
              <Dropdown.Trigger>
                <Wrapper>
                    <CustomUserDropdown
                      size="sm"
                      color="success"
                      className="customUserDropdown"
                      name={isMobile ? '' : limitCharacters(session?.user?.name)}
                      src={session?.user?.image ?? undefined}
                      css={{ m: "0px", p: "0px", }}
                    />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon icon-tabler icon-tabler-chevron-down"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="#000000"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M6 9l6 6l6 -6" />
                  </svg>
                </Wrapper>
              </Dropdown.Trigger>
              <Dropdown.Menu
                onAction={handleItemClick}
                aria-label="user-actions"
              >
                <Dropdown.Item>
                <UsageBar/>
                </Dropdown.Item>
                  <Dropdown.Item
                    className="gtag_billings"
                    key="billing"
                    css={{
                      ...dropDownStyle,pt:'15px',
                      display: isMobile || isTablet ? "block" : "none",
                    }}
                  >
                    Billing & Pricing

                  </Dropdown.Item>
                {/* <Dropdown.Item key="billing" css={dropDownStyle}>
                  Billing & Pricing
                </Dropdown.Item> */}
                <Dropdown.Item key="how" className="gtag_how_it_works" css={dropDownStyle}>
                  How it works
                </Dropdown.Item>
                <Dropdown.Item className="gtag_logout" key="logout" color="error">
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          )}
        </HeaderWrapperLinks>
{/* 
        <TabletWrapperLinks>
          <IconMenu2
            style={{ marginRight: "20px", cursor: "pointer" }}
            onClick={toggleMenu}
          />
        </TabletWrapperLinks> */}
      </HeaderDiv>
      {
      // menuVisible && (
      //   <SlideoutMenu menuVisible={menuVisible}>
      //     <div
      //       style={{ display: "flex", flexDirection: "column", gap: "50px" }}
      //     >
      //       <div
      //         style={{
      //           display: "flex",
      //           alignItems: "center",
      //           justifyContent: "center",
      //         }}
      //       >
      //         <CustomUserDropdown
      //           size="md"
      //           bordered
      //           color="success"
      //           className="customUserDropdown"
      //           name={""}
      //           src={session?.user?.image ?? undefined}
      //           css={{ m: "0px", p: "0px", w: "100px" }}
      //         />
      //         <Text size={16} weight={"normal"}>
      //           {session?.user?.name
      //             ? `${session.user.name
      //                 .charAt(0)
      //                 .toUpperCase()}${session.user.name
      //                 .slice(1)
      //                 .toLowerCase()}`
      //             : ""}
      //         </Text>
      //       </div>
      //       <Link style={{textDecoration:"none"}} href={Routes.pricing.path}>
      //       <Text size={16}>Pricing</Text>
      //       </Link>
      //     </div>
      //   </SlideoutMenu>
      //)
      }
      <LoginModal visible={loginState.loginModalVisible} setVisible={setLoginState} />
      <Toaster />

    </>
  );
};

export default Header;
