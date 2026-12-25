import { getPublicApiOrigin } from "./origin";

type PublicEnvelope<T> = {
	statusCode?: number;
	data?: T;
};

const isRecord = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object";

function unwrapPublicData<T>(json: unknown): T | null {
	if (!isRecord(json)) return null;
	if ("data" in json) {
		const data = (json as PublicEnvelope<T>).data;
		return data === undefined || data === null ? null : data;
	}
	return json as T;
}

/** Uncached public CMS fetch. Returns null on network, HTTP, or empty-envelope failure. */
export async function fetchPublicData<T>(path: string): Promise<T | null> {
	const origin = getPublicApiOrigin();

	try {
		const response = await fetch(`${origin}${path}`, {
			cache: "no-store",
		});
		if (!response.ok) return null;
		const json: unknown = await response.json();
		return unwrapPublicData<T>(json);
	} catch {
		return null;
	}
}

export async function fetchPublicPage<TContent = Record<string, unknown>>(key: string) {
	const data = await fetchPublicData<{
		page?: {
			key: string;
			label?: string;
			title?: string;
			description?: string;
			content?: TContent;
			coverImage?: { url: string; alt: string; width: number | null; height: number | null } | null;
		};
	}>(`/v1/public/pages/${encodeURIComponent(key)}`);

	return data?.page ?? null;
}
