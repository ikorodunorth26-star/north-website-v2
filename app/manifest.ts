import type { MetadataRoute } from "next";

import { resolveSiteChrome } from "@/lib/cms/chrome";
import { siteLogo } from "@/lib/seo";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
	const chrome = await resolveSiteChrome();
	return {
		name: chrome.seo.siteLegalName,
		short_name: chrome.seo.siteName,
		description: chrome.seo.siteDescription,
		start_url: "/",
		scope: "/",
		display: "standalone",
		background_color: "#f8f7f2",
		theme_color: "#173d32",
		lang: "en-NG",
		categories: ["government"],
		icons: [
			{
				src: siteLogo,
				sizes: "916x913",
				type: "image/webp",
				purpose: "any",
			},
		],
	};
}
