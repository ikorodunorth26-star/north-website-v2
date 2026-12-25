import { legislativeHousePage } from "@/lib/content/legislative-house";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { LegislativeHouseView } from "@/view";

const fallback = {
	title: "Legislative House",
	description: legislativeHousePage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("legislative", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/government/legislative-house",
	});
}

const LegislativeHousePage = async () => {
	const intro = await cmsPageIntro("legislative", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/government/legislative-house" },
				])}
			/>
			<LegislativeHouseView />
		</>
	);
};

export default LegislativeHousePage;
