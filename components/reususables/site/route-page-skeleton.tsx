"use client";

import { usePathname } from "next/navigation";

import { PageSkeleton } from "@/components/reususables/site/page-skeleton";

export function RoutePageSkeleton({ withChrome = false }: { withChrome?: boolean }) {
	const pathname = usePathname();

	return <PageSkeleton variant={pathname === "/" ? "home" : "page"} withChrome={withChrome} />;
}
