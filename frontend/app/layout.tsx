import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/manrope/index.css";
import { api_base_url } from "@/lib/runtime-config";
import "./globals.css";

export const metadata: Metadata = {
	title: "Kujo CRUD API Showcase",
	description: "A stripped-back CRUD playground for Kujo APIs"
};

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>
				<div className="app-shell">
					<header className="topbar">
						<div>
							<p className="kicker">Kujo Example</p>
							<h1>CRUD API Playground</h1>
						</div>
						<nav className="topbar-nav">
							<Link href="/">Playground</Link>
							<a href={api_base_url} target="_blank" rel="noreferrer">
								API Root
							</a>
						</nav>
					</header>
					<main>{children}</main>
				</div>
			</body>
		</html>
	);
}
