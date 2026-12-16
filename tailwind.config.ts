import type { Config } from "tailwindcss";

export default {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
      transitionTimingFunction: {
        'state-change': 'ease-out',
      },
      transitionDuration: {
        'state-change': '120ms',
      },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '62px', letterSpacing: '-1.2px', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '38px', letterSpacing: '-0.6px', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg-mobile': ['26px', { lineHeight: '32px', letterSpacing: '-0.3px', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.4px', fontWeight: '500' }],
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-sm': '48px',
        'section-md': '72px',
        'section-lg': '96px',
        'page-margin': '24px',
      },
  		animation: {
  			marquee: 'marquee var(--duration) linear infinite',
  			'marquee-vertical': 'marquee-vertical var(--duration) linear infinite',
  			'star-movement-bottom': 'star-movement-bottom linear infinite alternate',
  			'star-movement-top': 'star-movement-top linear infinite alternate',
  			'accordion-down': 'accordion-down 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
  			'accordion-up': 'accordion-up 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
			'gradient-shift': 'gradient-shift 4s ease infinite',
			'gradient-shift-reverse': 'gradient-shift-reverse 4s ease infinite',
			'float': 'float 15s ease-in-out infinite',
			'orb-drift': 'orb-drift 30s ease-in-out infinite',
			'orb-drift-2': 'orb-drift-2 35s ease-in-out infinite',
			'shimmer': 'shimmer 3s ease-in-out infinite',
  		},
  		keyframes: {
  			marquee: {
  				from: {
  					transform: 'translateX(0)'
  				},
  				to: {
  					transform: 'translateX(calc(-100% - var(--gap)))'
  				}
  			},
  			'marquee-vertical': {
  				from: {
  					transform: 'translateY(0)'
  				},
  				to: {
  					transform: 'translateY(calc(-100% - var(--gap)))'
  				}
  			},
  			'star-movement-bottom': {
  				'0%': {
  					transform: 'translate(0%, 0%)',
  					opacity: '1'
  				},
  				'100%': {
  					transform: 'translate(-100%, 0%)',
  					opacity: '0'
  				}
  			},
  			'star-movement-top': {
  				'0%': {
  					transform: 'translate(0%, 0%)',
  					opacity: '1'
  				},
  				'100%': {
  					transform: 'translate(100%, 0%)',
  					opacity: '0'
  				}
  			},
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			'gradient-shift': {
				'0%': {
					'background-position': '0% 0%',
				},
				'50%': {
					'background-position': '100% 100%',
				},
				'100%': {
					'background-position': '0% 0%',
				}
				},
				'gradient-shift-reverse': {
				'0%': {
					'background-position': '100% 100%',
				},
				'50%': {
					'background-position': '0% 0%',
				},
				'100%': {
					'background-position': '100% 100%',
				}
			},'float': {
				'0%, 100%': {
					transform: 'translateY(0) translateX(0) rotate(0deg)',
				},
				'25%': {
					transform: 'translateY(-30px) translateX(15px) rotate(5deg)',
				},
				'50%': {
					transform: 'translateY(0) translateX(30px) rotate(0deg)',
				},
				'75%': {
					transform: 'translateY(30px) translateX(15px) rotate(-5deg)',
				},
			},
			'orb-drift': {
				'0%, 100%': {
					transform: 'translate(0, 0) scale(1)',
					opacity: '0.3',
				},
				'33%': {
					transform: 'translate(100px, -150px) scale(1.2)',
					opacity: '0.5',
				},
				'66%': {
					transform: 'translate(-80px, 100px) scale(0.9)',
					opacity: '0.4',
				},
			},
			'orb-drift-2': {
				'0%, 100%': {
					transform: 'translate(0, 0) scale(1)',
					opacity: '0.2',
				},
				'33%': {
					transform: 'translate(-120px, 120px) scale(1.1)',
					opacity: '0.4',
				},
				'66%': {
					transform: 'translate(90px, -90px) scale(0.95)',
					opacity: '0.3',
				},
			},
			'shimmer': {
				'0%': {
					backgroundPosition: '-200% center',
				},
				'100%': {
					backgroundPosition: '200% center',
				},
			}
  		},
  		fontFamily: {
        'display': ['"Outfit"', 'sans-serif'],
        'headline': ['"Outfit"', 'sans-serif'],
        'title': ['"Geist"', 'sans-serif'],
        'body': ['"Geist"', 'sans-serif'],
        'label': ['"Geist"', 'sans-serif'],
        'landing-mono': ['"Geist Mono"', 'monospace'],
  			unbounded: [
  				'var(--font-unbounded)'
  			],
  			inter: [
  				'var(--font-inter)'
  			]
  		},
  		colors: {
        'landing-accent': '#5B3765',
        'light-primary': '#000000',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#1A1C1D',
        'light-surface': '#FAF8F6',
        'light-surface-bright': '#FFFFFF',
        'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#F4F1EE',
        'light-surface-container': '#EFEBE7',
        'light-on-surface': '#191C1E',
        'light-on-surface-variant': '#444749',
        'light-outline': '#747779',
        'light-outline-variant': '#D5CFC9',
        'light-inverse-surface': '#111314',
        'light-inverse-on-surface': '#EFF1F3',
        'dark-on-surface': '#E0E3E5',
        'dark-on-surface-variant': '#C4C7C9',
        'dark-outline': '#8E9193',
        'dark-outline-variant': '#444749',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			footerBg: '#0D0C0C',
			darkMain:'#1A1A1A',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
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
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
