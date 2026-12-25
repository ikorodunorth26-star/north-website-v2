import { nulgeExcoPage } from "@/lib/content/nulge-exco";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { NulgeExcoView } from "@/view";

const fallback = {
	title: "NULGE Exco",
	description: nulgeExcoPage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("nulge", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/government/nulge-exco",
	});
}

const NulgeExcoPage = async () => {
	const intro = await cmsPageIntro("nulge", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/government/nulge-exco" },
				])}
			/>
			<NulgeExcoView />
		</>
	);
};

export default NulgeExcoPage;
