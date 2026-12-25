"use client";

import { useMemo, useState } from "react";

import type { GalleryAlbum } from "@/lib/content/gallery";
import { galleryCategories } from "@/lib/content/gallery";

import { CategoryFilter } from "../news";
import GalleryCard from "./gallery-card";

type GallerySectionProps = {
	albums: GalleryAlbum[];
	categories?: readonly { label: string; value: string }[];
	heading?: string;
	eyebrow?: string;
	filterLabel?: string;
	filterEmpty?: string;
	emptyMessage?: string;
};

const GallerySection = ({
	albums,
	categories = galleryCategories,
	heading = "Event albums",
	eyebrow = "COUNCIL, PROJECTS & COMMUNITY",
	filterLabel = "Filter gallery albums by category",
	filterEmpty = "No albums match this filter. Try another category.",
	emptyMessage = "No gallery albums are available right now.",
}: GallerySectionProps) => {
	const [activeCategory, setActiveCategory] = useState("all");

	const filteredAlbums = useMemo(() => {
		if (activeCategory === "all") return albums;
		return albums.filter((album) => album.filterGroup === activeCategory);
	}, [activeCategory, albums]);

	return (
		<section className="bg-background py-14 lg:py-16">
			<div className="mx-auto flex w-full max-w-council flex-col gap-9 px-5 md:px-10 min-[1408px]:px-0">
				<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
					<div className="flex flex-col gap-2">
						<h2 className="whitespace-nowrap text-[30px] font-medium leading-[36px] tracking-[-0.3px] text-council-green md:text-[32px] md:leading-[44px]">{heading}</h2>
						<p className="text-xs leading-4 tracking-[0.083em] text-council-gold">{eyebrow}</p>
					</div>
					<CategoryFilter
						categories={categories}
						activeCategory={activeCategory}
						onCategoryChange={setActiveCategory}
						label={filterLabel}
					/>
				</div>

				{filteredAlbums.length ? (
					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{filteredAlbums.map((album) => (
							<GalleryCard key={album.slug} album={album} />
						))}
					</div>
				) : (
					<div className="rounded-[20px] bg-card p-8 text-council-subtle">
						{albums.length ? filterEmpty : emptyMessage}
					</div>
				)}
			</div>
		</section>
	);
};

export default GallerySection;
