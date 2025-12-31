import { Inter } from "next/font/google";
import Script from 'next/script';
import "./globals.css";

// Import your fonts and the new Providers component
import { bangers, blackHanSans, voyage, futura, schibstedGrotesk, bangersGoogle, shojumaru, playfairDisplay, luckiestGuy, rubikGlitch, zillaSlabHighlight, montserrat, anton, gilroy } from '../lib/fonts';
import { Providers } from './providers';
import { ThemeProvider } from '../context/ThemeContext'; // Your main theme provider

const inter = Inter({ subsets: ["latin"] });

// This is now a clean Server Component
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>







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
        className={`${gilroy.variable} ${inter.className} min-h-screen ${bangers.variable} ${blackHanSans.variable} ${voyage.variable} ${futura.variable} ${schibstedGrotesk.variable} ${bangersGoogle.variable} ${shojumaru.variable} ${playfairDisplay.variable} ${luckiestGuy.variable} ${rubikGlitch.variable} ${zillaSlabHighlight.variable} ${montserrat.variable} ${anton.variable}`}
      >
        <ThemeProvider>
          {/* Wrap the application with your new client-side provider component */}
          <Providers>
            {children}
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}