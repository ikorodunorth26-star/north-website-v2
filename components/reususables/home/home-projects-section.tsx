import { homeContent, homeProjects, type HomeProject } from "@/lib/content/home";

import HomeCarousel from "./home-carousel";
import HomeSectionHeading from "./home-section-heading";
import HomeStoryCard from "./home-story-card";

type HomeProjectsSectionProps = {
	copy?: { title: string; description: string; cta: string };
	projects?: HomeProject[];
};

const HomeProjectsSection = ({ copy = homeContent.projects, projects = homeProjects }: HomeProjectsSectionProps) => {
	return (
		<section className="overflow-x-clip bg-[#f1efe4] py-16 lg:py-24" aria-labelledby="home-projects-heading">
			<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
				<HomeSectionHeading id="home-projects-heading" title={copy.title} description={copy.description} ctaLabel={copy.cta} ctaHref="/projects" titleClassName="font-bold" />
				<div className="mt-10">
					{projects.length ? (
						<HomeCarousel bleed autoSlide label="community projects">
							{projects.map((project) => (
								<HomeStoryCard
									key={project.title}
									title={project.title}
									description={project.description}
									image={project.image}
									href={project.href}
									category={project.category}
									date={project.date}
									variant="project"
								/>
							))}
						</HomeCarousel>
					) : (
						<p className="rounded-[20px] bg-card p-8 text-council-subtle">No projects are available right now.</p>
					)}
				</div>
			</div>
		</section>
	);
};

export default HomeProjectsSection;
