"use client";

import { ThemeProvider } from "../context/ThemeContext";
import { Providers } from "./providers";
import {
  bangers,
  blackHanSans,
  voyage,
  futura,
  schibstedGrotesk,
  bangersGoogle,
  shojumaru,
  playfairDisplay,
} from "../lib/fonts";

export default function AppProviders({ children, loginModal }) {
  return (
    <ThemeProvider>
      <Providers>
        <div
          className={`font-gilroy ${bangers.variable} ${blackHanSans.variable} ${voyage.variable} ${futura.variable} ${schibstedGrotesk.variable} ${bangersGoogle.variable} ${shojumaru.variable} ${playfairDisplay.variable}`}
        >
          {children}
          {loginModal}
        </div>
      </Providers>
    </ThemeProvider>
  );
}
