import { ProjectsSection } from "@/components/reususables/projects";
import { PageIntro } from "@/components/reususables/site";
import { resolveProjects } from "@/lib/cms/projects";
import { projectsPage } from "@/lib/content/projects";

const ProjectsView = async () => {
	const projects = await resolveProjects();

	return (
		<>
			<PageIntro label={projectsPage.label} title={projectsPage.title} description={projectsPage.description} />
			<ProjectsSection projects={projects} />
		</>
	);
};

export default ProjectsView;
