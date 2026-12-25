import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";

import { LocalImage, RelatedWorkSection } from "@/components/reususables/site";
import type { CouncilDepartment } from "@/lib/content/departments";
import type { NewsArticle } from "@/lib/content/news";
import type { CouncilProject } from "@/lib/content/projects";
import { getDepartmentsForWard, getNewsForWard, getProjectsForWard, type WardSlug } from "@/lib/content/relations";
import { getWard, wardConcernTitle, wardDisplayName, wardLabels, wards as staticWards, type WardProjectStatus, type WardRecord } from "@/lib/content/wards";
import { cn } from "@/lib/utils";

const statusClassName: Record<WardProjectStatus, string> = {
	Completed: "bg-council-lime text-council-green",
	Ongoing: "bg-council-green text-white",
	Planned: "bg-[#ece8db] text-council-green",
};

type WardCopy = {
	back: string;
	pill: string;
	overviewEyebrow: string;
	facilitiesTitle: string;
	projectsTitle: string;
	projectsDescription: string;
	projectsCta: string;
	projectCta: string;
	newsEyebrow: string;
	newsEmptyTitle: string;
	newsEmptyDescription: string;
	newsCta: string;
	storyCta: string;
	concernDescription: string;
	concernCta: string;
};

const defaultWardCopy: WardCopy = {
	back: wardLabels.back,
	pill: wardLabels.pill,
	overviewEyebrow: wardLabels.overviewEyebrow,
	facilitiesTitle: wardLabels.facilitiesTitle,
	projectsTitle: wardLabels.projectsTitle,
	projectsDescription: wardLabels.projectsDescription,
	projectsCta: wardLabels.projectsCta,
	projectCta: wardLabels.projectCta,
	newsEyebrow: wardLabels.newsEyebrow,
	newsEmptyTitle: wardLabels.newsEmptyTitle,
	newsEmptyDescription: wardLabels.newsEmptyDescription,
	newsCta: wardLabels.newsCta,
	storyCta: wardLabels.storyCta,
	concernDescription: wardLabels.concernDescription,
	concernCta: wardLabels.concernCta,
};

const WardHero = ({ ward, labels }: { ward: WardRecord; labels: WardCopy }) => {
	return (
		<section className="bg-council-green">
			<div className="mx-auto grid w-full max-w-council items-center gap-10 px-5 pb-16 pt-36 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,520px)] lg:gap-16 lg:pb-20 lg:pt-44 min-[1408px]:px-0">
				<div>
					<Link href={wardLabels.backHref} className="inline-flex w-fit items-center gap-2 text-sm font-bold text-council-lime focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-lime">
						<ArrowLeft className="size-4" aria-hidden="true" />
						{labels.back}
					</Link>
					<p className="mt-8 text-[11px] font-bold uppercase tracking-[0.16em] text-council-gold">{labels.pill}</p>
					<p className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-council-lime">{ward.code}</p>
					<h1 className="mt-2 max-w-[640px] text-[42px] font-medium leading-[46px] tracking-[-0.84px] text-white md:text-[52px] md:leading-[56px] lg:text-[64px] lg:leading-[68px] lg:tracking-[-1.28px]">{ward.name} Ward</h1>
					<p className="mt-5 max-w-[560px] text-lg font-normal leading-8 text-white/90">{ward.introduction}</p>
				</div>
				<figure>
					<div className="relative aspect-[16/11] overflow-hidden rounded-[24px] bg-council-green">
						<LocalImage src={ward.image.src} alt={ward.image.alt} className="absolute inset-0" imageClassName="object-cover" sizes="(min-width: 1024px) 520px, 100vw" priority />
					</div>
					<figcaption className="mt-3 text-xs leading-5 text-white/60">{ward.image.alt}</figcaption>
				</figure>
			</div>
		</section>
	);
};

const WardSwitcher = ({ slug, wards }: { slug: string; wards: WardRecord[] }) => {
	return (
		<nav aria-label="Explore another ward" className="bg-white">
			<div className="mx-auto grid w-full max-w-council grid-cols-2 gap-2.5 px-5 py-10 sm:gap-3 md:grid-cols-5 md:px-10 min-[1408px]:px-0">
				{wards.map((item) => {
					const current = item.slug === slug;
					return (
						<Link key={item.slug} href={`/communities/${item.slug}`} aria-current={current ? "page" : undefined} className={cn("inline-flex w-full items-center justify-center rounded-full px-3 py-3 text-center text-sm font-bold sm:px-4 sm:text-base focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-green", current ? "bg-council-green text-white" : "bg-[#f3f0e6] text-council-green hover:bg-[#e7e2d4]")}>
							{wardDisplayName(item)}
						</Link>
					);
				})}
			</div>
		</nav>
	);
};

const WardSection = ({
	slug,
	ward: resolvedWard,
	wards = staticWards,
	projects,
	articles,
	departments,
	relatedWork,
	labels = defaultWardCopy,
}: {
	slug: string;
	ward?: WardRecord | null;
	wards?: WardRecord[];
	projects?: CouncilProject[];
	articles?: NewsArticle[];
	departments?: CouncilDepartment[];
	relatedWork?: {
		wardEyebrow?: string;
		wardNewsTitle?: string;
		wardDesksTitle?: string;
		wardEmpty?: string;
		viewAllNews?: string;
		readStory?: string;
	};
	labels?: WardCopy;
}) => {
	const ward = resolvedWard ?? getWard(slug);
	if (!ward) return null;

	const wardSlug = ward.slug as WardSlug;
	const collections = { projects, articles, departments, wards };
	const linkedProjects = getProjectsForWard(wardSlug, 6, collections);
	const linkedNews = getNewsForWard(wardSlug, 6, collections);
	const linkedDepartments = getDepartmentsForWard(wardSlug, 4, collections);

	return (
		<>
			<WardHero ward={ward} labels={labels} />
			<WardSwitcher slug={ward.slug} wards={wards} />
			<section className="bg-[#F8F7F2] py-20 lg:py-24">
				<div className="mx-auto grid w-full max-w-council items-center gap-8 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_500px] lg:gap-16 min-[1408px]:px-0">
					<div>
						<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-council-gold">{labels.overviewEyebrow}</p>
						<h2 className="mt-3 max-w-[724px] text-[32px] font-bold leading-10 text-council-green sm:text-[42px] sm:leading-[48px]">{ward.overviewHeading}</h2>
						<div className="mt-5 max-w-[724px] space-y-4 text-lg font-medium leading-7 text-council-subtle">
							{ward.overviewParagraphs.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
							{ward.overviewNote ? <p className="text-sm font-normal leading-6">{ward.overviewNote}</p> : null}
						</div>
					</div>
					<aside className="rounded-[24px] bg-white p-6 sm:p-8">
						<h3 className="text-[26px] font-bold leading-8 text-council-green">{labels.facilitiesTitle}</h3>
						<ul className="mt-6 space-y-4">
							{ward.facilities.map((facility) => (
								<li key={facility} className="flex items-start gap-3 text-base font-medium leading-6 text-council-subtle">
									<span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-council-lime/70 text-council-green">
										<Check className="size-3.5" aria-hidden="true" />
									</span>
									{facility}
								</li>
							))}
						</ul>
					</aside>
				</div>
			</section>

			<section className="bg-[#E8EDDE] py-16">
				<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
					<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
						<div className="max-w-[720px]">
							{ward.projectsEyebrow ? <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-council-gold">{ward.projectsEyebrow}</p> : null}
							<h2 className="mt-3 text-[32px] font-bold leading-10 text-council-green sm:text-[42px] sm:leading-[48px]">{labels.projectsTitle}</h2>
							<p className="mt-3 text-base font-medium leading-6 text-council-subtle lg:text-[17px]">{labels.projectsDescription}</p>
						</div>
						<Link href={wardLabels.projectsHref} className="inline-flex w-fit items-center gap-2 rounded-full bg-council-green px-5 py-3.5 text-base font-bold text-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-lime">
							{labels.projectsCta}
							<ArrowUpRight className="size-4" aria-hidden="true" />
						</Link>
					</div>
					{ward.projects.length > 0 ? (
						<ul className={cn("mt-8 grid gap-6", ward.projects.length >= 3 ? "lg:grid-cols-3" : ward.projects.length === 2 ? "lg:grid-cols-2" : undefined)}>
							{ward.projects.map((project) => (
								<li key={project.title}>
									<article className="flex h-full flex-col rounded-[24px] bg-white p-6">
										<div className="flex items-center gap-3">
											<span className={cn("rounded-full px-3 py-1 text-xs font-bold", statusClassName[project.status])}>{project.status}</span>
											<span className="text-[11px] font-bold uppercase tracking-[0.08em] text-council-gold">{project.category}</span>
										</div>
										<h3 className="mt-4 text-[28px] font-bold leading-9 text-council-green">{project.title}</h3>
										<p className="mt-3 text-base font-normal leading-6 text-council-subtle">{project.description}</p>
										<p className="mt-4 text-[13px] font-medium text-council-subtle">{project.meta}</p>
										<Link href={wardLabels.projectsHref} className="mt-5 inline-flex w-fit items-center gap-2 text-base font-bold text-council-green focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-green">
											{labels.projectCta}
											<ArrowUpRight className="size-4" aria-hidden="true" />
										</Link>
									</article>
								</li>
							))}
						</ul>
					) : (
						<p className="mt-8 rounded-[24px] bg-white px-6 py-10 text-center text-[28px] font-bold leading-9 text-council-green">{ward.projectsEmpty}</p>
					)}
				</div>
			</section>

			<RelatedWorkSection
				eyebrow={relatedWork?.wardEyebrow || "On the ground"}
				title={`In ${ward.name}`}
				projects={linkedProjects}
				articles={linkedNews}
				departments={linkedDepartments}
				emptyMessage={relatedWork?.wardEmpty}
				newsTitle={relatedWork?.wardNewsTitle}
				desksTitle={relatedWork?.wardDesksTitle}
				viewAllNews={relatedWork?.viewAllNews}
				readStory={relatedWork?.readStory}
				tone="cream"
			/>

			{ward.concern ? (
				<section className="bg-background pb-16">
					<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
						<div className="flex flex-col gap-6 rounded-[28px] bg-council-green px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
							<div className="max-w-[720px]">
								<h2 className="text-[32px] font-bold leading-10 text-white sm:text-[40px] sm:leading-[46px]">{wardConcernTitle(ward.name)}</h2>
								<p className="mt-3 text-base font-medium leading-6 text-white/80 lg:text-[17px]">{labels.concernDescription}</p>
							</div>
							<Link href={wardLabels.concernHref} className="inline-flex w-fit items-center gap-2 rounded-full bg-council-lime px-5 py-3.5 text-base font-bold text-council-green focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white">
								{labels.concernCta}
								<ArrowUpRight className="size-4" aria-hidden="true" />
							</Link>
						</div>
					</div>
				</section>
			) : null}
		</>
	);
};

export default WardSection;
