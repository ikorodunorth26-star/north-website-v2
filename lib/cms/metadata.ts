import { fetchPublicPage } from "@/lib/api/client";

const plainTitle = (value: string) => value.replace(/\s+/g, " ").trim();

export async function cmsPageIntro(
	key: string,
	fallback: { title: string; description: string },
) {
	const page = await fetchPublicPage(key);
	return {
		title: page?.title ? plainTitle(page.title) : fallback.title,
		description: page?.description?.trim() || fallback.description,
	};
}
