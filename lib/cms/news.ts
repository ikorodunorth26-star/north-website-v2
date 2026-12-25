import { cache } from "react";

import { fetchPublicData } from "@/lib/api/client";
import { htmlToArticleSections } from "@/lib/api/html";
import { toFigmaAsset, toFigmaAssets } from "@/lib/api/images";
import { allNewsArticles, featuredArticle, getArticle, newsArticles, type NewsArticle, type NewsFilterGroup } from "@/lib/content/news";

import type { PublicNewsArticle } from "./types";

const isFilterGroup = (value: string | undefined): value is NewsFilterGroup => value === "council" || value === "projects" || value === "community";

function mapNewsArticle(article: PublicNewsArticle, fallback?: NewsArticle): NewsArticle {
	const gallery = toFigmaAssets(article.gallery, article.title);
	const body = htmlToArticleSections(article.body);
	const image = toFigmaAsset(article.featuredImage, article.title, fallback?.image);

	return {
		slug: article.slug,
		category: article.category || fallback?.category || "Council news",
		filterGroup: isFilterGroup(article.filterGroup) ? article.filterGroup : (fallback?.filterGroup ?? "council"),
		title: article.title,
		summary: article.summary,
		date: article.dateLabel || fallback?.date || article.publishedOn || "",
		readTime: article.readTime || fallback?.readTime || "3 min read",
		image,
		caption: article.caption ?? fallback?.caption,
		gallery: gallery.length ? gallery : fallback?.gallery,
		body: body.length ? body : (fallback?.body ?? [{ paragraphs: [article.summary] }]),
		wards: fallback?.wards,
		departments: fallback?.departments,
	};
}

function staticNewsList() {
	return {
		featured: featuredArticle,
		articles: newsArticles,
		all: allNewsArticles,
	};
}

const fetchNewsList = cache(async () => {
	return fetchPublicData<{ featured?: PublicNewsArticle | null; articles?: PublicNewsArticle[] }>("/v1/public/news?limit=48");
});

export const resolveNewsList = cache(async () => {
	const data = await fetchNewsList();
	const remoteArticles = data?.articles ?? [];
	const featuredRemote = data?.featured ?? remoteArticles.find((article) => article.isFeatured) ?? remoteArticles[0];

	if (!featuredRemote && remoteArticles.length === 0) {
		return staticNewsList();
	}

	const featured = featuredRemote ? mapNewsArticle(featuredRemote, getArticle(featuredRemote.slug)) : featuredArticle;
	const articles = (remoteArticles.length ? remoteArticles : newsArticles.map((article) => ({ slug: article.slug }) as PublicNewsArticle))
		.filter((article) => article.slug !== featured.slug)
		.map((article) => {
			if ("title" in article && article.title) {
				return mapNewsArticle(article, getArticle(article.slug));
			}
			return getArticle(article.slug);
		})
		.filter((article): article is NewsArticle => Boolean(article));

	const all = [featured, ...articles.filter((article) => article.slug !== featured.slug)];
	return all.length ? { featured, articles: all.filter((article) => article.slug !== featured.slug), all } : staticNewsList();
});

export const resolveNewsArticle = cache(async (slug: string) => {
	const data = await fetchPublicData<{ article?: PublicNewsArticle }>(`/v1/public/news/${encodeURIComponent(slug)}`);
	if (data?.article?.slug) {
		return mapNewsArticle(data.article, getArticle(slug));
	}

	const list = await resolveNewsList();
	return list.all.find((article) => article.slug === slug) ?? getArticle(slug) ?? null;
});

export const resolveHydratedNewsArticles = cache(async () => {
	const list = await resolveNewsList();
	if (list.all === allNewsArticles) return list.all;

	const hydrated = await Promise.all(list.all.map((article) => resolveNewsArticle(article.slug)));
	return hydrated.filter((article): article is NewsArticle => Boolean(article));
});

export async function listNewsSlugs() {
	const list = await resolveNewsList();
	return [...new Set([...list.all.map((article) => article.slug), ...allNewsArticles.map((article) => article.slug)])];
}

export function relatedNewsArticles(articles: NewsArticle[], slug: string, limit = 3) {
	return articles.filter((article) => article.slug !== slug).slice(0, limit);
}
