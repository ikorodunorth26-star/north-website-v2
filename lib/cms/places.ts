import { cache } from "react";

import { fetchPublicData, fetchPublicPage } from "@/lib/api/client";
import { toFigmaAsset } from "@/lib/api/images";
import {
	councilDepartments,
	departmentIcons,
	getDepartment,
	type CouncilDepartment,
	type DepartmentIcon,
} from "@/lib/content/departments";
import { cultureNotes, landmarkGroups, landmarks, type Landmark, type LandmarkGroup } from "@/lib/content/landmarks";
import { personPhoneHref } from "@/lib/content/people";
import { getWard, wards, type WardProjectStatus, type WardRecord } from "@/lib/content/wards";

import type { PublicDepartment, PublicLandmark, PublicWard } from "./types";

const WARD_CODES = ["E1", "E2", "E3", "E4", "B3"] as const;
const LANDMARK_GROUPS = ["administration", "learning", "industry", "tradition", "movement", "community"] as const;
const PROJECT_STATUSES = ["Completed", "Ongoing", "Planned"] as const;

function isWardCode(value: string | null | undefined): value is WardRecord["code"] {
	return WARD_CODES.some((code) => code === value);
}

function parseWardName(name: string, fallback?: WardRecord) {
	const match = name.match(/^(B3|E[1-4])\s*[-·]\s*(.+)$/i);
	if (match) {
		return { code: match[1].toUpperCase() as WardRecord["code"], name: match[2].trim() };
	}
	return { code: fallback?.code ?? "B3", name: fallback?.name ?? name };
}

function isProjectStatus(value: string | undefined): value is WardProjectStatus {
	return PROJECT_STATUSES.some((status) => status === value);
}

function isLandmarkGroup(value: string | undefined): value is LandmarkGroup {
	return LANDMARK_GROUPS.some((group) => group === value);
}

function isDepartmentIcon(value: string | undefined): value is DepartmentIcon {
	return Boolean(value && value in departmentIcons);
}

function pageTitleFromDepartment(title: string, fallback?: CouncilDepartment) {
	if (fallback?.pageTitle) return fallback.pageTitle;
	return title.replace(" & ", " &\n");
}

export function mapWard(ward: PublicWard, fallback?: WardRecord): WardRecord {
	const parsed = parseWardName(ward.name, fallback);
	const code = isWardCode(ward.tag) ? ward.tag : parsed.code;
	const projects = (ward.projects ?? [])
		.filter((project) => project.title)
		.map((project) => ({
			status: isProjectStatus(project.status) ? project.status : "Ongoing",
			category: project.category || "Community",
			title: project.title || "",
			description: project.description || "",
			meta: project.meta || "",
		}));

	return {
		slug: ward.slug,
		code,
		name: parsed.name,
		image: toFigmaAsset(ward.image, parsed.name, fallback?.image),
		introduction: ward.introduction || fallback?.introduction || "",
		overviewHeading: ward.overviewHeading || fallback?.overviewHeading || "",
		overviewParagraphs: ward.overviewParagraphs?.length ? ward.overviewParagraphs : (fallback?.overviewParagraphs ?? []),
		overviewNote: ward.overviewNote ?? fallback?.overviewNote,
		facilities: ward.facilities?.length ? ward.facilities : (fallback?.facilities ?? []),
		projectsEyebrow: ward.projectsEyebrow ?? fallback?.projectsEyebrow,
		projects: projects.length ? projects : (fallback?.projects ?? []),
		projectsEmpty: fallback?.projectsEmpty,
		newsStory: ward.newsStory ?? fallback?.newsStory,
		concern: ward.concern ?? fallback?.concern,
	};
}

function publishedDepartmentPhone(phone: string | null | undefined, fallback?: CouncilDepartment) {
	const stored = phone?.trim();
	if (!stored) return fallback?.phone;
	const digits = stored.replace(/\([^)]*\)/g, "").replace(/\D/g, "");
	const chairmanDesk = digits === "2348165442373" || digits === "08165442373";
	if (chairmanDesk && fallback?.phone !== stored) return fallback?.phone;
	return stored;
}

export function mapDepartment(department: PublicDepartment, fallback?: CouncilDepartment): CouncilDepartment {
	const phone = publishedDepartmentPhone(department.phone, fallback);
	const headPhone = phone || fallback?.head.phone;

	return {
		slug: department.slug,
		title: department.title,
		pageTitle: pageTitleFromDepartment(department.title, fallback),
		description: department.description,
		email: department.email || fallback?.email || "",
		phone,
		phoneHref: phone ? personPhoneHref(phone) : fallback?.phoneHref,
		icon: isDepartmentIcon(department.icon) ? department.icon : (fallback?.icon ?? "landmark"),
		group: department.group === "unit" ? "unit" : "department",
		health: department.health ?? fallback?.health,
		paragraphs: department.detailParagraphs?.length ? department.detailParagraphs : (fallback?.paragraphs ?? [department.description]),
		responsibilities: department.responsibilities?.length ? department.responsibilities : (fallback?.responsibilities ?? []),
		detailHeading: department.detailHeading || undefined,
		head: {
			name: department.headName || fallback?.head.name || "Head of Department",
			role: department.headRole || fallback?.head.role || "Head of Department",
			leadLabel: fallback?.head.leadLabel || (department.headRole ? `Headed by ${department.headRole}` : "Head of Department"),
			image: fallback?.head.image,
			phone: headPhone,
			phoneHref: headPhone ? personPhoneHref(headPhone) : fallback?.head.phoneHref,
		},
	};
}

export function mapLandmark(landmark: PublicLandmark, fallback?: Landmark): Landmark {
	const image = landmark.image
		? {
				...toFigmaAsset(landmark.image, landmark.title, fallback?.image),
				caption: landmark.caption ?? fallback?.image?.caption,
			}
		: fallback?.image;

	return {
		title: landmark.title,
		place: landmark.place || fallback?.place || "",
		group: isLandmarkGroup(landmark.group) ? landmark.group : (fallback?.group ?? "community"),
		summary: landmark.summary,
		image,
	};
}

export const resolveWards = cache(async () => {
	const data = await fetchPublicData<{ wards?: PublicWard[] }>("/v1/public/wards");
	const remote = data?.wards ?? [];
	if (!remote.length) return wards;
	return [...remote]
		.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
		.map((ward) => mapWard(ward, getWard(ward.slug)));
});

export const resolveWard = cache(async (slug: string) => {
	const data = await fetchPublicData<{ ward?: PublicWard }>(`/v1/public/wards/${encodeURIComponent(slug)}`);
	if (data?.ward?.slug) return mapWard(data.ward, getWard(slug));
	const list = await resolveWards();
	return list.find((ward) => ward.slug === slug) ?? getWard(slug) ?? null;
});

export const resolveDepartments = cache(async () => {
	const data = await fetchPublicData<{ departments?: PublicDepartment[] }>("/v1/public/departments");
	const remote = data?.departments ?? [];
	if (!remote.length) return councilDepartments;
	return [...remote]
		.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
		.map((department) => mapDepartment(department, getDepartment(department.slug)));
});

export const resolveDepartment = cache(async (slug: string) => {
	const data = await fetchPublicData<{ department?: PublicDepartment }>(`/v1/public/departments/${encodeURIComponent(slug)}`);
	if (data?.department?.slug) return mapDepartment(data.department, getDepartment(slug));
	const list = await resolveDepartments();
	return list.find((department) => department.slug === slug) ?? getDepartment(slug) ?? null;
});

type LandmarksPageContent = {
	groups?: Array<{ label?: string; value?: string }>;
	cultureNotes?: Array<{ eyebrow?: string; title?: string; paragraphs?: string[] }>;
	listEyebrow?: string;
	listTitle?: string;
	cultureEyebrow?: string;
	cultureTitle?: string;
};

function readCultureNotes(value: LandmarksPageContent["cultureNotes"]) {
	const notes = (value ?? [])
		.filter((note) => note.title || note.paragraphs?.length)
		.map((note) => ({
			eyebrow: note.eyebrow || "",
			title: note.title || "",
			paragraphs: note.paragraphs?.filter(Boolean) ?? [],
		}));
	return notes.length ? notes : cultureNotes;
}

export const resolveLandmarks = cache(async () => {
	const [data, page] = await Promise.all([
		fetchPublicData<{ landmarks?: PublicLandmark[] }>("/v1/public/landmarks"),
		fetchPublicPage<LandmarksPageContent>("landmarks"),
	]);
	const remote = data?.landmarks ?? [];
	const groups = (page?.content?.groups ?? [])
		.filter((group) => group.label && group.value)
		.map((group) => ({ label: group.label || "", value: group.value || "" }));
	return {
		landmarks: remote.length
			? [...remote]
					.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
					.map((landmark) =>
						mapLandmark(
							landmark,
							landmarks.find((item) => item.title === landmark.title) ??
								landmarks.find((item) => item.place === landmark.place && item.group === landmark.group),
						),
					)
			: landmarks,
		cultureNotes: readCultureNotes(page?.content?.cultureNotes),
		groups: groups.length ? groups : [...landmarkGroups],
		listEyebrow: page?.content?.listEyebrow || "Landmarks",
		listTitle: page?.content?.listTitle || "Places residents know by name.",
		cultureEyebrow: page?.content?.cultureEyebrow || "Culture",
		cultureTitle: page?.content?.cultureTitle || "Customs still kept in the wards.",
	};
});

export async function listWardSlugs() {
	const list = await resolveWards();
	return [...new Set([...list.map((ward) => ward.slug), ...wards.map((ward) => ward.slug)])];
}

export async function listDepartmentSlugs() {
	const list = await resolveDepartments();
	return [...new Set([...list.map((department) => department.slug), ...councilDepartments.map((department) => department.slug)])];
}
