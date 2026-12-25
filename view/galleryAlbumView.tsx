import { GalleryAlbumSection } from "@/components/reususables/gallery";
import { resolveGalleryAlbums } from "@/lib/cms/gallery";
import { resolveNewsArticle } from "@/lib/cms/news";
import { resolveDepartments, resolveWards } from "@/lib/cms/places";
import type { GalleryAlbum } from "@/lib/content/gallery";

type GalleryAlbumViewProps = {
	album: GalleryAlbum;
};

const GalleryAlbumView = async ({ album }: GalleryAlbumViewProps) => {
	const [albums, article, wards, departments] = await Promise.all([
		resolveGalleryAlbums(),
		resolveNewsArticle(album.slug),
		resolveWards(),
		resolveDepartments(),
	]);

	return <GalleryAlbumSection album={album} albums={albums} article={article} wards={wards} departments={departments} />;
};

export default GalleryAlbumView;
