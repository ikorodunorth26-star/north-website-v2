import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/reususables/site";
import { listGallerySlugs, resolveGalleryAlbum } from "@/lib/cms/gallery";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { GalleryAlbumView } from "@/view";

type GalleryAlbumPageProps = {
	params: Promise<{ slug: string }>;
};

export const generateStaticParams = async () => {
	const slugs = await listGallerySlugs();
	return slugs.map((slug) => ({ slug }));
};

export const generateMetadata = async ({ params }: GalleryAlbumPageProps): Promise<Metadata> => {
	const { slug } = await params;
	const album = await resolveGalleryAlbum(slug);

	if (!album) {
		return { title: "Gallery album", robots: { index: false, follow: false } };
	}

	return createPageMetadata({
		title: album.title,
		description: album.summary,
		path: `/gallery/${album.slug}`,
		image: album.cover,
	});
};

const GalleryAlbumPage = async ({ params }: GalleryAlbumPageProps) => {
	const { slug } = await params;
	const album = await resolveGalleryAlbum(slug);

	if (!album) {
		notFound();
	}

	const path = `/gallery/${album.slug}`;

	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Gallery", path: "/gallery" },
					{ name: album.title, path },
				])}
			/>
			<GalleryAlbumView album={album} />
		</>
	);
};

export default GalleryAlbumPage;
