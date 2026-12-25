import { Footer, Header } from "@/components/reususables";
import LiveRevision from "@/components/reususables/site/live-revision";
import { resolveSiteChrome } from "@/lib/cms/chrome";
import { MaxWidthWrapper } from "@/lib";

export default async function CouncilLayout({ children }: { children: React.ReactNode }) {
	const chrome = await resolveSiteChrome();

	return (
		<>
			<LiveRevision />
			<Header navigation={chrome.navigation} socialLinks={chrome.socialLinks} />
			<MaxWidthWrapper>{children}</MaxWidthWrapper>
			<Footer
				headline={chrome.footer.headline}
				tagline={chrome.footer.tagline}
				copyrightName={chrome.footer.copyrightName}
				ctaHref={chrome.footer.ctaHref}
				ctaLabel={chrome.footer.ctaLabel}
				legal={chrome.footer.legal}
				wardLinks={chrome.wardLinks}
				emails={chrome.footer.emails}
				phone={chrome.footer.phone}
				address={chrome.footer.address}
				socialLinks={chrome.socialLinks}
			/>
		</>
	);
}
