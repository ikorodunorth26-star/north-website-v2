import { landmarksPage } from "@/lib/content/landmarks";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { LandmarksView } from "@/view";

const fallback = {
	title: "Landmarks & culture",
	description: landmarksPage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("landmarks", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/landmarks",
	});
}

const LandmarksPage = async () => {
	const intro = await cmsPageIntro("landmarks", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/landmarks" },
				])}
			/>
			<LandmarksView />
		</>
	);
};

export default LandmarksPage;
