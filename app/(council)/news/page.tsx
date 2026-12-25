import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { NewsView } from "@/view";

const fallback = {
	title: "News & Updates",
	description: "Official announcements, project updates and community programmes from Ikorodu North LCDA.",
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("news", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/news",
	});
}

const NewsPage = async () => {
	const intro = await cmsPageIntro("news", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/news" },
				])}
			/>
			<NewsView />
		</>
	);
};

export default NewsPage;
