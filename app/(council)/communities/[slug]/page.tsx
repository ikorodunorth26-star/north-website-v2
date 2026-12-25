import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/reususables/site";
import { listWardSlugs, resolveWard } from "@/lib/cms/places";
import { wardDisplayName } from "@/lib/content/wards";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { WardView } from "@/view";

type WardPageProps = {
	params: Promise<{ slug: string }>;
};

export const generateStaticParams = async () => {
	const slugs = await listWardSlugs();
	return slugs.map((slug) => ({ slug }));
};

export const generateMetadata = async ({ params }: WardPageProps): Promise<Metadata> => {
	const { slug } = await params;
	const ward = await resolveWard(slug);

	if (!ward) {
		return { title: "Community", robots: { index: false, follow: false } };
	}

	return createPageMetadata({
		title: `${wardDisplayName(ward)} Ward`,
		description: ward.introduction,
		path: `/communities/${ward.slug}`,
		image: ward.image,
	});
};

const WardPage = async ({ params }: WardPageProps) => {
	const { slug } = await params;
	const ward = await resolveWard(slug);

	if (!ward) {
		notFound();
	}

	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "About & History", path: "/about" },
					{ name: `${wardDisplayName(ward)} Ward`, path: `/communities/${ward.slug}` },
				])}
			/>
			<WardView slug={slug} ward={ward} />
		</>
	);
};

export default WardPage;
