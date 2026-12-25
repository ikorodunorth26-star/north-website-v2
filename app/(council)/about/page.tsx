import { aboutPage } from "@/lib/content/about";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { AboutView } from "@/view";

const fallback = {
	title: "About & History",
	description: aboutPage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("about", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/about",
	});
}

const AboutPage = async () => {
	const intro = await cmsPageIntro("about", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/about" },
				])}
			/>
			<AboutView />
		</>
	);
};

export default AboutPage;
