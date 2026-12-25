import { GalleryAlbumSection } from "@/components/reususables/gallery";
import { resolveGalleryAlbums } from "@/lib/cms/gallery";
import { resolveNewsArticle } from "@/lib/cms/news";
import { resolveSiteChrome } from "@/lib/cms/chrome";
import { resolveListingPage } from "@/lib/cms/pages";
import { resolveDepartments, resolveWards } from "@/lib/cms/places";
import { galleryCategories, galleryPage, type GalleryAlbum } from "@/lib/content/gallery";

type GalleryAlbumViewProps = {
	album: GalleryAlbum;
};

const GalleryAlbumView = async ({ album }: GalleryAlbumViewProps) => {
	const [albums, article, wards, departments, chrome, page] = await Promise.all([
		resolveGalleryAlbums(),
		resolveNewsArticle(album.slug),
		resolveWards(),
		resolveDepartments(),
		resolveSiteChrome(),
		resolveListingPage("gallery", {
			...galleryPage,
			categories: galleryCategories,
			copy: {
				backLabel: "Back to Gallery",
				relatedNews: "Read the related news story",
				photosTitle: "All photographs",
				moreTitle: "More albums",
			},
		}),
	]);

	return (
		<GalleryAlbumSection
			album={album}
			albums={albums}
			article={article}
			wards={wards}
			departments={departments}
			communitiesLabel={chrome.relatedWork.communitiesLabel}
			departmentsLabel={chrome.relatedWork.departmentsLabel}
			backLabel={page.copy.backLabel}
			relatedNews={page.copy.relatedNews}
			photosTitle={page.copy.photosTitle}
			moreTitle={page.copy.moreTitle}
		/>
	);
};

export default GalleryAlbumView;
