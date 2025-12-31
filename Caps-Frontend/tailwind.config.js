/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');

module.exports = {
	darkMode: ['class'],
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			backgroundImage: theme => ({
				"gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
				"gradient-linear": "linear-gradient(to right, var(--tw-gradient-stops))",
				'custom-light-gradient': "linear-gradient(128.03deg, #FFF5FF 1.68%, #E8F4FF 40.87%, #FFE7E9 98.48%)",
			}),
			fontFamily: {
				anton: ['var(--font-anton)', 'sans-serif'],
				playfair: ['var(--font-playfair-display)', 'serif'],
				luckiest: ['var(--font-luckiest-guy)', 'cursive'],
				rubikGlitch: ['var(--font-rubik-glitch)', 'cursive'],
				zilla: ['var(--font-zilla-slab-highlight)', 'serif'],
				montserrat: ['var(--font-montserrat)', 'sans-serif'],
				bangers: ['var(--font-bangers)', 'cursive'],
				blackHanSans: ['var(--font-black-han-sans)', 'sans-serif'],
			},
			colors: {
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				tertiary: '#9393930f',
				'gradient-start': '#6B23D1',
				'gradient-end': '#FFC043',
				'gradient-left': '#F3F0FF',
				'gradient-right': '#FFF7ED',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				}
			},
			animation: {
				slider: 'slide 430s linear infinite',
				'slide-left': 'slideLeft 18s linear infinite',
				'slide-right': 'slideRight 18s linear infinite',
				'spin-slow': 'spin 3s linear infinite',
			},
			keyframes: {
				slide: {
					'0%': {
						transform: 'translateX(0)'
					},
					'100%': {
						transform: 'translateX(-50%)'
					}
				},
				slideLeft: {
					'0%': {
						transform: 'translateX(0%)'
					},
					'100%': {
						transform: 'translateX(-50%)'
					}
				},
				slideRight: {
					'0%': {
						transform: 'translateX(-50%)'
					},
					'100%': {
						transform: 'translateX(0%)'
					}
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			}
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		plugin(function ({ addUtilities }) {
			addUtilities({
				'.no-scrollbar': {
					'scrollbar-width': 'none',
					'-ms-overflow-style': 'none',
					'&::-webkit-scrollbar': {
						display: 'none',
					},
				},
			});
		}),
	],
};
