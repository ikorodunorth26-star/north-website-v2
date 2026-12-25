import { projectsPage } from "@/lib/content/projects";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { ProjectsView } from "@/view";

const fallback = {
	title: "Projects",
	description: projectsPage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("projects", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/projects",
	});
}

const ProjectsPage = async () => {
	const intro = await cmsPageIntro("projects", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/projects" },
				])}
			/>
			<ProjectsView />
		</>
	);
};

export default ProjectsPage;
