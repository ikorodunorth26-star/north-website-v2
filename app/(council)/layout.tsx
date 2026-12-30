import { Suspense } from "react";

import { Footer, Header } from "@/components/reususables";
import LiveRevision from "@/components/reususables/site/live-revision";
import { FooterSkeleton, HeaderSkeleton } from "@/components/reususables/site/page-skeleton";
import { resolveSiteChrome } from "@/lib/cms/chrome";
import { MaxWidthWrapper } from "@/lib";

async function CouncilHeader() {
	const chrome = await resolveSiteChrome();

	return (
		<>
			<LiveRevision />
			<Header navigation={chrome.navigation} socialLinks={chrome.socialLinks} followLabel={chrome.footer.followLabel} />
		</>
	);
}

async function CouncilFooter() {
	const chrome = await resolveSiteChrome();

	return (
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
			governmentLinks={chrome.footer.government}
			exploreLinks={chrome.footer.explore}
			governmentHeading={chrome.footer.governmentHeading}
			wardsHeading={chrome.footer.wardsHeading}
			exploreHeading={chrome.footer.exploreHeading}
			contactHeading={chrome.footer.contactHeading}
			followLabel={chrome.footer.followLabel}
		/>
	);
}

export default function CouncilLayout({ children }: { children: React.ReactNode }) {
	return (
		<>
			<Suspense fallback={<HeaderSkeleton />}>
				<CouncilHeader />
			</Suspense>
			<MaxWidthWrapper>{children}</MaxWidthWrapper>
			<Suspense fallback={<FooterSkeleton />}>
				<CouncilFooter />
			</Suspense>
		</>
	);
}
