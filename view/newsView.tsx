import { NewsroomSection } from "@/components/reususables";
import { PageIntro } from "@/components/reususables/site";
import { resolveNewsList } from "@/lib/cms/news";

const NewsView = async () => {
	const news = await resolveNewsList();

	return (
		<>
			<PageIntro
				label="Public Record"
				title="News & Updates"
				description="Official announcements, project updates and community programmes from your Local Council Development Area."
			/>
			<NewsroomSection featuredArticle={news.featured} articles={news.articles} />
		</>
	);
};

export default NewsView;
