'use client'
import { Container, Link, Row } from "@nextui-org/react";
import styled from "styled-components";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
// StyleS
const FooterLink = styled(Link)<{isMobile?:boolean}>`
  color: grey;
  /* margin: ${(props) => (props.isMobile ? "0px 0px 0px 20px" : '0px 10px')}; */
  font-size: ${(props) => (props.isMobile ? "12px" : 'auto')};
  :hover {
    color: #312f2f;
  }
  &:last-child {
    margin-right: 0px;
  }
`;

const FooterContainer = styled(Container)`
  flex-direction: column;
  border-top: 1px solid lightgrey;
  margin-top: 40px;
`;

const FooterRow = styled(Row)`
  padding: 20px;
`;

const FooterColumnLeft = styled(Row)``;
const FooterColumnRight = styled(Row)`
  justify-content: flex-end;
  gap:10px;
`;
// Style ends
const currYear = new Date().getFullYear();

export default function Footer() {

  const isMobile=useIsMobile();
  const session=useSession();
  const pathname = usePathname();
  console.log(pathname)
  if(pathname==="/edit")
  {
    return null;
  }
  
  return (
    <FooterContainer gap={0} direction="column" css={{}}>
      <FooterRow>
        
        <FooterColumnRight style={{display:'flex',textAlign:"center",justifyContent:"center"}}>
          {/* <FooterLink href={Routes.aboutUsPage.path}>About us</FooterLink> */}
          {/*<FooterLink isMobile={isMobile} href={"faqs"}>FAQs</FooterLink>*/}
          <FooterLink isMobile={isMobile} href={"terms"}>Terms of Service</FooterLink>
          <FooterLink> • </FooterLink>
          <FooterLink isMobile={isMobile} href={"privacy-policy"}>Privacy Policy</FooterLink>
          {/*<FooterLink isMobile={isMobile} href={"contact-us"}>Contact Us</FooterLink>*/}
        </FooterColumnRight>
      </FooterRow>
    </FooterContainer>
  );
}
