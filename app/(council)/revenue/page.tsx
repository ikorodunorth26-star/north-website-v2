import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { RevenueView } from "@/view";

const fallback = {
	title: "Revenue & Payments",
	description: "Pay a demand notice, check what you owe or confirm a receipt is genuine, all in one place for Ikorodu North LCDA.",
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("revenue", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/revenue",
	});
}

const RevenuePage = async () => {
	const intro = await cmsPageIntro("revenue", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/revenue" },
				])}
			/>
			<RevenueView />
		</>
	);
};

export default RevenuePage;
