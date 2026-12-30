import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { cn, ThemeProvider, InternetStatus, Satoshi } from "@/lib";
import { JsonLd } from "@/components/reususables/site";
import { GoogleTagManager, GoogleAnalytics } from "@next/third-parties/google";
import { Toaster } from "sonner";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import { resolveSiteChrome } from "@/lib/cms/chrome";
import { siteJsonLd, siteUrl } from "@/lib/seo";

const appColor = "#173d32";
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;
const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_ID;
const googleTagManagerId = process.env.NEXT_PUBLIC_GTM_ID;

export async function generateMetadata(): Promise<Metadata> {
	const chrome = await resolveSiteChrome();
	const name = chrome.seo.siteName;
	const legalName = chrome.seo.siteLegalName;
	const description = chrome.seo.siteDescription;

	return {
		metadataBase: new URL(siteUrl),
		title: {
			default: name,
			template: `%s | ${name}`,
		},
		description,
		applicationName: name,
		authors: [{ name: legalName, url: siteUrl }],
		creator: legalName,
		publisher: legalName,
		category: "government",
		referrer: "origin-when-cross-origin",
		alternates: {
			canonical: "/",
		},
		robots: {
			index: true,
			follow: true,
			googleBot: {
				index: true,
				follow: true,
				"max-image-preview": "large",
				"max-snippet": -1,
				"max-video-preview": -1,
			},
		},
		openGraph: {
			type: "website",
			locale: "en_NG",
			url: "/",
			siteName: name,
			description,
		},
		twitter: {
			card: "summary_large_image",
			description,
		},
		...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
	};
}

export const viewport: Viewport = {
	themeColor: appColor,
	width: "device-width",
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
};

async function SiteJsonLd() {
	const chrome = await resolveSiteChrome();
	return <JsonLd data={siteJsonLd(chrome.seo)} />;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html
			lang="en-NG"
			className={Satoshi.variable}
			suppressHydrationWarning>
			<body className={cn("m-auto min-h-screen bg-background bg-center bg-no-repeat font-sans antialiased scroll-smooth")}>
				<ThemeProvider
					attribute="class"
					defaultTheme="light"
					enableSystem
					disableTransitionOnChange>
					<Suspense fallback={null}>
						<SiteJsonLd />
					</Suspense>
					<NextTopLoader
						color="#c39828"
						showSpinner={false}
						easing="ease"
					/>
					{children}

					<Toaster
						position="top-right"
						expand={false}
					/>
					<InternetStatus />
					{googleAnalyticsId ? <GoogleAnalytics gaId={googleAnalyticsId} /> : null}
					{googleTagManagerId ? <GoogleTagManager gtmId={googleTagManagerId} /> : null}
				</ThemeProvider>
			</body>
		</html>
	);
}
