import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/reususables/site";
import { resolveSiteChrome } from "@/lib/cms/chrome";
import { resolveListingPage } from "@/lib/cms/pages";
import { resolveDepartments, resolveWards } from "@/lib/cms/places";
import { projectCategories, projectsPage } from "@/lib/content/projects";
import { listProjectSlugs, relatedProjects, resolveProject, resolveProjects } from "@/lib/cms/projects";
import { articleJsonLd, breadcrumbJsonLd, createPageMetadata, publishedIso } from "@/lib/seo";
import { ProjectDetailView } from "@/view";

type ProjectPageProps = {
	params: Promise<{ slug: string }>;
};

export const generateStaticParams = async () => {
	const slugs = await listProjectSlugs();
	return slugs.map((slug) => ({ slug }));
};

export const generateMetadata = async ({ params }: ProjectPageProps): Promise<Metadata> => {
	const { slug } = await params;
	const project = await resolveProject(slug);

	if (!project) {
		return { title: "Project", robots: { index: false, follow: false } };
	}

	return createPageMetadata({
		title: project.title,
		description: project.summary,
		path: `/projects/${project.slug}`,
		image: project.image,
		type: "article",
		publishedTime: publishedIso(project.date),
	});
};

const ProjectPage = async ({ params }: ProjectPageProps) => {
	const { slug } = await params;
	const [project, projects, wards, departments, chrome, page] = await Promise.all([
		resolveProject(slug),
		resolveProjects(),
		resolveWards(),
		resolveDepartments(),
		resolveSiteChrome(),
		resolveListingPage("projects", {
			...projectsPage,
			categories: projectCategories,
			copy: {
				backLabel: "Back to projects",
				relatedTitle: "Other projects",
				cardCta: "View project",
				facebookCta: "Follow updates on Facebook",
			},
		}),
	]);

	if (!project) {
		notFound();
	}

	const path = `/projects/${project.slug}`;

	return (
		<>
			<JsonLd
				data={[
					breadcrumbJsonLd([
						{ name: "Home", path: "/" },
						{ name: "Projects", path: "/projects" },
						{ name: project.title, path },
					]),
					articleJsonLd({
						kind: "Article",
						path,
						title: project.title,
						description: project.summary,
						image: project.image.src,
						date: project.date,
					}),
				]}
			/>
			<ProjectDetailView
				project={project}
				relatedProjects={relatedProjects(projects, project.slug)}
				wards={wards}
				departments={departments}
				communitiesLabel={chrome.relatedWork.communitiesLabel}
				departmentsLabel={chrome.relatedWork.departmentsLabel}
				backLabel={page.copy.backLabel}
				relatedTitle={page.copy.relatedTitle}
				cardCta={page.copy.cardCta}
				facebookCta={page.copy.facebookCta}
			/>
		</>
	);
};

export default ProjectPage;
