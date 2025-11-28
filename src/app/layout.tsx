import type { Metadata } from "next";
import "./globals.css";
import "@/styles/highlight-js/github-dark.css"

export const metadata: Metadata = {
	title: "blog.commoble.net",
	description: "I write articles about modding Minecraft",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>
				<header>
					<h1 className='mb-2'><a href='/'>blog.commoble.net</a></h1>
					<span className='text-xs'>Writing about writing java mods for java minecraft</span>
				</header>
				<div className='max-w-4xl m-5'>
					{children}
				</div>
				<footer className='text-center'>
					Copyright © 2026 Joseph Bettendorff
					<br/>
					Code snippets public domain except where otherwise stated
				</footer>
			</body>
		</html>
	);
}
