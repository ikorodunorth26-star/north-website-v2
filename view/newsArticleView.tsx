import { NewsCard, PhotoGallery } from "@/components/reususables";
import { ArticleLayout, ContentPlaceLinks, SectionHeading, StoryLink } from "@/components/reususables/site";
import { relatedNewsArticles } from "@/lib/cms/news";
import type { CouncilDepartment } from "@/lib/content/departments";
import type { NewsArticle } from "@/lib/content/news";
import { getDepartmentsForNews, getWardsForNews } from "@/lib/content/relations";
import type { WardRecord } from "@/lib/content/wards";

type NewsArticleViewProps = {
	article: NewsArticle;
	relatedArticles: NewsArticle[];
	wards?: WardRecord[];
	departments?: CouncilDepartment[];
	communitiesLabel?: string;
	departmentsLabel?: string;
	backLabel?: string;
	relatedTitle?: string;
	galleryCta?: string;
	captionFallback?: string;
	cardCta?: string;
};

const NewsArticleView = ({
	article,
	relatedArticles,
	wards,
	departments,
	communitiesLabel,
	departmentsLabel,
	backLabel = "Back to News",
	relatedTitle = "Related news",
	galleryCta = "Open full gallery album",
	captionFallback = "[Image caption: describe photo and credit]",
	cardCta = "Read full story",
}: NewsArticleViewProps) => {
	const linkedWards = getWardsForNews(article, { wards, departments });
	const linkedDepartments = getDepartmentsForNews(article, { wards, departments });
	const galleryHref = article.gallery?.length ? `/gallery/${article.slug}` : null;
	const related = relatedArticles.length ? relatedArticles : relatedNewsArticles([article, ...relatedArticles], article.slug);

	return (
		<>
			<ArticleLayout
				backHref="/news"
				backLabel={backLabel}
				title={article.title}
				image={article.image}
				caption={article.caption ?? captionFallback}
				meta={
					<>
						<time dateTime={article.date}>{article.date}</time>
						<span aria-hidden="true">•</span>
						<span>{article.readTime}</span>
					</>
				}>
				<div className="space-y-6">
					{article.body.map((section, index) => (
						<section key={`${section.heading ?? "intro"}-${index}`} className="space-y-6">
							{section.heading ? <h2 className="pt-6 text-xl font-medium leading-9 text-council-green">{section.heading}</h2> : null}
							{section.paragraphs.map((paragraph) => (
								<p key={paragraph} className={index === 0 && paragraph === section.paragraphs[0] ? "text-lg leading-8 text-council-green" : "text-[15px] leading-[30px] text-council-subtle"}>
									{paragraph}
								</p>
							))}
						</section>
					))}
				</div>
				{article.gallery ? <PhotoGallery photos={article.gallery} /> : null}
				{galleryHref ? (
					<StoryLink href={galleryHref} className="mt-8">
						{galleryCta}
					</StoryLink>
				) : null}
				<ContentPlaceLinks wards={linkedWards} departments={linkedDepartments} communitiesLabel={communitiesLabel} departmentsLabel={departmentsLabel} />
			</ArticleLayout>

			<section className="bg-council-image py-16 lg:py-24">
				<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
					<SectionHeading title={relatedTitle} />
					<div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{related.map((relatedArticle) => (
							<NewsCard key={relatedArticle.slug} article={relatedArticle} cta={cardCta} />
						))}
					</div>
				</div>
			</section>
		</>
	);
};

export default NewsArticleView;
