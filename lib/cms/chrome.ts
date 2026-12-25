import { cache } from "react";

import { fetchPublicPage } from "@/lib/api/client";
import { mergeCopy } from "@/lib/cms/copy";
import { homeWards } from "@/lib/content/home";
import { personProfileCopy } from "@/lib/content/people";
import { relatedWorkLabels } from "@/lib/content/relations";
import { councilSocialLinks, type CouncilSocialLink } from "@/lib/content/social";
import { wardLabels } from "@/lib/content/wards";
import { siteDescription, siteLegalName, siteName } from "@/lib/seo";

import { resolveWards } from "./places";

export type NavLink = {
	href: string;
	label: string;
};

export type NavItem = NavLink | { label: string; children: NavLink[] };

const footerGovernmentLinks: NavLink[] = [
	{ href: "/government/executive-council", label: "Executive Council" },
	{ href: "/government/legislative-house", label: "Legislative Members" },
	{ href: "/government/management-team", label: "Management Team" },
	{ href: "/government/nulge-exco", label: "NULGE Exco" },
	{ href: "/government/departments", label: "Departments" },
];

const footerExploreLinks: NavLink[] = [
	{ href: "/about", label: "About & History" },
	{ href: "/landmarks", label: "Landmarks & culture" },
	{ href: "/projects", label: "Projects" },
	{ href: "/news", label: "News" },
	{ href: "/gallery", label: "Gallery" },
	{ href: "/contact", label: "Contact" },
];

const governmentLinks: NavLink[] = [
	{ href: "/about", label: "About & History" },
	{ href: "/landmarks", label: "Landmarks & culture" },
	{ href: "/government/executive-council", label: "Executive Council" },
	{ href: "/government/legislative-house", label: "Legislative Members" },
	{ href: "/government/management-team", label: "Management Team" },
	{ href: "/government/nulge-exco", label: "NULGE Exco" },
	{ href: "/government/departments", label: "Departments" },
	{ href: "/projects", label: "Projects" },
];

function wardLinksFrom(wards: Array<{ href?: string; slug?: string; code: string; name: string }>): NavLink[] {
	return wards.map((ward) => ({
		href: ward.href || `/communities/${ward.slug}`,
		label: `${ward.code} · ${ward.name}`,
	}));
}

function defaultNavigation(wardLinks: NavLink[]): NavItem[] {
	return [
		{ href: "/", label: "Home" },
		{ label: "Government", children: governmentLinks },
		{ label: "Wards", children: wardLinks },
		{ href: "/revenue", label: "Services" },
		{ href: "/news", label: "News" },
		{ href: "/contact", label: "Contact" },
	];
}

function isNavLink(value: unknown): value is NavLink {
	return Boolean(value && typeof value === "object" && "href" in value && "label" in value);
}

function readFooterLinks(value: unknown, fallback: NavLink[], rejectLegacyExplore = false): NavLink[] {
	const links = Array.isArray(value) ? value.filter(isNavLink) : [];
	if (!links.length) return fallback;
	if (
		rejectLegacyExplore &&
		links.some((link) => link.href === "/government/executive-council") &&
		!links.some((link) => link.href === "/gallery")
	) {
		return fallback;
	}
	return links;
}

function parseNavItem(value: unknown): NavItem | null {
	if (!value || typeof value !== "object") return null;
	if ("children" in value && Array.isArray((value as { children: unknown }).children) && "label" in value) {
		const children = (value as { children: unknown[] }).children.filter(isNavLink);
		return children.length ? { label: String((value as { label: unknown }).label), children } : null;
	}
	return isNavLink(value) ? value : null;
}

export const resolveSiteChrome = cache(async () => {
	const [navigationPage, footerPage, siteConfig, wards] = await Promise.all([
		fetchPublicPage<{ primary?: unknown[] }>("navigation"),
		fetchPublicPage<{
			headline?: string;
			tagline?: string;
			copyrightName?: string;
			cta?: { href?: string; label?: string };
			legal?: NavLink[];
			explore?: NavLink[];
			government?: NavLink[];
			contact?: {
				phone?: { href?: string; label?: string };
				emails?: string[];
				address?: string;
				socialLinks?: CouncilSocialLink[];
			};
			governmentHeading?: string;
			wardsHeading?: string;
			exploreHeading?: string;
			contactHeading?: string;
			followLabel?: string;
		}>("footer"),
		fetchPublicPage<{
			emails?: { general?: string; administrative?: string };
			phones?: Array<{ href: string; label: string }>;
			address?: string;
			socialLinks?: CouncilSocialLink[];
			profileCopy?: Record<string, string>;
			relatedWork?: Record<string, string>;
			wardCopy?: Record<string, string>;
			seo?: Record<string, string>;
		}>("site_config"),
		resolveWards(),
	]);

	const wardLinks = wardLinksFrom(
		wards.length
			? wards.map((ward) => ({ slug: ward.slug, code: ward.code, name: ward.name }))
			: homeWards.map((ward) => ({ href: ward.href, code: ward.code, name: ward.name })),
	);

	const parsedNav = (navigationPage?.content?.primary ?? []).map(parseNavItem).filter((item): item is NavItem => Boolean(item));
	const navigation = parsedNav.length ? parsedNav : defaultNavigation(wardLinks);
	if (!navigation.some((item) => "children" in item && item.label === "Wards")) {
		const governmentIndex = navigation.findIndex((item) => "children" in item && item.label === "Government");
		navigation.splice(governmentIndex >= 0 ? governmentIndex + 1 : 1, 0, { label: "Wards", children: wardLinks });
	}

	const footer = footerPage?.content;
	const emails = footer?.contact?.emails?.length
		? footer.contact.emails
		: [siteConfig?.content?.emails?.general, siteConfig?.content?.emails?.administrative].filter((value): value is string => Boolean(value));

	return {
		navigation,
		wardLinks,
		socialLinks: footer?.contact?.socialLinks?.length
			? footer.contact.socialLinks
			: siteConfig?.content?.socialLinks?.length
				? siteConfig.content.socialLinks
				: councilSocialLinks,
		footer: {
			headline: footer?.headline || "A stronger community\nstarts with all of us.",
			tagline: footer?.tagline || "Working together for a cleaner, safer and more prosperous Ikorodu North.",
			copyrightName: footer?.copyrightName || "Ikorodu North LCDA",
			ctaHref: footer?.cta?.href || "/contact",
			ctaLabel: footer?.cta?.label || "Get in touch",
			legal: footer?.legal?.length
				? footer.legal
				: [
						{ href: "/privacy-policy", label: "Privacy policy" },
						{ href: "/accessibility", label: "Accessibility" },
						{ href: "/terms-of-use", label: "Terms of use" },
					],
			emails: emails.length ? emails : ["info@ikorodunorthlcda.lg.gov.ng", "admin@ikorodunorthlcda.lg.gov.ng"],
			phone: footer?.contact?.phone?.label
				? { href: footer.contact.phone.href || "tel:+2348165442373", label: footer.contact.phone.label }
				: siteConfig?.content?.phones?.[0] || { href: "tel:+2348165442373", label: "+234 816 544 2373" },
			address: footer?.contact?.address || siteConfig?.content?.address || "Ikorodu North, Lagos State",
			explore: readFooterLinks(footer?.explore, footerExploreLinks, true),
			government: readFooterLinks(footer?.government, footerGovernmentLinks),
			governmentHeading: footer?.governmentHeading || "Government",
			wardsHeading: footer?.wardsHeading || "Wards",
			exploreHeading: footer?.exploreHeading || "Explore",
			contactHeading: footer?.contactHeading || "Contact the council",
			followLabel: footer?.followLabel || "Follow us",
		},
		wardCopy: mergeCopy(
			{
				back: wardLabels.back,
				pill: wardLabels.pill,
				overviewEyebrow: wardLabels.overviewEyebrow,
				facilitiesTitle: wardLabels.facilitiesTitle,
				projectsTitle: wardLabels.projectsTitle,
				projectsDescription: wardLabels.projectsDescription,
				projectsCta: wardLabels.projectsCta,
				projectCta: wardLabels.projectCta,
				newsEyebrow: wardLabels.newsEyebrow,
				newsEmptyTitle: wardLabels.newsEmptyTitle,
				newsEmptyDescription: wardLabels.newsEmptyDescription,
				newsCta: wardLabels.newsCta,
				storyCta: wardLabels.storyCta,
				concernDescription: wardLabels.concernDescription,
				concernCta: wardLabels.concernCta,
			},
			siteConfig?.content?.wardCopy,
		),
		seo: mergeCopy(
			{
				siteName,
				siteLegalName,
				siteDescription,
			},
			siteConfig?.content?.seo,
		),
		profileCopy: mergeCopy(
			{
				label: personProfileCopy.label,
				biographyHeading: "Biography",
				highlightsHeading: personProfileCopy.highlightsHeading,
				contactHeading: personProfileCopy.contactHeading,
				emailLabel: "Email",
				phoneLabel: "Phone",
				contactEmpty: "Contact details will appear here when published.",
				backLabel: personProfileCopy.backLabel,
				viewProfile: personProfileCopy.viewProfile,
				departmentLabel: personProfileCopy.departmentLabel,
			},
			siteConfig?.content?.profileCopy,
		),
		relatedWork: mergeCopy(
			{
				...relatedWorkLabels,
				wardEyebrow: "On the ground",
			},
			siteConfig?.content?.relatedWork,
		),
	};
});
