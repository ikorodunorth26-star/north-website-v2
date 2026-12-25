import { GallerySection } from "@/components/reususables/gallery";
import { PageIntro } from "@/components/reususables/site";
import { resolveGalleryAlbums } from "@/lib/cms/gallery";
import { resolvePageIntro } from "@/lib/cms/pages";
import { galleryPage } from "@/lib/content/gallery";

const GalleryView = async () => {
	const [albums, page] = await Promise.all([resolveGalleryAlbums(), resolvePageIntro("gallery", galleryPage)]);

	return (
		<>
			<PageIntro label={page.label} title={page.title} description={page.description} />
			<GallerySection albums={albums} />
		</>
	);
};

export default GalleryView;
