import type { PublicImage } from "@/lib/api/images";

export type PublicNewsArticle = {
	slug: string;
	title: string;
	summary: string;
	category: string;
	filterGroup?: string;
	publishedOn?: string;
	dateLabel?: string;
	readTime?: string;
	caption?: string | null;
	isFeatured?: boolean;
	featuredImage?: PublicImage | null;
	gallery?: PublicImage[] | null;
	body?: string | null;
};

export type PublicProject = {
	slug: string;
	title: string;
	summary: string;
	category: string;
	location?: string;
	publishedOn?: string;
	dateLabel?: string;
	paragraphs?: string[] | string | null;
	featuredImage?: PublicImage | null;
	gallery?: PublicImage[] | null;
};

export type PublicPerson = {
	slug: string;
	team: string;
	name: string;
	title: string;
	bio?: string;
	highlights?: string[];
	email?: string | null;
	phone?: string | null;
	ward?: string | null;
	sortOrder?: number;
	isLead?: boolean;
	portrait: PublicImage | null;
};

export type PublicWard = {
	slug: string;
	name: string;
	introduction?: string;
	overviewHeading?: string;
	overviewParagraphs?: string[];
	overviewNote?: string | null;
	facilities?: string[];
	projectsEyebrow?: string | null;
	projects?: Array<{
		status?: string;
		category?: string;
		title?: string;
		description?: string;
		meta?: string;
	}>;
	newsStory?: { label: string; title: string } | null;
	concern?: boolean;
	tag?: string | null;
	landmarksBlurb?: string | null;
	sortOrder?: number;
	image?: PublicImage | null;
};

export type PublicDepartment = {
	slug: string;
	title: string;
	description: string;
	email?: string | null;
	phone?: string | null;
	icon?: string;
	group?: string;
	health?: boolean;
	featuredOnHome?: boolean;
	publicHref?: string | null;
	headName?: string | null;
	headRole?: string | null;
	detailHeading?: string | null;
	detailParagraphs?: string[];
	responsibilities?: string[];
	sortOrder?: number;
	image?: PublicImage | null;
};

export type PublicLandmark = {
	slug?: string;
	title: string;
	place?: string;
	group?: string;
	summary: string;
	caption?: string | null;
	sortOrder?: number;
	image?: PublicImage | null;
};

export type PublicPage<TContent = Record<string, unknown>> = {
	key: string;
	label?: string;
	title?: string;
	description?: string;
	content?: TContent;
	coverImage?: PublicImage | null;
};
