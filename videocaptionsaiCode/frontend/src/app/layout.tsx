"use client";
import { SessionProvider } from "next-auth/react";
import React, { useEffect, useState } from "react";
import { validateAccessToken } from "@/apis/userApis";
import { getCookie } from "@/utils/cookieUtil";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import LoadingScreen from "@/components/EmptyStates/LoadingScreen";
import Body from "@/components/Body/Body";
import Script from "next/script";
import { CONSTS } from "@/constants";
import { Poppins, Roboto } from "next/font/google";
import LocalFont from "next/font/local";
//import '@/globals.css'
//import '@/globals.css'

const poppins = Poppins({
  subsets: ["latin"],
  weight: "500",
  variable: "--poppins",
});
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--roboto",
});
const komika = LocalFont({
  src: "./fonts/KOMTITP.ttf",
  display: "swap",
  weight: "700",
  variable: "--komika",
});
const robotoblack = LocalFont({
  src: "./fonts/Roboto-Black.ttf",
  display: "swap",
  weight: "500",
  variable: "--robotoblack",
});
const thebold = LocalFont({
  src: "./fonts/The-Bold-Font-700.ttf",
  display: "swap",
  weight: "500",
  variable: "--thebold",
});

const theopinionpro = LocalFont({
  src: "./fonts/Opinion-Pro-Bold.ttf",
  display: "swap",
  weight: "500",
  variable: "--theopinionpro",
});


interface RootLayoutProps {
  children: React.ReactNode;
  pageProps: any;
}

// export const metadaMeta: Metadata = {
//   title: 'GetMagicLink | Create Custom Passes and Cards for Apple Wallet and Google Wallet',
//   description: 'Generate personalized membership cards, event tickets, gift cards, and special offers with GetMagicLink. Easily create, customize, and add passes to Apple Wallet and Google Wallet. Seamlessly redirect users based on wallet compatibility for a seamless user experience.',
//   icons: {
//     icon: '/magic.png',
//   },
// }

export default function RootLayout({ children, pageProps }: RootLayoutProps) {
  const [loading, setIsLoading] = useState(true);
  const validateLoginCookie = async (accessToken: any, tokenType: any) => {
    const body: any = await validateAccessToken(accessToken, tokenType);
    console.log("validating accessToken....");
    const isvalid = body.status;
    if (!isvalid) {
      console.log("accessToken expired please login again");
    } else {
      console.log("accessToken was valid");
    }
  };

  

  useEffect(() => {
    const validateAccessToken = async () => {
      try {
        let accessToken = getCookie("accessToken");

        await validateLoginCookie(accessToken, "accessToken");
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    validateAccessToken();
  }, []);

  return (
    <html lang="en" className={poppins.className}>
      {/* <Script
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}`}
      />

      <Script strategy="lazyOnload">
        {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}', {
                    page_path: window.location.pathname,
                    });
                `}
      </Script>
       */}
      <head>
        {/* Google Tag Manager**/}

        <Script>{`(function(w,d,s,l,i){w[l] = w[l] || [];
          w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
          var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER}');
         `}</Script>
        {/*End Google Tag Manager **/}
        <meta charSet="UTF-8"/>        <title>{CONSTS.MAIN_TITLE}</title>
        <meta name="description" content={CONSTS.MAIN_DESCRIPTION} />
        <link rel="icon" href={CONSTS.TITLE_LOGO_PATH} />
        <meta name="keywords" content="create captions, caption creation, influencer tools, amazing captions, stunning captions, video captions, captions in video, captions ai, ai captions"/>
        <meta property="og:url" content="https://www.videocaptionsai.com/" />
        <meta property="og:url" content="https://videocaptionsai.com/" />
        <meta property="og:type" content="video.other" />
        <meta property="og:image" content="https://s3.amazonaws.com/i.videocaptionsai.com/demovid.gif" />
        <meta property="og:image:type" content="image/gif" />
        <meta property="og:image:width" content="320" />
        <meta property="og:image:height" content="180" />
      </head>
      <SessionProvider session={pageProps?.session}>
        <body
          className={`${komika.variable} ${roboto.variable} ${robotoblack.variable} ${thebold.variable} ${theopinionpro.variable}`}
          style={{ margin: "0", padding: "0" }}
        >
          {/* Google Tag Manager (noscript)**/}
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER}`}
              height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe>
          </noscript>
          {/* End Google Tag Manager (noscript)**/}
          {loading ? (
            <LoadingScreen />
          ) : (
            <>
              <Header />
              <Body>{children}</Body>
              <Footer />
            </>
          )}
        </body>
      </SessionProvider>
    </html>
  );
}