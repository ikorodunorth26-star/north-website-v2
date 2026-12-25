import type { MetadataRoute } from "next";

import { listGallerySlugs } from "@/lib/cms/gallery";
import { listNewsSlugs, resolveNewsList } from "@/lib/cms/news";
import { listDepartmentSlugs, listWardSlugs } from "@/lib/cms/places";
import { listProjectSlugs, resolveProjects } from "@/lib/cms/projects";
import { departmentHref } from "@/lib/content/departments";
import { absoluteUrl, publishedIso } from "@/lib/seo";

const staticRoutes: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
	{ path: "/", changeFrequency: "weekly", priority: 1 },
	{ path: "/about", changeFrequency: "monthly", priority: 0.8 },
	{ path: "/landmarks", changeFrequency: "monthly", priority: 0.7 },
	{ path: "/government/executive-council", changeFrequency: "monthly", priority: 0.8 },
	{ path: "/government/legislative-house", changeFrequency: "monthly", priority: 0.8 },
	{ path: "/government/management-team", changeFrequency: "monthly", priority: 0.7 },
	{ path: "/government/nulge-exco", changeFrequency: "monthly", priority: 0.7 },
	{ path: "/government/departments", changeFrequency: "monthly", priority: 0.7 },
	{ path: "/projects", changeFrequency: "weekly", priority: 0.9 },
	{ path: "/projects/suggest", changeFrequency: "monthly", priority: 0.6 },
	{ path: "/news", changeFrequency: "weekly", priority: 0.9 },
	{ path: "/gallery", changeFrequency: "weekly", priority: 0.8 },
	{ path: "/revenue", changeFrequency: "monthly", priority: 0.8 },
	{ path: "/contact", changeFrequency: "yearly", priority: 0.7 },
	{ path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
	{ path: "/accessibility", changeFrequency: "yearly", priority: 0.3 },
	{ path: "/terms-of-use", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const [newsSlugs, projectSlugs, wardSlugs, departmentSlugs, gallerySlugs, news, projects] = await Promise.all([
		listNewsSlugs(),
		listProjectSlugs(),
		listWardSlugs(),
		listDepartmentSlugs(),
		listGallerySlugs(),
		resolveNewsList(),
		resolveProjects(),
	]);

	const pages = staticRoutes.map((route) => ({
		url: absoluteUrl(route.path),
		changeFrequency: route.changeFrequency,
		priority: route.priority,
	}));

	const newsPages = newsSlugs.map((slug) => {
		const article = news.all.find((item) => item.slug === slug);
		const lastModified = article ? publishedIso(article.date) : undefined;
		return {
			url: absoluteUrl(`/news/${slug}`),
			...(lastModified ? { lastModified } : {}),
			changeFrequency: "monthly" as const,
			priority: 0.7,
		};
	});

	const projectPages = projectSlugs.map((slug) => {
		const project = projects.find((item) => item.slug === slug);
		const lastModified = project ? publishedIso(project.date) : undefined;
		return {
			url: absoluteUrl(`/projects/${slug}`),
			...(lastModified ? { lastModified } : {}),
			changeFrequency: "monthly" as const,
			priority: 0.7,
		};
	});

	const communities = wardSlugs.map((slug) => ({
		url: absoluteUrl(`/communities/${slug}`),
		changeFrequency: "monthly" as const,
		priority: 0.7,
	}));

	const departments = departmentSlugs.map((slug) => ({
		url: absoluteUrl(departmentHref(slug)),
		changeFrequency: "monthly" as const,
		priority: 0.6,
	}));

	const gallery = gallerySlugs.map((slug) => {
		const article = news.all.find((item) => item.slug === slug);
		const lastModified = article ? publishedIso(article.date) : undefined;
		return {
			url: absoluteUrl(`/gallery/${slug}`),
			...(lastModified ? { lastModified } : {}),
			changeFrequency: "monthly" as const,
			priority: 0.6,
		};
	});

	return [...pages, ...projectPages, ...newsPages, ...gallery, ...communities, ...departments];
}
