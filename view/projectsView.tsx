import { ProjectsSection } from "@/components/reususables/projects";
import { PageIntro } from "@/components/reususables/site";
import { resolveListingPage } from "@/lib/cms/pages";
import { resolveProjects } from "@/lib/cms/projects";
import { projectCategories, projectsPage } from "@/lib/content/projects";

const ProjectsView = async () => {
	const [projects, page] = await Promise.all([
		resolveProjects(),
		resolveListingPage("projects", {
			...projectsPage,
			categories: projectCategories,
			copy: {
				featuredTitle: "Featured project",
				listTitle: "All projects",
				searchLabel: "Search projects",
				searchPlaceholder: "Search projects",
				empty: "No projects are available right now.",
				cardCta: "View project",
				filterEmpty: "No projects match your current filter. Try another category or search term.",
				otherEmpty: "No other projects are available right now.",
				suggestTitle: "Suggest a community project",
				suggestDescription: "Tell the council what your street or ward needs. Suggestions are reviewed by [responsible department].",
				suggestCta: "Suggest a project",
			},
		}),
	]);

	return (
		<>
			<PageIntro label={page.label} title={page.title} description={page.description} />
			<ProjectsSection
				projects={projects}
				categories={page.categories}
				featuredTitle={page.copy.featuredTitle}
				listTitle={page.copy.listTitle}
				searchLabel={page.copy.searchLabel}
				searchPlaceholder={page.copy.searchPlaceholder}
				emptyMessage={page.copy.empty}
				cardCta={page.copy.cardCta}
				filterEmpty={page.copy.filterEmpty}
				otherEmpty={page.copy.otherEmpty}
				suggestTitle={page.copy.suggestTitle}
				suggestDescription={page.copy.suggestDescription}
				suggestCta={page.copy.suggestCta}
			/>
		</>
	);
};

export default ProjectsView;
