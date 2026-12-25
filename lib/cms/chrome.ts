import { cache } from "react";

import { fetchPublicPage } from "@/lib/api/client";
import { homeWards } from "@/lib/content/home";
import { councilSocialLinks, type CouncilSocialLink } from "@/lib/content/social";

import { resolveWards } from "./places";

export type NavLink = {
	href: string;
	label: string;
};

export type NavItem = NavLink | { label: string; children: NavLink[] };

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
			contact?: {
				phone?: { href?: string; label?: string };
				emails?: string[];
				address?: string;
				socialLinks?: CouncilSocialLink[];
			};
		}>("footer"),
		fetchPublicPage<{
			emails?: { general?: string; administrative?: string };
			phones?: Array<{ href: string; label: string }>;
			address?: string;
			socialLinks?: CouncilSocialLink[];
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
			explore: footer?.explore ?? [],
		},
	};
});
