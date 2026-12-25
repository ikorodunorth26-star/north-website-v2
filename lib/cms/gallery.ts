import { cache } from "react";

import { galleryAlbums, type GalleryAlbum } from "@/lib/content/gallery";
import type { NewsArticle } from "@/lib/content/news";

import { resolveHydratedNewsArticles, resolveNewsArticle } from "./news";

export function albumsFromNews(articles: NewsArticle[]): GalleryAlbum[] {
	return articles
		.filter((article): article is NewsArticle & { gallery: NonNullable<NewsArticle["gallery"]> } => Boolean(article.gallery?.length))
		.map((article) => ({
			slug: article.slug,
			category: article.category,
			filterGroup: article.filterGroup,
			title: article.title,
			summary: article.summary,
			date: article.date,
			cover: article.image,
			photos: article.gallery,
			relatedNewsHref: `/news/${article.slug}`,
		}));
}

export const resolveGalleryAlbums = cache(async () => {
	const articles = await resolveHydratedNewsArticles();
	const albums = albumsFromNews(articles);
	return albums.length ? albums : galleryAlbums;
});

export const resolveGalleryAlbum = cache(async (slug: string) => {
	const article = await resolveNewsArticle(slug);
	if (article?.gallery?.length) {
		return albumsFromNews([article])[0] ?? null;
	}

	const albums = await resolveGalleryAlbums();
	return albums.find((album) => album.slug === slug) ?? galleryAlbums.find((album) => album.slug === slug) ?? null;
});

export async function listGallerySlugs() {
	const albums = await resolveGalleryAlbums();
	return [...new Set([...albums.map((album) => album.slug), ...galleryAlbums.map((album) => album.slug)])];
}
