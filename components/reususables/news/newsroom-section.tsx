"use client";

import { useMemo, useState } from "react";

import type { NewsArticle } from "@/lib/content/news";
import { newsCategories } from "@/lib/content/news";
import { cn } from "@/lib/utils";

import { SectionHeading } from "../site";
import FeaturedNewsCard from "./featured-news-card";
import NewsCard from "./news-card";
import NewsPagination from "./news-pagination";
import NewsToolbar from "./news-toolbar";

type NewsroomSectionProps = {
	featuredArticle: NewsArticle | null;
	articles: NewsArticle[];
	categories?: readonly { label: string; value: string }[];
	searchLabel?: string;
	searchPlaceholder?: string;
	emptyMessage?: string;
	latestTitle?: string;
	latestEyebrow?: string;
	filterEmpty?: string;
	featuredCta?: string;
};

const DESKTOP_PAGE_SIZE = 9;

const NewsroomSection = ({
	featuredArticle,
	articles,
	categories = newsCategories,
	searchLabel = "Search news",
	searchPlaceholder = "Search news",
	emptyMessage = "No news stories are available right now.",
	latestTitle = "Latest updates",
	latestEyebrow = "PROJECTS, PEOPLE & PUBLIC SERVICE",
	filterEmpty = "No updates match your current filter. Try another category or search term.",
	featuredCta = "Read full story",
}: NewsroomSectionProps) => {
	const [activeCategory, setActiveCategory] = useState("all");
	const [searchValue, setSearchValue] = useState("");

	const filteredArticles = useMemo(() => {
		const query = searchValue.trim().toLowerCase();
		return articles.filter((article) => {
			const matchesCategory = activeCategory === "all" || article.filterGroup === activeCategory;
			const matchesSearch =
				!query ||
				[article.category, article.title, article.summary].some((value) => value.toLowerCase().includes(query));
			return matchesCategory && matchesSearch;
		});
	}, [activeCategory, articles, searchValue]);

	const isDefaultView = activeCategory === "all" && !searchValue.trim();
	const featuredMatches =
		featuredArticle !== null &&
		(activeCategory === "all" || featuredArticle.filterGroup === activeCategory) &&
		(!searchValue.trim() ||
			[featuredArticle.category, featuredArticle.title, featuredArticle.summary]
				.join(" ")
				.toLowerCase()
				.includes(searchValue.trim().toLowerCase()));

	if (!featuredArticle && articles.length === 0) {
		return (
			<section className="bg-background py-14 lg:py-16">
				<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
					<div className="rounded-[20px] bg-card p-8 text-council-subtle">{emptyMessage}</div>
				</div>
			</section>
		);
	}

	return (
		<section className="bg-background py-14 lg:py-16">
			<div className="mx-auto flex w-full max-w-council flex-col gap-9 px-5 md:px-10 min-[1408px]:px-0">
				<NewsToolbar
					categories={categories}
					activeCategory={activeCategory}
					onCategoryChange={setActiveCategory}
					searchValue={searchValue}
					onSearchChange={setSearchValue}
					searchLabel={searchLabel}
					searchPlaceholder={searchPlaceholder}
				/>

				{featuredMatches && featuredArticle ? <FeaturedNewsCard article={featuredArticle} cta={featuredCta} /> : null}

				<div className="flex flex-col gap-9">
					<SectionHeading title={latestTitle} eyebrow={latestEyebrow} />
					{filteredArticles.length ? (
						<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
							{filteredArticles.map((article, index) => (
								<NewsCard
									key={article.slug}
									article={article}
									className={cn(!isDefaultView || index < DESKTOP_PAGE_SIZE ? "" : "md:hidden")}
									cta={featuredCta}
								/>
							))}
						</div>
					) : (
						<div className="rounded-[20px] bg-card p-8 text-council-subtle">
							{filterEmpty}
						</div>
					)}
				</div>

				{isDefaultView ? <NewsPagination pageSize={Math.min(DESKTOP_PAGE_SIZE, articles.length)} totalPosts={articles.length} /> : null}
			</div>
		</section>
	);
};

export default NewsroomSection;
