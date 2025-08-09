import localFont from 'next/font/local'

// Configure the Bangers font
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