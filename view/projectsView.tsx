import { ProjectsSection } from "@/components/reususables/projects";
import { PageIntro } from "@/components/reususables/site";
import { resolvePageIntro } from "@/lib/cms/pages";
import { resolveProjects } from "@/lib/cms/projects";
import { projectsPage } from "@/lib/content/projects";

const ProjectsView = async () => {
	const [projects, page] = await Promise.all([resolveProjects(), resolvePageIntro("projects", projectsPage)]);

	return (
		<>
			<PageIntro label={page.label} title={page.title} description={page.description} />
			<ProjectsSection projects={projects} />
		</>
	);
};

export default ProjectsView;
