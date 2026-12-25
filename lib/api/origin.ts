export const DEFAULT_PUBLIC_API_ORIGIN = "https://ikorodunorth-backend.onrender.com";

/** Public CMS origin. `NEXT_PUBLIC_API_URL` is required in the browser; `API_URL` is server-only. */
export function getPublicApiOrigin() {
	const origin = (process.env.NEXT_PUBLIC_API_URL || process.env.API_URL || DEFAULT_PUBLIC_API_ORIGIN).trim().replace(/\/$/, "");
	return origin || DEFAULT_PUBLIC_API_ORIGIN;
}
