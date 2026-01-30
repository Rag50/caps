import localFont from 'next/font/local'
import { Schibsted_Grotesk, Bangers as BangersGoogle, Shojumaru, Anton, Jost } from 'next/font/google'

// Configure the Schibsted Grotesk font from Google Fonts
export const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-schibsted-grotesk',
})

// Configure the Bangers font from Google Fonts
export const bangersGoogle = BangersGoogle({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-bangers-google',
})

// Configure the Shojumaru font from Google Fonts
export const shojumaru = Shojumaru({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-shojumaru',
})

// Configure the Anton font from Google Fonts (Impact alternative)
export const anton = Anton({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-anton',
})

// Configure the Jost font from Google Fonts
export const jost = Jost({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-jost',
})

// Configure the Bangers font (local)
export const bangers = localFont({
  src: '../fonts/Bangers.ttf',
  display: 'swap',
  variable: '--font-bangers', // CSS variable name
})

// Configure the Black Han Sans font
export const blackHanSans = localFont({
  src: '../fonts/BlackHanSans-Regular.ttf',
  display: 'swap',
  variable: '--font-black-han-sans',
})

// Configure the Voyage font
export const voyage = localFont({
  src: '../fonts/Voyage.ttf',
  display: 'swap',
  variable: '--font-voyage',
})

// Configure the Futura LT Pro font
export const futura = localFont({
  src: '../fonts/FuturaLTProBold.otf',
  display: 'swap',
  variable: '--font-futura',
})