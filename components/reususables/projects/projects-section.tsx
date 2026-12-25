"use client";

import { useState } from "react";

import { FeaturedNewsCard, NewsCard, NewsPagination, NewsToolbar } from "@/components/reususables/news";
import { SectionHeading } from "@/components/reususables/site";
import { projectCategories, projects as staticProjects, type CouncilProject } from "@/lib/content/projects";

import SuggestProjectBanner from "./suggest-project-banner";

const pageSize = 9;

const projectMatches = (project: CouncilProject, category: string, query: string) => {
	const matchesCategory = category === "all" || project.category === category;
	const matchesSearch = !query || [project.category, project.title, project.summary].some((value) => value.toLowerCase().includes(query));
	return matchesCategory && matchesSearch;
};

const ProjectsSection = ({
	projects = staticProjects,
	categories = projectCategories,
	featuredTitle = "Featured project",
	listTitle = "All projects",
	searchLabel = "Search projects",
	searchPlaceholder = "Search projects",
	emptyMessage = "No projects are available right now.",
	cardCta = "View project",
	filterEmpty = "No projects match your current filter. Try another category or search term.",
	otherEmpty = "No other projects are available right now.",
	suggestTitle = "Suggest a community project",
	suggestDescription = "Tell the council what your street or ward needs. Suggestions are reviewed by [responsible department].",
	suggestCta = "Suggest a project",
}: {
	projects?: CouncilProject[];
	categories?: readonly { label: string; value: string }[];
	featuredTitle?: string;
	listTitle?: string;
	searchLabel?: string;
	searchPlaceholder?: string;
	emptyMessage?: string;
	cardCta?: string;
	filterEmpty?: string;
	otherEmpty?: string;
	suggestTitle?: string;
	suggestDescription?: string;
	suggestCta?: string;
}) => {
	const featuredProject = projects[0];
	const listedProjects = projects.slice(1);
	const [activeCategory, setActiveCategory] = useState("all");
	const [searchValue, setSearchValue] = useState("");
	const query = searchValue.trim().toLowerCase();
	const filteredProjects = listedProjects.filter((project) => projectMatches(project, activeCategory, query));
	const showPagination = activeCategory === "all" && !query;

	if (!projects.length) {
		return (
			<section className="bg-background py-14 lg:py-16">
				<div className="mx-auto flex w-full min-w-0 max-w-council flex-col gap-9 px-5 md:px-10 min-[1408px]:px-0">
					<div className="rounded-[20px] bg-card p-8 text-council-subtle">{emptyMessage}</div>
					<SuggestProjectBanner title={suggestTitle} description={suggestDescription} cta={suggestCta} />
				</div>
			</section>
		);
	}

	return (
		<section className="bg-background py-14 lg:py-16">
			<div className="mx-auto flex w-full min-w-0 max-w-council flex-col gap-9 px-5 md:px-10 min-[1408px]:px-0">
				{featuredProject ? (
					<div className="flex flex-col gap-9">
						<SectionHeading title={featuredTitle} titleClassName="text-[36px] leading-10 md:text-[40px] md:leading-[46px] lg:text-[44px] lg:leading-[50px]" />
						<FeaturedNewsCard article={featuredProject} href={`/projects/${featuredProject.slug}`} cta={cardCta} location={featuredProject.location} />
					</div>
				) : null}

				<div className="mt-8 flex min-w-0 flex-col gap-9 lg:mt-16">
					<SectionHeading title={listTitle} titleClassName="text-[36px] leading-10 md:text-[40px] md:leading-[46px] lg:text-[44px] lg:leading-[50px]" />
					<NewsToolbar
						categories={categories}
						activeCategory={activeCategory}
						onCategoryChange={setActiveCategory}
						searchValue={searchValue}
						onSearchChange={setSearchValue}
						filterLabel="Filter projects by category"
						searchId="project-search"
						searchLabel={searchLabel}
						searchPlaceholder={searchPlaceholder}
						searchOpenLabel="Open project search"
						searchFullWidth
					/>
					{filteredProjects.length ? (
						<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
							{filteredProjects.map((project) => (
								<NewsCard key={project.slug} article={project} href={`/projects/${project.slug}`} cta={cardCta} date={project.date} />
							))}
						</div>
					) : (
						<div className="rounded-[20px] bg-card p-8 text-council-subtle">
							{listedProjects.length ? filterEmpty : otherEmpty}
						</div>
					)}
					{showPagination ? <NewsPagination pageSize={Math.min(pageSize, filteredProjects.length)} totalPosts={filteredProjects.length} itemLabel="projects" label="Project pages" /> : null}
					<SuggestProjectBanner title={suggestTitle} description={suggestDescription} cta={suggestCta} />
				</div>
			</div>
		</section>
	);
};

export default ProjectsSection;
