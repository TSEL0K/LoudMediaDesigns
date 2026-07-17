import type { Config } from "tailwindcss";

export default {
	content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./app/components/**/*.{ts,tsx}", "./public/**/*.html"],
	theme: {
		extend: {
			colors: {
				accent: 'var(--accent)',
			},
			fontFamily: {
				sans: ['Inter', 'ui-sans-serif', 'system-ui'],
				display: ['Space Grotesk', 'Inter'],
			},
		},
	},
	plugins: [],
} satisfies Config;
