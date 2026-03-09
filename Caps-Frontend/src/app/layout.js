import { Inter } from "next/font/google";
import Script from 'next/script';
import "./globals.css";

// Import your fonts and the new Providers component
import { bangers, blackHanSans, voyage, futura, schibstedGrotesk, bangersGoogle, shojumaru } from '../lib/fonts';
import { Providers } from './providers';
import { ThemeProvider } from '../context/ThemeContext'; // Your main theme provider

const inter = Inter({ subsets: ["latin"] });

// This is now a clean Server Component
export default function RootLayout({ children, loginModal }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>

        <Script
          strategy="lazyOnload"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7039378945132607"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Playfair+Display:wght@400;700&family=Luckiest+Guy&family=Rubik+Glitch&family=Zilla+Slab+Highlight&family=Montserrat:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />


        {/* Cloudflare Turnstile Script with resource hints */}
        <link rel="preconnect" href="https://challenges.cloudflare.com" />
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          async
          defer
          strategy="beforeInteractive"
        />

        {/* Scripts can be placed in the <head> if needed */}
        <Script
          id="clarity-tracking"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "nmzds8jd41");
          `,
          }}
        />

      </head>

      <body
        className={`${inter.className} min-h-screen ${bangers.variable} ${blackHanSans.variable} ${voyage.variable} ${futura.variable} ${schibstedGrotesk.variable} ${bangersGoogle.variable} ${shojumaru.variable}`}
      >
        <ThemeProvider>
          {/* Wrap the application with your new client-side provider component */}
          <Providers>
            {children}
            {loginModal}
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}