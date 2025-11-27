import type { Metadata } from "next";
import "./globals.css";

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
				<h1>blog.commoble.net</h1>
				{children}
			</body>
		</html>
	);
}
