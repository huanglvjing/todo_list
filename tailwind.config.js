/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ["class"],
	content: [
	  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
	  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
	  './src/app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
	  extend: {
		colors: {
		  // 赛博朋克配色
		  cyber: {
			black: '#0a0a0f',
			darker: '#12121a',
			dark: '#1a1a2e',
			gray: '#2d2d44',
			red: '#ff0040',
			'red-dark': '#cc0033',
			'red-glow': '#ff3366',
			pink: '#ff6b9d',
			blue: '#00d4ff',
			purple: '#b829dd',
			yellow: '#f9f002',
		  },
		},
		animation: {
		  'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
		  'slide-up': 'slide-up 0.3s ease-out',
		  'slide-down': 'slide-down 0.3s ease-out',
		  'fade-in': 'fade-in 0.3s ease-out',
		  'scale-in': 'scale-in 0.2s ease-out',
		  'cyber-flicker': 'cyber-flicker 0.15s ease-in-out',
		  'border-flow': 'border-flow 3s linear infinite',
		  'text-glow': 'text-glow 2s ease-in-out infinite',
		},
		keyframes: {
		  'glow-pulse': {
			'0%, 100%': { boxShadow: '0 0 5px #ff0040, 0 0 10px #ff0040, 0 0 15px #ff0040' },
			'50%': { boxShadow: '0 0 10px #ff0040, 0 0 20px #ff0040, 0 0 30px #ff0040' },
		  },
		  'slide-up': {
			'0%': { transform: 'translateY(10px)', opacity: '0' },
			'100%': { transform: 'translateY(0)', opacity: '1' },
		  },
		  'slide-down': {
			'0%': { transform: 'translateY(-10px)', opacity: '0' },
			'100%': { transform: 'translateY(0)', opacity: '1' },
		  },
		  'fade-in': {
			'0%': { opacity: '0' },
			'100%': { opacity: '1' },
		  },
		  'scale-in': {
			'0%': { transform: 'scale(0.95)', opacity: '0' },
			'100%': { transform: 'scale(1)', opacity: '1' },
		  },
		  'cyber-flicker': {
			'0%, 100%': { opacity: '1' },
			'50%': { opacity: '0.8' },
		  },
		  'border-flow': {
			'0%': { backgroundPosition: '0% 50%' },
			'100%': { backgroundPosition: '200% 50%' },
		  },
		  'text-glow': {
			'0%, 100%': { textShadow: '0 0 5px #ff0040, 0 0 10px #ff0040' },
			'50%': { textShadow: '0 0 10px #ff0040, 0 0 20px #ff0040, 0 0 30px #ff0040' },
		  },
		},
		backgroundImage: {
		  'cyber-gradient': 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0a0a0f 100%)',
		  'red-gradient': 'linear-gradient(135deg, #ff0040 0%, #cc0033 100%)',
		  'card-gradient': 'linear-gradient(180deg, rgba(255,0,64,0.1) 0%, rgba(26,26,46,0.5) 100%)',
		},
	  },
	},
	plugins: [],
  }