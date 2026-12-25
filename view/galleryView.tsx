import { GallerySection } from "@/components/reususables/gallery";
import { PageIntro } from "@/components/reususables/site";
import { resolveGalleryAlbums } from "@/lib/cms/gallery";
import { galleryPage } from "@/lib/content/gallery";

const GalleryView = async () => {
	const albums = await resolveGalleryAlbums();

	return (
		<>
			<PageIntro label={galleryPage.label} title={galleryPage.title} description={galleryPage.description} />
			<GallerySection albums={albums} />
		</>
	);
};

export default GalleryView;
