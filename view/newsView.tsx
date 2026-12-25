import { NewsroomSection } from "@/components/reususables";
import { PageIntro } from "@/components/reususables/site";
import { resolveListingPage } from "@/lib/cms/pages";
import { resolveNewsList } from "@/lib/cms/news";
import { newsCategories } from "@/lib/content/news";

const newsPageFallback = {
	label: "Public Record",
	title: "News & Updates",
	description: "Official announcements, project updates and community programmes from your Local Council Development Area.",
	categories: newsCategories,
	copy: {
		searchLabel: "Search news",
		searchPlaceholder: "Search news",
		empty: "No news stories are available right now.",
		latestTitle: "Latest updates",
		latestEyebrow: "PROJECTS, PEOPLE & PUBLIC SERVICE",
		filterEmpty: "No updates match your current filter. Try another category or search term.",
		featuredCta: "Read full story",
	},
};

const NewsView = async () => {
	const [news, page] = await Promise.all([resolveNewsList(), resolveListingPage("news", newsPageFallback)]);

	return (
		<>
			<PageIntro label={page.label} title={page.title} description={page.description} />
			<NewsroomSection
				featuredArticle={news.featured}
				articles={news.articles}
				categories={page.categories}
				searchLabel={page.copy.searchLabel}
				searchPlaceholder={page.copy.searchPlaceholder}
				emptyMessage={page.copy.empty}
				latestTitle={page.copy.latestTitle}
				latestEyebrow={page.copy.latestEyebrow}
				filterEmpty={page.copy.filterEmpty}
				featuredCta={page.copy.featuredCta}
			/>
		</>
	);
};

export default NewsView;
