import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/reususables/site";
import { listNewsSlugs, relatedNewsArticles, resolveNewsArticle, resolveNewsList } from "@/lib/cms/news";
import { resolveSiteChrome } from "@/lib/cms/chrome";
import { resolveListingPage } from "@/lib/cms/pages";
import { resolveDepartments, resolveWards } from "@/lib/cms/places";
import { newsCategories } from "@/lib/content/news";
import { articleJsonLd, breadcrumbJsonLd, createPageMetadata, publishedIso } from "@/lib/seo";
import { NewsArticleView } from "@/view";

type NewsArticlePageProps = {
	params: Promise<{ slug: string }>;
};

export const generateStaticParams = async () => {
	const slugs = await listNewsSlugs();
	return slugs.map((slug) => ({ slug }));
};

export const generateMetadata = async ({ params }: NewsArticlePageProps): Promise<Metadata> => {
	const { slug } = await params;
	const article = await resolveNewsArticle(slug);

	if (!article) {
		return { title: "News article", robots: { index: false, follow: false } };
	}

	return createPageMetadata({
		title: article.title,
		description: article.summary,
		path: `/news/${article.slug}`,
		image: article.image,
		type: "article",
		publishedTime: publishedIso(article.date),
	});
};

const NewsArticlePage = async ({ params }: NewsArticlePageProps) => {
	const { slug } = await params;
	const [article, news, wards, departments, chrome, page] = await Promise.all([
		resolveNewsArticle(slug),
		resolveNewsList(),
		resolveWards(),
		resolveDepartments(),
		resolveSiteChrome(),
		resolveListingPage("news", {
			label: "Public Record",
			title: "News & Updates",
			description: "Official announcements, project updates and community programmes from your Local Council Development Area.",
			categories: newsCategories,
			copy: {
				backLabel: "Back to News",
				relatedTitle: "Related news",
				galleryCta: "Open full gallery album",
				captionFallback: "[Image caption: describe photo and credit]",
				featuredCta: "Read full story",
			},
		}),
	]);

	if (!article) {
		notFound();
	}

	const path = `/news/${article.slug}`;

	return (
		<>
			<JsonLd
				data={[
					breadcrumbJsonLd([
						{ name: "Home", path: "/" },
						{ name: "News", path: "/news" },
						{ name: article.title, path },
					]),
					articleJsonLd({
						kind: "NewsArticle",
						path,
						title: article.title,
						description: article.summary,
						image: article.image.src,
						date: article.date,
					}),
				]}
			/>
			<NewsArticleView
				article={article}
				relatedArticles={relatedNewsArticles(news.all, article.slug)}
				wards={wards}
				departments={departments}
				communitiesLabel={chrome.relatedWork.communitiesLabel}
				departmentsLabel={chrome.relatedWork.departmentsLabel}
				backLabel={page.copy.backLabel}
				relatedTitle={page.copy.relatedTitle}
				galleryCta={page.copy.galleryCta}
				captionFallback={page.copy.captionFallback}
				cardCta={page.copy.featuredCta}
			/>
		</>
	);
};

export default NewsArticlePage;
