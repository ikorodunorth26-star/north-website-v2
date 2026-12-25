import { cache } from "react";

import { fetchPublicPage } from "@/lib/api/client";
import { toFigmaAsset, type PublicImage } from "@/lib/api/images";
import { aboutCommunity, aboutHistory, aboutImpact, aboutIntroduction, aboutPage, aboutRelated } from "@/lib/content/about";
import { contactEmails, contactPage, contactPhones, enquiryTopics } from "@/lib/content/contact";
import { departmentDirectory, departmentReach, departmentsPage } from "@/lib/content/departments";
import type { FigmaAsset } from "@/lib/content/figma-assets";
import { homeAnnouncements, homeContent, homeDepartments, homeProjects, homeTeamMembers, homeWards } from "@/lib/content/home";
import { landmarksPage } from "@/lib/content/landmarks";
import { getLegalDocument, type LegalDocument } from "@/lib/content/legal";
import {
	suggestProjectCategories,
	suggestProjectHelp,
	suggestProjectInbox,
	suggestProjectPage,
	suggestProjectSteps,
	suggestProjectTips,
	suggestProjectWards,
} from "@/lib/content/suggest-project";

import { resolveNewsList } from "./news";
import { resolveProjects } from "./projects";
import { resolveWards } from "./places";
import type { PublicPage } from "./types";

type HomePageContent = {
	hero?: {
		headline?: string;
		description?: string;
		cta?: string;
		ctaHref?: string;
		imageUrl?: string;
		imageAlt?: string;
		imageClassName?: string;
	};
	editorialSlides?: Array<{
		headline?: string;
		description?: string;
		cta?: string;
		href?: string;
		imageUrl?: string;
		imageAlt?: string;
		imageClassName?: string;
	}>;
	projects?: { eyebrow?: string; title?: string; description?: string; cta?: string };
	departments?: { eyebrow?: string; title?: string; description?: string; cta?: string };
	announcements?: { eyebrow?: string; title?: string; description?: string; cta?: string };
	chairman?: { eyebrow?: string; title?: string; paragraphs?: string[]; cta?: string };
	wards?: { eyebrow?: string; title?: string; description?: string };
	team?: { eyebrow?: string; title?: string; description?: string; cta?: string };
	map?: { eyebrow?: string; title?: string; description?: string; cta?: string };
	wardCards?: Array<{
		code?: string;
		name?: string;
		tag?: string;
		landmarks?: string;
		href?: string;
		imageUrl?: string;
	}>;
	teamCards?: Array<{
		href?: string;
		name?: string;
		role?: string;
		imageUrl?: string;
		portraitMode?: "cutout" | "photo";
	}>;
	featuredDepartments?: Array<{
		href?: string;
		icon?: "landmark" | "wallet" | "heartPulse";
		title?: string;
		category?: string;
		description?: string;
		responsibleLead?: string;
	}>;
	announcementLinks?: Array<{ href?: string; title?: string; summary?: string }>;
};

function imageFromUrl(url: string | undefined, alt: string, fallback: FigmaAsset): FigmaAsset {
	if (!url) return fallback;
	return { src: url, width: fallback.width, height: fallback.height, alt: alt || fallback.alt };
}

function asImage(value: unknown, fallback: FigmaAsset): FigmaAsset {
	if (!value || typeof value !== "object") return fallback;
	return toFigmaAsset(value as PublicImage, fallback.alt, fallback);
}

export const resolveHomeContent = cache(async () => {
	const [page, projects, news, wards] = await Promise.all([
		fetchPublicPage<HomePageContent>("home"),
		resolveProjects(),
		resolveNewsList(),
		resolveWards(),
	]);
	const content = page?.content;

	const hero = {
		...homeContent.hero,
		headline: content?.hero?.headline || homeContent.hero.headline,
		description: content?.hero?.description || homeContent.hero.description,
		cta: content?.hero?.cta || homeContent.hero.cta,
		ctaHref: content?.hero?.ctaHref || homeContent.hero.ctaHref,
		image: imageFromUrl(content?.hero?.imageUrl, content?.hero?.imageAlt || homeContent.hero.image.alt, homeContent.hero.image),
		imageClassName: content?.hero?.imageClassName || homeContent.hero.imageClassName,
	};

	const editorialSlides =
		content?.editorialSlides?.length
			? content.editorialSlides.map((slide, index) => {
					const fallback = homeContent.editorialSlides[index] ?? homeContent.editorialSlides[0];
					return {
						headline: slide.headline || fallback.headline,
						description: slide.description || fallback.description,
						cta: slide.cta || fallback.cta,
						href: slide.href || fallback.href,
						image: imageFromUrl(slide.imageUrl, slide.imageAlt || fallback.image.alt, fallback.image),
						imageClassName: slide.imageClassName || fallback.imageClassName,
					};
				})
			: [...homeContent.editorialSlides];

	const liveProjects = projects.map((project) => ({
		title: project.title,
		description: project.summary,
		date: project.date,
		category: project.category,
		image: project.image,
		href: `/projects/${project.slug}`,
	}));

	const liveAnnouncements = news.all.map((article) => ({
		title: article.title,
		summary: article.summary,
		image: article.image,
		href: `/news/${article.slug}`,
	}));

	const wardCards =
		content?.wardCards?.length
			? content.wardCards.map((card, index) => {
					const fallback = homeWards[index] ?? homeWards[0];
					return {
						code: (card.code as (typeof homeWards)[number]["code"]) || fallback.code,
						name: card.name || fallback.name,
						tag: card.tag || fallback.tag,
						landmarks: card.landmarks || fallback.landmarks,
						image: imageFromUrl(card.imageUrl, card.name || fallback.name, fallback.image),
						href: card.href || fallback.href,
					};
				})
			: wards.map((ward, index) => {
					const fallback = homeWards.find((item) => item.name === ward.name) ?? homeWards[index] ?? homeWards[0];
					return {
						code: ward.code,
						name: ward.name,
						tag: fallback.tag,
						landmarks: fallback.landmarks,
						image: ward.image,
						href: `/communities/${ward.slug}`,
					};
				});

	const teamCards =
		content?.teamCards?.length
			? content.teamCards.map((card, index) => {
					const fallback = homeTeamMembers[index] ?? homeTeamMembers[0];
					return {
						name: card.name || fallback.name,
						role: card.role || fallback.role,
						image: imageFromUrl(card.imageUrl, card.name || fallback.name, fallback.image),
						portraitMode: card.portraitMode || fallback.portraitMode,
						href: fallback.href.startsWith("/government/people/") ? fallback.href : card.href || fallback.href,
					};
				})
			: homeTeamMembers;

	const featuredDepartments =
		content?.featuredDepartments?.length
			? content.featuredDepartments.map((department, index) => {
					const fallback = homeDepartments[index] ?? homeDepartments[0];
					return {
						title: department.title || fallback.title,
						description: department.description || fallback.description,
						responsibleLead: department.responsibleLead || fallback.responsibleLead,
						category: department.category || fallback.category,
						icon: department.icon || fallback.icon,
						href: department.href || fallback.href,
					};
				})
			: homeDepartments;

	return {
		hero,
		editorialSlides,
		projects: liveProjects.length ? liveProjects : homeProjects,
		announcements: liveAnnouncements.length ? liveAnnouncements : homeAnnouncements,
		departments: featuredDepartments,
		wards: wardCards.length ? wardCards : homeWards,
		team: teamCards.length >= 2 ? teamCards : homeTeamMembers,
		copy: {
			projects: { ...homeContent.projects, ...content?.projects },
			departments: { ...homeContent.departments, ...content?.departments },
			announcements: { ...homeContent.announcements, ...content?.announcements },
			chairman: {
				...homeContent.chairman,
				...content?.chairman,
				paragraphs: content?.chairman?.paragraphs?.length ? content.chairman.paragraphs : [...homeContent.chairman.paragraphs],
			},
			wards: { ...homeContent.wards, ...content?.wards },
			team: { ...homeContent.team, ...content?.team },
			map: { ...homeContent.map, ...content?.map },
		},
	};
});

export const resolveAboutContent = cache(async () => {
	const page = await fetchPublicPage<{
		introduction?: { heading?: string; paragraphs?: string[]; caption?: string; imageUrl?: string; image?: PublicImage };
		impact?: typeof aboutImpact;
		history?: typeof aboutHistory;
		community?: { heading?: string; paragraphs?: string[]; cta?: string; href?: string; imageUrl?: string; image?: PublicImage };
		related?: typeof aboutRelated;
	}>("about");

	const content = page?.content;
	return {
		page: {
			label: page?.label || aboutPage.label,
			title: page?.title || aboutPage.title,
			description: page?.description || aboutPage.description,
		},
		introduction: {
			heading: content?.introduction?.heading || aboutIntroduction.heading,
			paragraphs: content?.introduction?.paragraphs?.length ? content.introduction.paragraphs : aboutIntroduction.paragraphs,
			caption: content?.introduction?.caption || aboutIntroduction.caption,
			image: content?.introduction?.imageUrl
				? imageFromUrl(content.introduction.imageUrl, aboutIntroduction.image.alt, aboutIntroduction.image)
				: asImage(content?.introduction?.image, aboutIntroduction.image),
		},
		impact: content?.impact?.stats?.length ? { ...aboutImpact, ...content.impact } : aboutImpact,
		history: content?.history?.chapters?.length ? { ...aboutHistory, ...content.history } : aboutHistory,
		community: {
			heading: content?.community?.heading || aboutCommunity.heading,
			paragraphs: content?.community?.paragraphs?.length ? content.community.paragraphs : aboutCommunity.paragraphs,
			cta: content?.community?.cta || aboutCommunity.cta,
			href: content?.community?.href || aboutCommunity.href,
			image: content?.community?.imageUrl
				? imageFromUrl(content.community.imageUrl, aboutCommunity.image.alt, aboutCommunity.image)
				: asImage(content?.community?.image, aboutCommunity.image),
		},
		related: content?.related?.links?.length ? { ...aboutRelated, ...content.related } : aboutRelated,
	};
});

export const resolveContactContent = cache(async () => {
	const [page, site] = await Promise.all([
		fetchPublicPage<{
			emails?: { general?: string; administrative?: string };
			phones?: Array<{ href: string; label: string }>;
			enquiryTopics?: string[];
		}>("contact"),
		fetchPublicPage<{ officeHours?: string; address?: string }>("site_config"),
	]);

	return {
		page: {
			label: page?.label || contactPage.label,
			title: page?.title || contactPage.title,
			description: page?.description || contactPage.description,
		},
		phones: page?.content?.phones?.length ? page.content.phones : [...contactPhones],
		emails: {
			general: page?.content?.emails?.general || contactEmails.general,
			administrative: page?.content?.emails?.administrative || contactEmails.administrative,
		},
		enquiryTopics: page?.content?.enquiryTopics?.length ? page.content.enquiryTopics : [...enquiryTopics],
		officeHours: site?.content?.officeHours || "Monday – Friday, 8:00am – 4:00pm",
		address: site?.content?.address || "Ikorodu North, Lagos State",
	};
});

export const resolveSuggestProjectContent = cache(async () => {
	const page = await fetchPublicPage<{
		steps?: Array<{ number: string; title: string; text: string }>;
		tips?: string[];
		help?: { title: string; rows: Array<{ label: string; value: string }> };
		inbox?: string;
		wards?: string[];
		categories?: string[];
	}>("suggest_project");

	return {
		page: {
			label: page?.label || suggestProjectPage.label,
			title: page?.title || suggestProjectPage.title,
			description: page?.description || suggestProjectPage.description,
		},
		steps: page?.content?.steps?.length ? page.content.steps : [...suggestProjectSteps],
		tips: page?.content?.tips?.length ? page.content.tips : [...suggestProjectTips],
		help: page?.content?.help ?? suggestProjectHelp,
		inbox: page?.content?.inbox || suggestProjectInbox,
		wards: page?.content?.wards?.length ? page.content.wards : [...suggestProjectWards],
		categories: page?.content?.categories?.length ? page.content.categories : [...suggestProjectCategories],
	};
});

export const resolveDepartmentsPageContent = cache(async () => {
	const page = await fetchPublicPage<{
		directory?: typeof departmentDirectory;
		reach?: typeof departmentReach;
	}>("departments");

	return {
		page: {
			label: page?.label || departmentsPage.label,
			title: page?.title || departmentsPage.title,
			description: page?.description || departmentsPage.description,
		},
		directory: page?.content?.directory ? { ...departmentDirectory, ...page.content.directory } : departmentDirectory,
		reach: page?.content?.reach ? { ...departmentReach, ...page.content.reach } : departmentReach,
	};
});

export const resolvePageIntro = cache(
	async (key: string, fallback: { label: string; title: string; description: string }) => {
		const page = await fetchPublicPage(key);
		return {
			label: page?.label || fallback.label,
			title: page?.title || fallback.title,
			description: page?.description || fallback.description,
		};
	},
);

export const resolveLandmarksPage = cache(async () => {
	return resolvePageIntro("landmarks", landmarksPage);
});

export async function resolveLegalDocument(slug: LegalDocument["slug"]) {
	const fallback = getLegalDocument(slug);
	const page = (await fetchPublicPage<{ documents?: Record<string, LegalDocument> } | LegalDocument>("legal")) as PublicPage<
		{ documents?: Record<string, LegalDocument> } & Partial<LegalDocument>
	> | null;
	if (!page?.content) return fallback;

	const fromMap = page.content.documents?.[slug] ?? (page.content as Record<string, LegalDocument | undefined>)[slug];
	if (fromMap?.sections?.length) return { ...fallback, ...fromMap, slug };

	if (page.content.slug === slug && page.content.sections?.length) {
		return { ...fallback, ...page.content, slug };
	}

	return fallback;
}

type RevenuePageContent = {
	hero?: { kicker?: string; heading?: string; description?: string };
	officeEmail?: string;
	lookupTabs?: Array<{ id?: string; label?: string; placeholder?: string }>;
	actions?: Array<{ intent?: string; title?: string; description?: string }>;
	steps?: Array<{ label?: string; title?: string; description?: string }>;
	questions?: Array<{ question?: string; answer?: string }>;
};

export const resolveRevenuePage = cache(async () => {
	const page = await fetchPublicPage<RevenuePageContent>("revenue");
	const content = page?.content;
	return {
		heroKicker: content?.hero?.kicker || "Official Revenue Portal",
		heroHeading: content?.hero?.heading || page?.title || "Pay your levies and fees online, simply and securely.",
		heroDescription:
			content?.hero?.description ||
			page?.description ||
			"Pay a demand notice, check what you owe or confirm a receipt is genuine, all in one place for Ikorodu North LCDA.",
		officeEmail: content?.officeEmail || undefined,
		lookupTabs: content?.lookupTabs,
		actions: content?.actions,
		steps: content?.steps,
		questions: content?.questions,
	};
});
