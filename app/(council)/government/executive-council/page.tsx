import { executiveCouncilPage } from "@/lib/content/executive-council";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { ExecutiveCouncilView } from "@/view";

const fallback = {
	title: "Executive Council",
	description: executiveCouncilPage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("executive", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/government/executive-council",
	});
}

const ExecutiveCouncilPage = async () => {
	const intro = await cmsPageIntro("executive", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/government/executive-council" },
				])}
			/>
			<ExecutiveCouncilView />
		</>
	);
};

export default ExecutiveCouncilPage;
