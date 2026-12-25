import { GallerySection } from "@/components/reususables/gallery";
import { PageIntro } from "@/components/reususables/site";
import { resolveGalleryAlbums } from "@/lib/cms/gallery";
import { resolveListingPage } from "@/lib/cms/pages";
import { galleryCategories, galleryPage } from "@/lib/content/gallery";

const GalleryView = async () => {
	const [albums, page] = await Promise.all([
		resolveGalleryAlbums(),
		resolveListingPage("gallery", {
			...galleryPage,
			categories: galleryCategories,
			copy: {
				heading: "Event albums",
				eyebrow: "COUNCIL, PROJECTS & COMMUNITY",
				filterLabel: "Filter gallery albums by category",
				filterEmpty: "No albums match this filter. Try another category.",
				empty: "No gallery albums are available right now.",
			},
		}),
	]);

	return (
		<>
			<PageIntro label={page.label} title={page.title} description={page.description} />
			<GallerySection albums={albums} categories={page.categories} heading={page.copy.heading} eyebrow={page.copy.eyebrow} filterLabel={page.copy.filterLabel} filterEmpty={page.copy.filterEmpty} emptyMessage={page.copy.empty} />
		</>
	);
};

export default GalleryView;
