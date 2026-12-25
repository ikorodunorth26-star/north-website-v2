import type { ArticleSection } from "@/lib/content/news";

const NAMED_ENTITIES: Record<string, string> = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: '"',
	apos: "'",
	nbsp: " ",
	rsquo: "’",
	lsquo: "‘",
	rdquo: "”",
	ldquo: "“",
	ndash: "–",
	mdash: "—",
	hellip: "…",
};

function decodeEntities(value: string) {
	return value
		.replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
		.replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCharCode(parseInt(code, 16)))
		.replace(/&([a-z]+);/gi, (match, name: string) => NAMED_ENTITIES[name.toLowerCase()] ?? match);
}

function stripTags(value: string) {
	return decodeEntities(value.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

function paragraphsFromHtml(html: string) {
	const blocks = [...html.matchAll(/<(p|li|div)[^>]*>([\s\S]*?)<\/\1>/gi)].map((match) => stripTags(match[2] ?? "")).filter(Boolean);
	if (blocks.length) return blocks;

	const text = stripTags(html);
	return text ? text.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean) : [];
}

/** Turn CMS news HTML into the existing heading + paragraph article layout. */
export function htmlToArticleSections(html: string | null | undefined): ArticleSection[] {
	const source = html?.trim() ?? "";
	if (!source) return [];

	const headingSplit = source.split(/<h[1-3][^>]*>/i);
	if (headingSplit.length === 1) {
		const paragraphs = paragraphsFromHtml(source);
		return paragraphs.length ? [{ paragraphs }] : [];
	}

	const sections: ArticleSection[] = [];
	const intro = paragraphsFromHtml(headingSplit[0] ?? "");
	if (intro.length) sections.push({ paragraphs: intro });

	for (const chunk of headingSplit.slice(1)) {
		const close = chunk.search(/<\/h[1-3]>/i);
		const heading = close >= 0 ? stripTags(chunk.slice(0, close)) : undefined;
		const rest = close >= 0 ? chunk.slice(close).replace(/<\/h[1-3]>/i, "") : chunk;
		const paragraphs = paragraphsFromHtml(rest);
		if (heading || paragraphs.length) {
			sections.push({ ...(heading ? { heading } : {}), paragraphs });
		}
	}

	return sections.filter((section) => section.heading || section.paragraphs.length);
}

export function plainParagraphs(value: string | string[] | null | undefined) {
	if (Array.isArray(value)) return value.map((item) => item.trim()).filter(Boolean);
	const text = value?.trim() ?? "";
	if (!text) return [];
	if (/<[a-z][\s\S]*>/i.test(text)) {
		return htmlToArticleSections(text).flatMap((section) => section.paragraphs);
	}
	return text.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean);
}
