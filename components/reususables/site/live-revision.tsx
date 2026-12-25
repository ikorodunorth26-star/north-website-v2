"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import { getPublicApiOrigin } from "@/lib/api/origin";

const REVISION_POLL_MS = 8000;
const FALLBACK_REFRESH_MS = 20000;

function readRevision(payload: unknown) {
	if (!payload || typeof payload !== "object") return null;
	const record = payload as { revision?: unknown; data?: { revision?: unknown } };
	const value = record.data?.revision ?? record.revision;
	return typeof value === "string" || typeof value === "number" ? String(value) : null;
}

const LiveRevision = () => {
	const router = useRouter();
	const revisionRef = useRef<string | null>(null);

	useEffect(() => {
		const origin = getPublicApiOrigin();
		const eventsUrl = `${origin}/v1/public/events`;
		const revisionUrl = `${origin}/v1/public/revision`;
		let stopped = false;
		let source: EventSource | null = null;
		let pollTimer: ReturnType<typeof setInterval> | undefined;
		let fallbackTimer: ReturnType<typeof setInterval> | undefined;

		const refreshIfChanged = (next: string | null) => {
			if (!next) return;
			if (revisionRef.current && revisionRef.current !== next) {
				router.refresh();
			}
			revisionRef.current = next;
		};

		const pollRevision = async (): Promise<"ok" | "unavailable" | "skipped"> => {
			if (stopped || document.visibilityState !== "visible") return "skipped";
			try {
				const response = await fetch(revisionUrl, { cache: "no-store" });
				if (!response.ok) return "unavailable";
				const json: unknown = await response.json();
				refreshIfChanged(readRevision(json) ?? JSON.stringify(json));
				return "ok";
			} catch {
				return "unavailable";
			}
		};

		const startFallbackRefresh = () => {
			if (fallbackTimer) return;
			fallbackTimer = setInterval(() => {
				if (stopped || document.visibilityState !== "visible") return;
				router.refresh();
			}, FALLBACK_REFRESH_MS);
		};

		const stopFallbackRefresh = () => {
			if (!fallbackTimer) return;
			clearInterval(fallbackTimer);
			fallbackTimer = undefined;
		};

		const startPolling = () => {
			if (pollTimer) return;
			const tick = async () => {
				const result = await pollRevision();
				if (result === "ok") stopFallbackRefresh();
				if (result === "unavailable") startFallbackRefresh();
			};
			void tick();
			pollTimer = setInterval(() => {
				void tick();
			}, REVISION_POLL_MS);
		};

		try {
			source = new EventSource(eventsUrl);
			source.onmessage = (event) => {
				try {
					refreshIfChanged(readRevision(JSON.parse(event.data) as unknown) ?? event.data);
				} catch {
					refreshIfChanged(event.data || null);
				}
			};
			source.onerror = () => {
				source?.close();
				source = null;
				startPolling();
			};
		} catch {
			startPolling();
		}

		const onVisibility = () => {
			if (document.visibilityState === "visible") {
				void pollRevision();
			}
		};
		document.addEventListener("visibilitychange", onVisibility);

		return () => {
			stopped = true;
			source?.close();
			if (pollTimer) clearInterval(pollTimer);
			if (fallbackTimer) clearInterval(fallbackTimer);
			document.removeEventListener("visibilitychange", onVisibility);
		};
	}, [router]);

	return null;
};

export default LiveRevision;
