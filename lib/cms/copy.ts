export function mergeCopy<T extends Record<string, string>>(fallback: T, stored: unknown): T {
	if (!stored || typeof stored !== "object" || Array.isArray(stored)) return fallback;
	const record = stored as Record<string, unknown>;
	return Object.fromEntries(
		Object.entries(fallback).map(([key, value]) => [key, typeof record[key] === "string" && record[key] ? record[key] : value]),
	) as T;
}
