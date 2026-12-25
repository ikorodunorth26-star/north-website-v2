import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";

import { CouncilWordmark, SocialLinks, TypewriterText } from "@/components/reususables/site";
import { figmaAssets } from "@/lib/content/figma-assets";
import { homeWards } from "@/lib/content/home";
import type { CouncilSocialLink } from "@/lib/content/social";
import { getCurrentYear } from "@/lib/helper";

const governmentLinks = [
	{ href: "/government/executive-council", label: "Executive Council" },
	{ href: "/government/legislative-house", label: "Legislative Members" },
	{ href: "/government/management-team", label: "Management Team" },
	{ href: "/government/nulge-exco", label: "NULGE Exco" },
	{ href: "/government/departments", label: "Departments" },
];

const defaultWardLinks = homeWards.map((ward) => ({
	href: ward.href,
	label: `${ward.code} · ${ward.name}`,
}));

const exploreLinks = [
	{ href: "/about", label: "About & History" },
	{ href: "/landmarks", label: "Landmarks & culture" },
	{ href: "/projects", label: "Projects" },
	{ href: "/news", label: "News" },
	{ href: "/gallery", label: "Gallery" },
	{ href: "/contact", label: "Contact" },
];

const defaultLegalLinks = [
	{ href: "/privacy-policy", label: "Privacy policy" },
	{ href: "/accessibility", label: "Accessibility" },
	{ href: "/terms-of-use", label: "Terms of use" },
];

type FooterProps = {
	headline?: string;
	tagline?: string;
	copyrightName?: string;
	ctaHref?: string;
	ctaLabel?: string;
	legal?: Array<{ href: string; label: string }>;
	wardLinks?: Array<{ href: string; label: string }>;
	emails?: string[];
	phone?: { href: string; label: string };
	address?: string;
	socialLinks?: CouncilSocialLink[];
	governmentLinks?: Array<{ href: string; label: string }>;
	exploreLinks?: Array<{ href: string; label: string }>;
	governmentHeading?: string;
	wardsHeading?: string;
	exploreHeading?: string;
	contactHeading?: string;
	followLabel?: string;
};

const Footer = ({
	headline = "A stronger community\nstarts with all of us.",
	tagline = "Working together for a cleaner, safer and more prosperous Ikorodu North.",
	copyrightName = "Ikorodu North LCDA",
	ctaHref = "/contact",
	ctaLabel = "Get in touch",
	legal = defaultLegalLinks,
	wardLinks = defaultWardLinks,
	emails = ["info@ikorodunorthlcda.lg.gov.ng", "admin@ikorodunorthlcda.lg.gov.ng"],
	phone = { href: "tel:+2348165442373", label: "+234 816 544 2373" },
	address = "Ikorodu North, Lagos State",
	socialLinks,
	governmentLinks: governmentMenu = governmentLinks,
	exploreLinks: exploreMenu = exploreLinks,
	governmentHeading = "Government",
	wardsHeading = "Wards",
	exploreHeading = "Explore",
	contactHeading = "Contact the council",
	followLabel = "Follow us",
}: FooterProps) => {
	return (
		<footer className="relative isolate overflow-hidden bg-council-dark text-council-cream">
			<div aria-hidden="true" className="absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-[#1f5243]/45 via-[#173f35]/20 to-transparent" />
			<div className="relative z-10 mx-auto w-full max-w-council px-5 pb-8 pt-16 md:px-10 lg:pb-6 lg:pt-16 min-[1408px]:px-0">
				<div className="flex flex-col gap-8 pb-10 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
					<div className="max-w-[760px]">
						<TypewriterText
							as="h2"
							text={headline}
							className="whitespace-pre-line text-[30px] font-medium leading-9 tracking-[-0.4px] sm:text-[34px] sm:leading-10 md:text-[40px] md:leading-[46px] lg:text-[52px] lg:leading-[58px] lg:tracking-[-1.5px]"
						/>
					</div>
					<Link
						href={ctaHref}
						className="inline-flex w-fit items-center gap-2.5 rounded-[32px] bg-council-lime px-[22px] py-[15px] text-base font-medium leading-[22px] text-council-green transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-lime focus-visible:ring-offset-2 focus-visible:ring-offset-council-dark">
						{ctaLabel}
						<ArrowUpRight className="size-[18px]" aria-hidden="true" />
					</Link>
				</div>

				<div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8 xl:gap-10">
					<div>
						<Link href="/" className="flex items-center gap-3.5">
							<Image
								src={figmaAssets.brand.councilLogo.src}
								alt={figmaAssets.brand.councilLogo.alt}
								width={56}
								height={56}
								className="size-14 rounded-full object-cover"
							/>
							<CouncilWordmark />
						</Link>
						<p className="mt-6 max-w-[320px] text-base leading-[25.6px] text-council-footer">{tagline}</p>
						<div className="mt-6">
							<p className="text-sm font-medium leading-5 text-council-cream">{followLabel}</p>
							<SocialLinks className="mt-3" tone="footer" showHandles links={socialLinks} />
						</div>
					</div>

					<nav aria-label="Government">
						<h3 className="text-base font-medium leading-[22px] text-council-cream">{governmentHeading}</h3>
						<ul className="mt-6 space-y-3">
							{governmentMenu.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-base leading-6 text-council-footer transition-colors hover:text-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-lime">
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<nav aria-label="Wards">
						<h3 className="text-base font-medium leading-[22px] text-council-cream">{wardsHeading}</h3>
						<ul className="mt-6 space-y-3">
							{wardLinks.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-base leading-6 text-council-footer transition-colors hover:text-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-lime">
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<nav aria-label="Explore the council">
						<h3 className="text-base font-medium leading-[22px] text-council-cream">{exploreHeading}</h3>
						<ul className="mt-6 space-y-3">
							{exploreMenu.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-base leading-6 text-council-footer transition-colors hover:text-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-lime">
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div>
						<h3 className="text-base font-medium leading-[22px] text-council-cream">{contactHeading}</h3>
						<div className="mt-6 space-y-3 text-base leading-6 text-council-footer">
							{emails.map((email) => (
								<p key={email}>
									<Link href={`mailto:${email}`} className="break-all transition-colors hover:text-white">
										{email}
									</Link>
								</p>
							))}
							<p className="flex items-center gap-3 text-council-cream">
								<Phone className="size-[18px] shrink-0" aria-hidden="true" />
								<Link href={phone.href} className="transition-colors hover:text-white">
									Tel: {phone.label}
								</Link>
							</p>
							<p className="flex items-center gap-3">
								<MapPin className="size-[18px] shrink-0" aria-hidden="true" />
								{address}
							</p>
						</div>
					</div>
				</div>

				<div className="mt-12 flex flex-col gap-4 pt-6 text-xs leading-4 text-[#9eb5a8] lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
					<div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">
						<p>
							© {getCurrentYear()} {copyrightName}. All rights reserved.
						</p>
						<span className="hidden text-[#9eb5a8]/40 sm:inline" aria-hidden="true">
							·
						</span>
						<p>
							Powered by{" "}
							<a
								href="https://itoldigital.com"
								target="_blank"
								rel="noopener noreferrer"
								className="transition-colors hover:text-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-lime"
							>
								iTOL Digital
							</a>
						</p>
					</div>
					<div className="flex flex-wrap gap-x-5 gap-y-2">
						{legal.map((link) => (
							<Link key={link.href} href={link.href} className="transition-colors hover:text-white">
								{link.label}
							</Link>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
