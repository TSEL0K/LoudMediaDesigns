import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "Loud Media & Designs — Premium Digital Agency",
	description:
		"Loud Media & Designs — Branding, social media management, websites και digital marketing για επιχειρήσεις.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="el">
			<head>
				<link rel="preconnect" href="https://cdnjs.cloudflare.com" />
				<link
					rel="stylesheet"
					href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
					crossOrigin="anonymous"
				/>
			</head>
			<body className="bg-[var(--bg)] text-white antialiased">{children}</body>
		</html>
	);
}
