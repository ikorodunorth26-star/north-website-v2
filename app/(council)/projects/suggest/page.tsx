import { suggestProjectPage } from "@/lib/content/suggest-project";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { SuggestProjectView } from "@/view";

const fallback = {
	title: "Suggest a project",
	description: suggestProjectPage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("suggest_project", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/projects/suggest",
	});
}

const SuggestProjectPage = async () => {
	const intro = await cmsPageIntro("suggest_project", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Projects", path: "/projects" },
					{ name: intro.title, path: "/projects/suggest" },
				])}
			/>
			<SuggestProjectView />
		</>
	);
};

export default SuggestProjectPage;
