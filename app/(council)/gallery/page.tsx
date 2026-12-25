import { galleryPage } from "@/lib/content/gallery";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { GalleryView } from "@/view";

const fallback = {
	title: "Gallery",
	description: galleryPage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("gallery", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/gallery",
	});
}

const GalleryPage = async () => {
	const intro = await cmsPageIntro("gallery", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/gallery" },
				])}
			/>
			<GalleryView />
		</>
	);
};

export default GalleryPage;
