import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],

	theme: {
		extend: {
			fontFamily: {
				display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
				sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
			},
			colors: {
				brandDark: '#06070A',
				brandSurface: '#0B0E14',
				brandElevated: '#111622',
				brandBlue: '#2563EB',
				brandAccent: '#3B82F6',
				brandLight: '#F2F4F8',
				brandMuted: '#98A2B3',
				brandDeep: '#0A192F'
			},
			transitionTimingFunction: {
				quint: 'cubic-bezier(0.22, 1, 0.36, 1)'
			},
			keyframes: {
				'gradient-x': {
					'0%, 100%': { 'background-position': '0% 50%' },
					'50%': { 'background-position': '100% 50%' }
				},
				shimmer: {
					'100%': { transform: 'translateX(100%)' }
				}
			},
			animation: {
				'gradient-x': 'gradient-x 4s ease infinite'
			}
		}
	},

	plugins: [typography]
} as Config;
