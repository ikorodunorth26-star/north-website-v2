import { NewsroomSection } from "@/components/reususables";
import { PageIntro } from "@/components/reususables/site";
import { resolvePageIntro } from "@/lib/cms/pages";
import { resolveNewsList } from "@/lib/cms/news";

const newsPageFallback = {
	label: "Public Record",
	title: "News & Updates",
	description: "Official announcements, project updates and community programmes from your Local Council Development Area.",
};

const NewsView = async () => {
	const [news, page] = await Promise.all([resolveNewsList(), resolvePageIntro("news", newsPageFallback)]);

	return (
		<>
			<PageIntro label={page.label} title={page.title} description={page.description} />
			<NewsroomSection featuredArticle={news.featured} articles={news.articles} />
		</>
	);
};

export default NewsView;
