import { resolveSiteChrome } from "@/lib/cms/chrome";
import { createPageMetadata } from "@/lib/seo";
import { HomeView } from "@/view";

export async function generateMetadata() {
	const chrome = await resolveSiteChrome();
	return createPageMetadata({
		title: chrome.seo.siteName,
		description: chrome.seo.siteDescription,
		path: "/",
	});
}

const page = () => {
	return <HomeView />;
};

export default page;
