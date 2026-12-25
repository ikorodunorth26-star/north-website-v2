import type { FigmaAsset } from "@/lib/content/figma-assets";

export type PublicImage = {
	url?: string | null;
	src?: string | null;
	alt?: string | null;
	width?: number | null;
	height?: number | null;
	caption?: string | null;
};

const FALLBACK_IMAGE: FigmaAsset = {
	src: "/images/placeholders/image-fallback.svg",
	width: 800,
	height: 500,
	alt: "",
};

export function toFigmaAsset(image: PublicImage | null | undefined, fallbackAlt = "", fallback?: FigmaAsset): FigmaAsset {
	const src = image?.url || image?.src;
	if (!src) {
		return fallback ?? { ...FALLBACK_IMAGE, alt: fallbackAlt };
	}

	return {
		src,
		width: image?.width || fallback?.width || 1200,
		height: image?.height || fallback?.height || 800,
		alt: image?.alt || fallbackAlt || fallback?.alt || "",
	};
}

export function toFigmaAssets(images: PublicImage[] | null | undefined, fallbackAlt = "") {
	return (images ?? []).map((image) => toFigmaAsset(image, fallbackAlt)).filter((image) => image.src !== FALLBACK_IMAGE.src);
}
