import { cache } from "react";

import { fetchPublicData } from "@/lib/api/client";
import { plainParagraphs } from "@/lib/api/html";
import { toFigmaAsset, toFigmaAssets } from "@/lib/api/images";
import { getProject, projects, type CouncilProject } from "@/lib/content/projects";

import type { PublicProject } from "./types";

function mapProject(project: PublicProject, fallback?: CouncilProject): CouncilProject {
	const gallery = toFigmaAssets(project.gallery, project.title);
	const paragraphs = plainParagraphs(project.paragraphs);

	return {
		slug: project.slug,
		title: project.title,
		summary: project.summary,
		date: project.dateLabel || fallback?.date || project.publishedOn || "",
		location: project.location || fallback?.location || "",
		category: project.category || fallback?.category || "",
		image: toFigmaAsset(project.featuredImage, project.title, fallback?.image),
		gallery: gallery.length ? gallery : (fallback?.gallery ?? []),
		paragraphs: paragraphs.length ? paragraphs : (fallback?.paragraphs ?? [project.summary]),
		wards: fallback?.wards,
		departments: fallback?.departments,
	};
}

export const resolveProjects = cache(async () => {
	const data = await fetchPublicData<{ projects?: PublicProject[] }>("/v1/public/projects?limit=48");
	const remote = data?.projects ?? [];
	if (!remote.length) return projects;
	return remote.map((project) => mapProject(project, getProject(project.slug)));
});

export const resolveProject = cache(async (slug: string) => {
	const data = await fetchPublicData<{ project?: PublicProject }>(`/v1/public/projects/${encodeURIComponent(slug)}`);
	if (data?.project?.slug) {
		return mapProject(data.project, getProject(slug));
	}

	const list = await resolveProjects();
	return list.find((project) => project.slug === slug) ?? getProject(slug) ?? null;
});

export async function listProjectSlugs() {
	const list = await resolveProjects();
	return [...new Set([...list.map((project) => project.slug), ...projects.map((project) => project.slug)])];
}

export function relatedProjects(items: CouncilProject[], slug: string) {
	return items.filter((project) => project.slug !== slug);
}
